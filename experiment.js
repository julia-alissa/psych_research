const $ = (x) => document.getElementById(x),
  main = $("main");
let config = structuredClone(STUDY_CONFIG),
  profile = {},
  trials = [],
  key = "",
  pass = false,
  moves = 0,
  last = null,
  active = false,
  run = null,
  idx = 0,
  order = [],
  samples = [],
  onset = 0,
  frameId = 0,
  previous = null,
  flags = new Set(),
  state = "idle",
  arm = false;
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function showScreen(step, title, body) {
  main.innerHTML =
    '<div class="progress">' +
    Array.from(
      { length: 5 },
      (_, i) => '<span class="' + (i < step ? "on" : "") + '"></span>',
    ).join("") +
    '</div><section class="card"><h2>' +
    title +
    "</h2>" +
    body +
    "</section>";
  window.scrollTo(0, 0);
}
function home() {
  main.innerHTML =
    '<div class="hero"><section><span class="tag">نسخة تجريبية</span><h1>الانحياز الانتباهي نحو المثيرات التهديدية</h1><p>منصة بحثية لدراسة العلاقة بين الانتباه للمثيرات الانفعالية وخبرات الطفولة السلبية لدى الراشدين.</p><div class="actions"><button onclick="consent()">بدء المشاركة</button></div></section><aside class="card duration"><h2>المدة المتوقعة</h2><div class="stat" dir="rtl">٢–٤ دقائق</div><p>للنسخة الاستطلاعية الحالية. مدة التجربة وحدها؛ يضاف إليها وقت استبيان خبرات الطفولة. ستُحدّد المدة الكلية بعد اعتماد الأدوات.</p><p class="muted">يلزم حاسوب مع ماوس خارجي.</p></aside></div>';
}
function consent() {
  showScreen(
    1,
    "الموافقة على المشاركة",
    '<p>هذه نسخة استطلاعية لاختبار آلية القياس. تُسجّل المعلومات الأساسية وبيانات التفاعل مع المهمة لأغراض البحث. قد تتضمن المهمة كلمات ذات طابع انفعالي. المشاركة اختيارية، ويمكنك التوقف في أي وقت دون تبعات. هذه نسخة للمعاينة الأكاديمية فقط؛ لا تُرسل نتائج المشاركين أو إجابات الاستبيان إلى الخادم. قد تتناول الأسئلة خبرات طفولة حساسة، ويمكنك الامتناع عن الإجابة.</p><label class="check"><input id="agree" type="checkbox">قرأت المعلومات وأوافق على المشاركة في الاختبار الاستطلاعي.</label><div class="actions"><button onclick="if($(\'agree\').checked)device();else $(\'msg\').textContent=\'يلزم الموافقة أولاً.\'">متابعة</button><button class="secondary" onclick="home()">رجوع</button></div><div id="msg" class="status"></div>',
  );
}
function device() {
  pass = false;
  moves = 0;
  last = null;
  showScreen(
    2,
    "التحقق من الجهاز",
    '<p>لضمان توحيد ظروف القياس، يجب استخدام حاسوب مع ماوس خارجي، وليس لوحة اللمس أو شاشة اللمس.</p><label>أداة الإدخال</label><select id="device"><option value="">اختاري / اختر</option><option value="external_mouse">ماوس خارجي</option><option value="touchpad">لوحة لمس</option><option value="touch">شاشة لمس أو هاتف</option></select><div id="testZone">حرّك المؤشر داخل هذه المساحة دون النقر</div><p id="deviceStatus" class="status">لم يتم التحقق من الحركة.</p><button id="deviceNext" disabled onclick="demographics()">متابعة</button>',
  );
  const zone = $("testZone");
  function check() {
    const desktop =
      innerWidth >= 800 &&
      innerHeight >= 500 &&
      !/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
    const external = $("device").value === "external_mouse";
    $("deviceNext").disabled = !(desktop && external && pass);
    $("deviceStatus").textContent = !desktop
      ? "هذا الجهاز أو حجم نافذته غير مناسب. افتح الموقع من حاسوب بنافذة كاملة."
      : !external
        ? "اختر ماوساً خارجياً للمتابعة."
        : pass
          ? "تم التحقق من حركة المؤشر."
          : "حرّك المؤشر داخل المساحة.";
  }
  zone.onpointermove = (e) => {
    if (e.pointerType !== "mouse" || !e.isTrusted) {
      pass = false;
      check();
      return;
    }
    if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) > 2) moves++;
    last = { x: e.clientX, y: e.clientY };
    if (moves >= 8) pass = true;
    check();
  };
  zone.onpointerdown = (e) => {
    if (e.pointerType !== "mouse") {
      pass = false;
      check();
    }
  };
  $("device").onchange = check;
  check();
}
function demographics() {
  showScreen(
    3,
    "المعلومات الأساسية",
    '<form id="dem"><div class="grid"><div><label>العمر (18 فأكثر)</label><input id="age" type="number" min="18" max="120" required></div><div><label>الجنس</label><select id="gender" required><option value="">اختر</option><option value="female">أنثى</option><option value="male">ذكر</option></select></div></div><label>اليد المستخدمة للماوس</label><select id="hand" required><option value="">اختر</option><option value="right">اليمنى</option><option value="left">اليسرى</option></select><label class="check"><input type="checkbox" required>أستطيع تمييز اللونين الأبيض والأصفر.</label><div class="actions"><button>متابعة</button></div></form>',
  );
  $("dem").onsubmit = (e) => {
    e.preventDefault();
    pendingRecord = null;
    profile = {
      participant_id:
        globalThis.crypto?.randomUUID?.() ||
        "preview-" + Date.now() + "-" + Math.random().toString(36).slice(2),
      consent: true,
      age: Number($("age").value),
      gender: $("gender").value,
      hand: $("hand").value,
      device: "external_mouse",
      display_width: screenWidth(),
      display_height: window.screen.height,
      device_pixel_ratio: devicePixelRatio,
    };
    instructions();
  };
}
function screenWidth() {
  return window.screen.width;
}
function instructions() {
  showScreen(
    4,
    "تعليمات التجربة",
    '<p>في كل محاولة، انقر على زر «ابدأ» أسفل منتصف الشاشة. ستظهر كلمة في المنتصف وخياران في الأعلى.</p><p>اختر <strong>لون خط الكلمة</strong> وليس معناها، بأسرع ما تستطيع مع المحافظة على الدقة. استخدم الماوس الخارجي طوال التجربة.</p><p>حافظ على وضع النافذة ثابتاً، وتجنب التنقل بين النوافذ. يمكنك الضغط على Escape للانسحاب.</p><div class="notice">التجربة استطلاعية وتضم ' +
      config.stimuli.length +
      ' محاولة. لا توجد محاولات تدريبية حالياً.</div><button onclick="begin()">بدء التجربة</button>',
  );
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
async function begin() {
  if (innerWidth / innerHeight < 1.3) {
    alert("يرجى توسيع النافذة أفقياً.");
    return;
  }
  try {
    if (!document.fullscreenElement)
      await document.documentElement.requestFullscreen();
  } catch {}
  if (innerWidth / innerHeight < 1.3) {
    alert("نافذة العرض غير مناسبة");
    return;
  }
  let times = [];
  let prev;
  for (let i = 0; i < 20; i++) {
    let now = await new Promise(requestAnimationFrame);
    if (prev) times.push(now - prev);
    prev = now;
  }
  profile.estimated_refresh_hz =
    1000 / (times.reduce((a, b) => a + b, 0) / times.length);
  order = shuffle(config.stimuli.slice());
  trials = [];
  idx = 0;
  active = true;
  run = document.createElement("div");
  run.className = "experiment";
  run.innerHTML =
    '<div class="arena" id="arena"><button class="choice left hidden" id="left">أصفر</button><button class="choice right hidden" id="right">أبيض</button><div id="word" class="word hidden"></div><button class="start" id="start">ابدأ</button></div><button class="exit" id="exit">خروج</button><div class="hud" id="hud"></div>';
  document.body.append(run);
  $("exit").onclick = withdraw;
  $("start").onpointerdown = startTrial;
  $("left").onpointerdown = (e) => answer(e, "left_box");
  $("right").onpointerdown = (e) => answer(e, "right_box");
  run.onpointermove = movement;
  run.onpointerup = (e) => {
    if (e.pointerType === "mouse") arm = true;
  };
  nextTrial();
}
function point(e) {
  return {
    x: (e.clientX - innerWidth / 2) / innerHeight,
    y: (innerHeight / 2 - e.clientY) / innerHeight,
  };
}
function add(p, t, event) {
  if (!p) return;
  const then = samples.length ? samples[samples.length - 1].t : 0;
  samples.push({ x: p.x, y: p.y, t: Math.max(then, t), event });
}
function movement(e) {
  if (!active) return;
  if (e.pointerType !== "mouse") {
    if (state === "trial") flags.add("non_mouse");
    return;
  }
  previous = point(e);
  if (state === "trial") {
    const list = e.getCoalescedEvents?.() || [];
    for (const q of list.length ? list : [e]) {
      const t = q.timeStamp - onset;
      if (t >= 0) add(point(q), t, "move");
    }
  }
}
function nextTrial() {
  state = "start";
  arm = false;
  previous = null;
  flags = new Set();
  $("start").classList.remove("hidden");
  $("word").classList.add("hidden");
  $("left").classList.add("hidden");
  $("right").classList.add("hidden");
  $("hud").textContent = idx + 1 + " / " + order.length;
}
function startTrial(e) {
  if (
    !e.isTrusted ||
    e.pointerType !== "mouse" ||
    e.button !== 0 ||
    state !== "start"
  )
    return;
  let p = point(e);
  previous = p;
  state = "waiting";
  arm = false;
  $("start").classList.add("hidden");
  let s = order[idx];
  requestAnimationFrame(() => {
    if (!active) return;
    $("word").textContent = s.word;
    $("word").style.color = s.text_color === "white" ? "#ffffff" : "#fff287";
    $("word").classList.remove("hidden");
    $("left").classList.remove("hidden");
    $("right").classList.remove("hidden");
    onset = performance.now();
    samples = [];
    add(previous || p, 0, "onset");
    state = "trial";
    const tick = () => {
      if (!active || state !== "trial") return;
      if (performance.now() - onset > 120000) {
        withdraw();
        return;
      }
      add(previous || p, performance.now() - onset, "frame");
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
  });
}
function answer(e, response) {
  if (
    !e.isTrusted ||
    e.pointerType !== "mouse" ||
    e.button !== 0 ||
    state !== "trial" ||
    !arm
  )
    return;
  add(point(e), performance.now() - onset, "response");
  cancelAnimationFrame(frameId);
  state = "done";
  trials.push({
    stimulus_id: order[idx].id,
    response,
    samples,
    quality_flag: [...flags].join(";"),
    viewport_width: innerWidth,
    viewport_height: innerHeight,
  });
  idx++;
  if (idx === order.length) finish();
  else nextTrial();
}
function flag(f) {
  if (state === "trial") flags.add(f);
}
window.addEventListener("blur", () => flag("blur"));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) flag("hidden");
});
window.addEventListener("resize", () => flag("resize"));
document.addEventListener("fullscreenchange", () => {
  if (active && !document.fullscreenElement) flag("fullscreen_exit");
});
window.addEventListener("keydown", (e) => {
  if (active && e.key === "Escape") withdraw();
});
function closeRun() {
  active = false;
  state = "idle";
  cancelAnimationFrame(frameId);
  run?.remove();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
function withdraw() {
  if (!confirm("هل تريد إنهاء المشاركة دون إكمال المعاينة؟")) return;
  closeRun();
  trials = [];
  profile = {};
  home();
}
function finish() {
  closeRun();
  startACE();
}
let previewRecords = [];
let pendingRecord = null;
function makeRecord() {
  return {
    ...profile,
    version: config.version,
    threshold: config.threshold,
    expected_trial_count: config.stimuli.length,
    status: "preview_only",
    questionnaire_status: "ace_preview_abq_pending",
    trials: trials.map((t, i) => {
      const stimulus = config.stimuli.find((x) => x.id === t.stimulus_id);
      return {
        ...t,
        trial_index: i + 1,
        word: stimulus.word,
        word_type: stimulus.word_type,
        text_color: stimulus.text_color,
        ...metrics(t, stimulus),
      };
    }),
  };
}
function metrics(t, s) {
  const p = t.samples,
    a = p[0],
    b = p.at(-1),
    dx = b.x - a.x,
    dy = b.y - a.y,
    len = Math.hypot(dx, dy);
  let it = null,
    md = 0,
    pl = 0,
    auc = 0;
  for (let i = 1; i < p.length; i++) {
    const q = p[i],
      prev = p[i - 1],
      step = Math.hypot(q.x - prev.x, q.y - prev.y);
    if (it === null && Math.hypot(q.x - a.x, q.y - a.y) >= config.threshold)
      it = q.t;
    const dev = len ? Math.abs(dx * (q.y - a.y) - dy * (q.x - a.x)) / len : 0;
    const prevDev = len
      ? Math.abs(dx * (prev.y - a.y) - dy * (prev.x - a.x)) / len
      : 0;
    md = Math.max(md, dev);
    pl += step;
    auc += ((dev + prevDev) * step) / 2;
  }
  const correct_ans = s.text_color === "white" ? "right_box" : "left_box";
  return {
    correct_ans,
    initiation_ms: it,
    movement_ms: it === null ? null : b.t - it,
    response_ms: b.t,
    max_deviation: md,
    path_length: pl,
    area_deviation_path: auc,
    accuracy: Number(t.response === correct_ans),
    sample_count: p.length,
  };
}
let researcherActive = false;
const researcherPage = document.body?.dataset.view === "researcher";
function researchLogin() {
  showScreen(
    0,
    "دخول الباحث",
    '<p>أدخل بيانات حساب الباحث المسجّل في قاعدة البيانات.</p><form id="loginForm"><label>البريد الإلكتروني للباحث</label><input id="researchEmail" type="email" required autocomplete="username"><label>كلمة المرور</label><input id="researchPassword" type="password" required autocomplete="current-password"><button>دخول</button></form><p id="adminMsg" class="status"></p>',
  );
  $("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    try {
      await StudyDB.signIn(
        $("researchEmail").value,
        $("researchPassword").value,
      );
      researcherActive = true;
      await refreshResearch();
    } catch (err) {
      $("adminMsg").textContent = err.message;
    }
  };
}
async function refreshResearch() {
  try {
    previewRecords = await StudyDB.records();
    dashboard();
  } catch (err) {
    researcherActive = false;
    StudyDB.signOut();
    previewRecords = [];
    researchLogin();
    $("adminMsg").textContent = err.message;
  }
}
function researchLogout() {
  StudyDB.signOut();
  researcherActive = false;
  previewRecords = [];
  researchLogin();
}

function dashboard() {
  showScreen(
    0,
    "لوحة إدارة الدراسة",
    "" +
      (StudyDB.enabled()
        ? '<span class="tag">بيانات استطلاعية محفوظة مركزياً</span><div class="actions"><button onclick="refreshResearch()">تحديث البيانات</button><button class="secondary" onclick="researchLogout()">تسجيل الخروج</button></div>'
        : '<span class="tag">معاينة فقط · غير متصلة بقاعدة بيانات</span><p>لا تُستخدم هذه النسخة لجمع بيانات مشاركين فعليين.</p>') +
      '<div class="grid"><div class="card"><div class="muted">المشاركات المسجلة</div><div class="stat">' +
      previewRecords.length +
      '</div></div><div class="card"><div class="muted">المثيرات الحالية</div><div class="stat">' +
      config.stimuli.length +
      '</div></div></div><h2 style="margin-top:24px">تصدير البيانات</h2><div class="actions"><button onclick="download(\'participants.csv\')">المشاركون</button><button onclick="download(\'trials.csv\')">المحاولات</button><button onclick="download(\'trajectories.csv\')">مسارات الماوس</button></div><div class="scroll"><table><thead><tr><th>المشارك</th><th>العمر</th><th>المحاولات</th><th>فرق RT (ms)</th></tr></thead><tbody>' +
      previewRecords
        .map(
          (r) =>
            '<tr><td dir="ltr">' +
            esc(r.participant_id.slice(0, 8)) +
            "</td><td>" +
            r.age +
            "</td><td>" +
            r.trials.length +
            "</td><td>" +
            (bias(r.trials)?.toFixed(1) ?? "—") +
            "</td></tr>",
        )
        .join("") +
      '</tbody></table></div><h2 style="margin-top:30px">إعدادات المثيرات</h2><p>كل سطر: الكلمة، الفئة threat أو neutral، اللون white أو yellow. التغييرات هنا مؤقتة؛ لتعديلها بشكل دائم غيّري ملف stimuli.js.</p><textarea id="stim" rows="12" dir="ltr"></textarea><label>عتبة بدء الحركة (نسبة إلى ارتفاع النافذة)</label><input id="threshold" type="number" step="0.001" min="0.001" max="0.1" value="' +
      config.threshold +
      '"><div class="actions"><button onclick="updateConfig()">تطبيق إعدادات المعاينة</button><button class="secondary" onclick="researchLogout()">خروج</button></div><p id="adminMsg" class="status"></p>',
  );
  $("stim").value = config.stimuli
    .map((s) => [s.word, s.word_type, s.text_color].join(","))
    .join("\n");
}
function summary(trials) {
  let out = {};
  for (const metric of [
    "response_ms",
    "initiation_ms",
    "movement_ms",
    "max_deviation",
    "accuracy",
  ]) {
    for (const type of ["threat", "neutral"]) {
      let vals = trials
        .filter(
          (t) =>
            t.word_type === type &&
            !t.quality_flag &&
            (metric === "accuracy" || t.accuracy === 1) &&
            Number.isFinite(t[metric]),
        )
        .map((t) => t[metric]);
      out[metric + "_" + type] = vals.length
        ? vals.reduce((a, b) => a + b, 0) / vals.length
        : null;
    }
    const a = out[metric + "_threat"],
      b = out[metric + "_neutral"];
    out[metric + "_difference"] = a === null || b === null ? null : a - b;
  }
  return out;
}
function bias(trials) {
  const mean = (type) => {
    const a = trials
      .filter((t) => t.word_type === type && t.accuracy && !t.quality_flag)
      .map((t) => t.response_ms);
    return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  };
  const a = mean("threat"),
    b = mean("neutral");
  return a === null || b === null ? null : a - b;
}
function updateConfig() {
  if (StudyDB.enabled()) {
    $("adminMsg").textContent =
      "عدّلي ملف stimuli.js وإصدار التجربة قبل إعادة نشر الموقع.";
    return;
  }
  let stimuli = $("stim")
    .value.split("\n")
    .filter((x) => x.trim())
    .map((line, i) => {
      let [word, word_type, text_color] = line.split(",").map((x) => x.trim());
      return { id: i + 1, word, word_type, text_color };
    });
  const threshold = Number($("threshold").value);
  if (
    !stimuli.length ||
    stimuli.length > 400 ||
    stimuli.some(
      (s) =>
        !s.word ||
        !["threat", "neutral"].includes(s.word_type) ||
        !["white", "yellow"].includes(s.text_color),
    ) ||
    !(threshold > 0 && threshold <= 0.1)
  ) {
    $("adminMsg").textContent = "تحققي من صيغة المثيرات وقيمة العتبة.";
    return;
  }
  config = { version: "preview-" + Date.now(), threshold, stimuli };
  dashboard();
  $("adminMsg").textContent = "تم تطبيق الإعدادات مؤقتاً.";
}
function csv(rows) {
  if (!rows.length) return "\uFEFF";
  const keys = [...new Set(rows.flatMap(Object.keys))];
  const cell = (x) => {
    let s = String(x ?? "");
    if (typeof x === "string" && /^[=+@\-\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  return (
    "\uFEFF" +
    keys.map(cell).join(",") +
    "\r\n" +
    rows.map((r) => keys.map((k) => cell(r[k])).join(",")).join("\r\n")
  );
}
function download(name) {
  if (StudyDB.enabled() && !researcherActive) return;
  if (!previewRecords.length) {
    $("adminMsg").textContent = "أكملي تجربة معاينة أولاً.";
    return;
  }
  let rows;
  if (name === "participants.csv")
    rows = previewRecords.map(({ trials, ...r }) => ({
      ...r,
      n_trials: trials.length,
      ...summary(trials),
    }));
  else if (name === "trials.csv")
    rows = previewRecords.flatMap((r) =>
      r.trials.map(({ samples, ...t }) => ({
        participant_id: r.participant_id,
        version: r.version,
        ...t,
      })),
    );
  else
    rows = previewRecords.flatMap((r) =>
      r.trials.flatMap((t) =>
        t.samples.map((q, i) => ({
          participant_id: r.participant_id,
          version: r.version,
          trial_index: t.trial_index,
          stimulus_id: t.stimulus_id,
          sample_index: i,
          time_ms: q.t,
          x: q.x,
          y: q.y,
          event: q.event,
        })),
      ),
    );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([csv(rows)], { type: "text/csv;charset=utf-8" }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
if (researcherPage) {
  if (StudyDB.enabled()) researchLogin();
  else dashboard();
} else home();

$("footer").textContent =
  researcherPage && StudyDB.enabled()
    ? "واجهة الباحث · بيانات استطلاعية سابقة"
    : "2026 - 2027";
