// The supplied Arabic version includes extra items. Map the 13 WHO binary
// categories using the corresponding WHO items only; retain extra answers.
const ACE_GROUPS = {
  emotional_abuse: ["5_1", "5_2"],
  physical_abuse: ["5_3", "5_4"],
  sexual_abuse: ["5_5", "5_6", "5_7", "5_8"],
  household_substance: ["4_1"],
  household_mental_illness: ["4_2"],
  household_imprisonment: ["4_3"],
  parental_loss_separation: ["4_4", "4_5"],
  household_violence: ["4_6", "4_7", "4_8"],
  emotional_neglect: ["2_1", "2_2"],
  physical_neglect: ["3_1", "3_2", "3_3"],
  bullying: ["6_1"],
  community_violence: ["7_1", "7_2", "7_3"],
  collective_violence: ["8_1", "8_2", "8_3", "8_4"],
};
function scoreACE(answers) {
  const domains = {};
  for (const [domain, ids] of Object.entries(ACE_GROUPS)) {
    const vals = ids.map((id) => {
      let a = answers[id];
      if (!a || a === "refused") return null;
      if (domain === "emotional_neglect") return a === "never" ? 1 : 0;
      return ["yes", "many", "few"].includes(a) ? 1 : 0;
    });
    domains[domain] = vals.includes(1) ? 1 : vals.includes(null) ? null : 0;
  }
  const values = Object.values(domains),
    missing = values.filter((x) => x === null).length;
  return {
    domains,
    binary_total: missing ? null : values.reduce((a, b) => a + b, 0),
    unknown_domains: missing,
  };
}
let aceAnswers = {},
  acePage = 0;
function startACE() {
  aceAnswers = {};
  acePage = 0;
  showACE();
}
function showACE() {
  const sec = ACE_SECTIONS[acePage];
  let body =
    '<span class="tag">استبيان 1 من 2 · القسم ' +
    (acePage + 1) +
    " / " +
    ACE_SECTIONS.length +
    "</span>";
  body +=
    '<p class="muted">يرجى الإجابة عن خبراتك قبل بلوغ 18 عاماً. يمكنك اختيار «لا أرغب في الإجابة» أو الانسحاب في أي وقت. .</p>';
  if (sec.intro) body += "<p>" + esc(sec.intro) + "</p>";
  body += '<form id="aceForm">';
  for (const q of sec.questions) {
    if (q.note) {
      body += '<p class="muted">' + esc(q.note) + "</p>";
      continue;
    }
    body +=
      '<fieldset class="question" id="q_' +
      q.id +
      '"><legend>' +
      esc(q.text) +
      "</legend>" +
      q.options
        .map(
          (o) =>
            '<label class="answer"><input type="radio" name="' +
            q.id +
            '" value="' +
            o.value +
            '" ' +
            (aceAnswers[q.id] === o.value ? "checked" : "") +
            " required> " +
            esc(o.label) +
            "</label>",
        )
        .join("") +
      "</fieldset>";
  }
  body +=
    '<div class="actions"><button type="submit">' +
    (acePage === ACE_SECTIONS.length - 1
      ? "متابعة إلى الاستبيان الثاني"
      : "التالي") +
    "</button>" +
    (acePage
      ? '<button type="button" class="secondary" onclick="backACE()">السابق</button>'
      : "") +
    '<button type="button" class="secondary" onclick="cancelSurvey()">الانسحاب</button></div></form>';
  showScreen(5, sec.title, body);
  const form = $("aceForm");
  if (sec.questions.some((q) => q.id === "6_1")) {
    const update = () => {
      const selected = form.querySelector('[name="6_1"]:checked')?.value;
      const box = $("q_6_2");
      let skip = !["many", "few"].includes(selected);
      box.hidden = skip;
      box.disabled = skip;
      if (skip) delete aceAnswers["6_2"];
    };
    form.addEventListener("change", update);
    update();
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    captureACE();
    if (acePage < ACE_SECTIONS.length - 1) {
      acePage++;
      showACE();
    } else showABQPlaceholder();
  };
}
function captureACE() {
  const form = $("aceForm");
  for (const q of ACE_SECTIONS[acePage].questions) {
    if (!q.id) continue;
    const r = form.querySelector('[name="' + q.id + '"]:checked');
    if (r && !r.closest("fieldset").disabled) aceAnswers[q.id] = r.value;
    else delete aceAnswers[q.id];
  }
}
function backACE() {
  captureACE();
  acePage--;
  showACE();
}
function cancelSurvey() {
  if (confirm("هل تريد إنهاء المشاركة دون حفظ؟")) {
    aceAnswers = {};
    trials = [];
    profile = {};
    pendingRecord = null;
    home();
  }
}
function showABQPlaceholder() {
  showScreen(
    5,
    "الاستبيان الثاني",
    '<span class="tag">استبيان الانحياز الانتباهي (ABQ)</span><p>هذا القسم مخصص للاستبيان الثاني. ستُضاف البنود بعد الحصول على النسخة العربية المعتمدة.</p><div class="actions"><button onclick="finishPreview()">متابعة وإنهاء المعاينة</button><button class="secondary" onclick="showACE()">العودة إلى الاستبيان الأول</button><button class="secondary" onclick="cancelSurvey()">الانسحاب</button></div>',
  );
}
function finishPreview() {
  showScreen(
    5,
    "اكتملت المعاينة",
    '<p>تمت معاينة التجربة والاستبيان الأول. الاستبيان الثاني قيد الإعداد. لا تُرسل هذه النسخة أياً من إجابات الاستبيان إلى قاعدة البيانات.</p><div class="actions"><button onclick="downloadPreview()">تنزيل نتيجة اختبار محلية (CSV)</button><button class="secondary" onclick="aceAnswers={};trials=[];profile={};home()">العودة للرئيسية</button></div>',
  );
}
function downloadPreview() {
  const record = makeRecord();
  const score = scoreACE(aceAnswers);
  const row = {
    participant_id: record.participant_id,
    version: record.version,
    questionnaire_status: "ace_preview_abq_pending",
    ace_binary_total: score.binary_total,
    ace_unknown_domains: score.unknown_domains,
    ...Object.fromEntries(
      Object.entries(score.domains).map(([k, v]) => ["ace_" + k, v]),
    ),
    ...Object.fromEntries(
      Object.entries(aceAnswers).map(([k, v]) => ["ace_item_" + k, v]),
    ),
    ...summary(record.trials),
  };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([csv([row])], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "questionnaire_preview.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
