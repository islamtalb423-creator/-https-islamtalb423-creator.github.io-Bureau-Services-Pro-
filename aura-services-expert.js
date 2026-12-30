/* AURA Services Expert — curated, source-linked administrative knowledge.
 * Static local knowledge only. No eligibility decisions, document requirements, or submissions are inferred.
 */
(function () {
  "use strict";
  const reviewedAt = "2026-12-30";
  const records = [
    {
      id: "cnas-elhanaa",
      title: "فضاء الهناء — CNAS",
      category: "الضمان الاجتماعي",
      summary: "بوابة CNAS للمؤمّن لهم اجتماعياً. تعرض الصفحة خدمات مثل التسجيل، التحقق من شهادات الانتساب وعدم الانتساب، متابعة التعويضات والإشعارات.",
      steps: ["افتح البوابة الرسمية وتأكد من ظهور نطاق cnas.dz.", "استعمل حساب صاحب الملف بنفسه؛ لا تطلب منه مشاركة كلمة المرور أو رمز التحقق.", "اختر الخدمة الظاهرة في البوابة، وراجع النتيجة مع صاحب الملف."],
      requirements: "لم تُدرج قائمة وثائق أو شروط أهلية ثابتة؛ تختلف حسب الخدمة والوضعية ويجب مراجعتها داخل البوابة أو لدى CNAS.",
      status: "verified-link",
      statusLabel: "رابط رسمي مباشر",
      url: "https://elhanaa.cnas.dz/",
      sourceLabel: "بوابة فضاء الهناء الرسمية",
      sourceUrl: "https://elhanaa.cnas.dz/",
      sourceNote: "تظهر الصفحة خدمات التسجيل والتحقق من الشهادات ومتابعة التعويضات."
    },
    {
      id: "casnos-damancom",
      title: "ضمانكم — CASNOS",
      category: "الضمان الاجتماعي",
      summary: "بوابة رقمية للصندوق الوطني للضمان الاجتماعي لغير الأجراء. تشير صفحة وزارة العمل إلى خدمات الانتساب والتصريح بالنشاط ومتابعة الوضعية والدفع وطلب بعض الوثائق عن بعد.",
      steps: ["افتح بوابة CASNOS وتحقق من صلاحية الخدمة المطلوبة.", "خلّي صاحب الملف يدخل بياناته بنفسه.", "لا تعتمد على شرح قديم إذا كانت واجهة البوابة أو التعليمات الحالية مختلفة."],
      requirements: "التفاصيل والوثائق تختلف حسب العملية؛ لا توجد قائمة موحدة مؤكدة في هذه البطاقة.",
      status: "verify-current",
      statusLabel: "الرابط والخدمات يلزم إعادة تحقق",
      url: "https://damancom.casnos.dz/",
      sourceLabel: "وزارة العمل — عرض الخدمات الرقمية",
      sourceUrl: "https://www.mtess.gov.dz/ar/consignes-covid-19/",
      sourceNote: "مصدر وزاري أقدم يذكر بوابة ضمانكم؛ يلزم التأكد من استمرار كل خدمة قبل توجيه المواطن."
    },
    {
      id: "civil-status",
      title: "وثائق الحالة المدنية عن بعد",
      category: "الحالة المدنية",
      summary: "روابط إلكترونية لاستخراج وثائق الميلاد والزواج والوفاة على نطاق وزارة الداخلية.",
      steps: ["حدد نوع الوثيقة المطلوبة بدقة.", "افتح الرابط الموافق من نطاق interieur.gov.dz.", "اتبع التعليمات الحالية الظاهرة في البوابة ولا تحتفظ ببيانات الدخول."],
      requirements: "لا تعرض هذه البطاقة شروطاً أو آجالاً أو صلاحية قانونية؛ تحقق من التعليمات التي تظهر في البوابة الرسمية.",
      status: "official-domain",
      statusLabel: "روابط على نطاق حكومي",
      links: [
        { label: "شهادة الميلاد", url: "https://etatcivil.interieur.gov.dz/ActeNaissance/" },
        { label: "عقد الزواج", url: "https://etatcivil.interieur.gov.dz/ActeMariage/" },
        { label: "شهادة الوفاة", url: "https://etatcivil.interieur.gov.dz/ActeDeces/" }
      ],
      sourceLabel: "مديرية التجارة لولاية البليدة — دليل روابط الحالة المدنية",
      sourceUrl: "https://dcwblida.dz/index.php?Itemid=196&limitstart=50&option=com_content&view=frontpage",
      sourceNote: "صفحة مديرية حكومية تدرج روابط الحالة المدنية على نطاق وزارة الداخلية."
    },
    {
      id: "fnpos-rural-2027",
      title: "إعانة FNPOS للسكن الريفي — 2027",
      category: "السكن والإعانات",
      summary: "أفادت وكالة الأنباء الجزائرية يوم 24 ديسمبر 2026 بالموافقة على إطلاق شطر ثانٍ يتضمن 70 ألف إعانة، مع إعلان فتح التسجيل ابتداءً من الأسبوع الثاني من جانفي 2027. لم يحدد الخبر اليوم الدقيق ولا كل الشروط والوثائق.",
      steps: ["تابع الإعلان الرسمي للصندوق ووزارة العمل قبل فتح أي ملف.", "لا تعتمد على قوائم وثائق متداولة أو شروط دورات سابقة باعتبارها نهائية.", "بعد صدور التعليمات، طابق كل شرط ووثيقة مع النص الرسمي والمنصة."],
      requirements: "الشروط والوثائق النهائية غير مثبتة في المصدر الإخباري المشار إليه؛ لا تستعمل هذه البطاقة للقبول أو الرفض.",
      status: "pending-official-details",
      statusLabel: "تفاصيل الدورة تنتظر الإعلان الرسمي",
      url: "https://aide-rurale.fnpos.dz/",
      urlNote: "الرابط مدرج كعنوان منصة متداول/مستخدم سابقاً، لكن خبر APS لا يؤكده صراحةً؛ تحقق من إعلان FNPOS قبل إدخاله كالرابط المعتمد.",
      sourceLabel: "وكالة الأنباء الجزائرية APS — 24 ديسمبر 2026",
      sourceUrl: "https://www.aps.dz/fr/algerie/actualite-nationale/my1snfo7-hattab-annonce-l-approbation-du-president-de-la-republique-pour-le-lancement-de-la-2eme-tranche-de-l-aide-au-logement-rural",
      sourceNote: "يؤكد الخبر الإطار العام وموعداً أسبوعياً تقريبياً فقط، ولا يحدد اليوم أو الملف النهائي أو رابط التسجيل."
    }
  ];
  function normalize(value) {
    return String(value || "").toLocaleLowerCase("ar")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/[ىي]/g, "ي").replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }
  function search(query) {
    const q = normalize(query);
    if (!q) return records.slice();
    const terms = q.split(/\s+/).filter(Boolean);
    return records.filter(item => {
      const haystack = normalize([item.title,item.category,item.summary,item.requirements,item.id].join(" "));
      return terms.some(term => haystack.includes(term));
    });
  }
  function answer(query) {
    const q = normalize(query);
    if (!/(منحه|بطاله|cnas|casnos|ضمان|حاله مدنيه|ميلاد|زواج|وفاه|fnpos|سكن ريفي|السكن الريفي)/.test(q)) return "";
    const matches = search(query);
    if (!matches.length) return "";
    return "AURA SERVICES EXPERT · معلومات مرجعية محلية\n\n" + matches.slice(0,3).map(item =>
      item.title + "\n" + item.summary + "\nالحالة: " + item.statusLabel +
      "\nالشروط/الوثائق: " + item.requirements +
      "\nالمصدر: " + item.sourceLabel + " — " + item.sourceUrl +
      (item.urlNote ? "\nتنبيه الرابط: " + item.urlNote : "")
    ).join("\n\n---\n\n") +
    "\n\nتاريخ مراجعة هذه البطاقة: " + reviewedAt +
    "\nمهم: هذه مساعدة تنظيمية وليست قرار أهلية أو تأكيداً نهائياً للإجراء. افتح المصدر الرسمي وتحقق من آخر إعلان قبل خدمة المواطن.";
  }
  function addLink(parent, label, url) {
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.textContent = label; parent.appendChild(a);
  }
  function mount() {
    const hub = document.getElementById("auraAiHub");
    if (!hub || document.getElementById("auraServicesExpert")) return;
    const section = document.createElement("section");
    section.id = "auraServicesExpert";
    section.className = "aura-expert";
    const heading = document.createElement("h3");
    heading.textContent = "📚 AURA Services Expert · قاعدة معرفة الخدمات";
    const note = document.createElement("p");
    note.textContent = "ابحث عن خدمة إدارية. كل بطاقة تعرض المصدر وتاريخ المراجعة وحالة التحقق؛ المعلومات غير المؤكدة تبقى معلّمة بوضوح.";
    const input = document.createElement("input");
    input.type = "search"; input.placeholder = "مثال: CNAS، الحالة المدنية، FNPOS...";
    input.setAttribute("aria-label", "البحث في قاعدة معرفة الخدمات");
    const list = document.createElement("div");
    list.className = "aura-expert-list";
    function render() {
      list.textContent = "";
      const found = search(input.value);
      if (!found.length) { list.textContent = "ما لقيناش بطاقة مطابقة. لازم نضيفو الخدمة بعد التحقق من مصدر رسمي."; return; }
      found.forEach(item => {
        const card = document.createElement("article");
        card.className = "aura-expert-card";
        const title = document.createElement("strong"); title.textContent = item.title;
        const status = document.createElement("span"); status.className = "aura-expert-status"; status.textContent = item.statusLabel;
        const summary = document.createElement("p"); summary.textContent = item.summary;
        const req = document.createElement("p"); req.textContent = "الشروط والوثائق: " + item.requirements;
        const source = document.createElement("small"); source.textContent = "آخر مراجعة: " + reviewedAt + " · المصدر: " + item.sourceLabel;
        card.append(title,status,summary,req,source);
        if (item.url) {
          const linkNote = document.createElement("p");
          if (item.urlNote) linkNote.textContent = item.urlNote;
          card.appendChild(linkNote);
          addLink(card,"فتح البوابة / الرابط",item.url);
        }
        (item.links || []).forEach(link => addLink(card,link.label,link.url));
        addLink(card,"فتح المصدر",item.sourceUrl);
        list.appendChild(card);
      });
    }
    input.addEventListener("input",render);
    section.append(heading,note,input,list);
    const context = document.getElementById("auraAiContext");
    if (context && context.parentNode) context.parentNode.insertBefore(section,context.nextSibling);
    else hub.insertBefore(section,hub.children[1] || null);
    render();
  }
  window.AURA_SERVICES_EXPERT = { reviewedAt, records, search, answer, mount };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
