const StudyDB = (() => {
  const c = DATABASE_CONFIG;
  let token = null;
  const enabled = () => c.enabled === true;
  function base() {
    const u = new URL(c.projectUrl);
    if (
      u.protocol !== "https:" ||
      !/^[a-z0-9-]+\.supabase\.co$/.test(u.hostname) ||
      u.pathname !== "/" ||
      u.search ||
      u.hash
    )
      throw Error("تحققي من رابط المشروع في database-config.js");
    if (!c.publishableKey.startsWith("sb_publishable_"))
      throw Error("استخدمي المفتاح العام Publishable key فقط.");
    return u.origin;
  }
  async function request(
    path,
    { method = "GET", body, auth = false, headers = {} } = {},
  ) {
    const h = { apikey: c.publishableKey, ...headers };
    if (body !== undefined) h["Content-Type"] = "application/json";
    if (auth) {
      if (!token) throw Error("يلزم تسجيل الدخول");
      h.Authorization = "Bearer " + token;
    }
    const response = await fetch(base() + path, {
      method,
      headers: h,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok)
      throw Error("تعذر الاتصال أو لم يُقبل الطلب (" + response.status + ").");
    return response;
  }
  async function submit(record) {
    const res = await request("/rest/v1/rpc/save_study_record", {
      method: "POST",
      body: { p_record: record },
    });
    const data = await res.json();
    if (data !== record.participant_id)
      throw Error("لم يؤكد الخادم حفظ البيانات.");
    return data;
  }
  async function signIn(email, password) {
    token = null;
    const res = await request("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: { email, password },
    });
    token = (await res.json()).access_token;
    if (!token) throw Error("لم يتم تسجيل الدخول");
    try {
      const r = await request(
        "/rest/v1/study_researchers?select=user_id&limit=1",
        { auth: true },
      );
      if (!(await r.json()).length)
        throw Error("الحساب غير مصرح له بقراءة البيانات.");
    } catch (e) {
      token = null;
      throw e;
    }
  }
  async function records() {
    const all = [];
    for (let offset = 0; ; offset += 100) {
      const r = await request(
        "/rest/v1/study_records?select=participant_id,record,submitted_at&order=participant_id.asc&limit=100&offset=" +
          offset,
        { auth: true },
      );
      const page = await r.json();
      if (!Array.isArray(page)) throw Error("استجابة غير متوقعة");
      all.push(
        ...page.map((x) => ({
          ...x.record,
          participant_id: x.participant_id,
          submitted_at: x.submitted_at,
        })),
      );
      if (page.length < 100) return all;
    }
  }
  function signOut() {
    token = null;
  }
  return { enabled, submit, signIn, records, signOut };
})();
