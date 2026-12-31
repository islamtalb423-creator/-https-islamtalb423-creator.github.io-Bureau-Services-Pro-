/* AURA File Checker — local, read-only document checklist assistant. */
(function () {
  "use strict";
  if (window.__AURA_FILE_CHECKER__) return;
  window.__AURA_FILE_CHECKER__ = true;

  function normalize(value) {
    return String(value || "").toLocaleLowerCase("ar")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/[ىي]/g, "ي").replace(/ة/g, "ه")
      .replace(/[ـًٌٍَُِّْٰ]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\s+/g, " ").trim();
  }
  function tokens(value) {
    return normalize(value).split(" ").filter(function (word) { return word.length > 2; });
  }
  function matchRequirement(requirement, documents) {
    var req = normalize(requirement);
    if (!req) return { status: "invalid", matched: [] };
    var reqTokens = tokens(requirement);
    var matched = [];
    var possible = [];
    documents.forEach(function (doc, index) {
      var label = normalize(doc.type || doc.name || "");
      var text = normalize(doc.text || "");
      if (label && (label === req || label.indexOf(req) >= 0 || req.indexOf(label) >= 0)) {
        matched.push(index);
        return;
      }
      var exactText = text && (text.indexOf(req) >= 0);
      if (exactText) {
        matched.push(index);
        return;
      }
      var docTokens = new Set(tokens((doc.type || "") + " " + (doc.name || "") + " " + (doc.text || "")));
      var overlap = reqTokens.filter(function (word) { return docTokens.has(word); }).length;
      var ratio = reqTokens.length ? overlap / reqTokens.length : 0;
      if (ratio >= 0.5 && overlap >= 2) possible.push(index);
    });
    if (matched.length) return { status: "found", matched: matched };
    if (possible.length) return { status: "review", matched: possible };
    return { status: "missing", matched: [] };
  }
  function checkDocuments(requirements, documents, fieldExtractor) {
    var required = (Array.isArray(requirements) ? requirements : String(requirements || "").split(/\r?\n/))
      .map(function (item) { return String(item || "").trim(); }).filter(Boolean);
    var docs = Array.isArray(documents) ? documents : [];
    var results = required.map(function (item) {
      var match = matchRequirement(item, docs);
      return { requirement: item, status: match.status, documentIndexes: match.matched };
    });
    var found = results.filter(function (item) { return item.status === "found"; }).length;
    var review = results.filter(function (item) { return item.status === "review"; }).length;
    var missing = results.filter(function (item) { return item.status === "missing"; }).length;
    var conflicts = [];
    if (typeof fieldExtractor === "function") {
      var values = {};
      docs.forEach(function (doc, index) {
        var fields = fieldExtractor(doc.text || "");
        (fields || []).forEach(function (field) {
          if (!field || !["name", "issueDate", "institution", "schoolYear"].includes(field.key) || !field.value) return;
          if (!values[field.key]) values[field.key] = [];
          values[field.key].push({ value: String(field.value).trim(), documentIndex: index });
        });
      });
      Object.keys(values).forEach(function (key) {
        var distinct = Array.from(new Set(values[key].map(function (item) { return normalize(item.value); })));
        if (distinct.length > 1) conflicts.push({ key: key, values: values[key] });
      });
    }
    return {
      totalRequired: required.length,
      found: found,
      review: review,
      missing: missing,
      documentsCount: docs.length,
      results: results,
      conflicts: conflicts,
      status: missing || review || conflicts.length ? "needs-review" : (required.length ? "matched" : "no-checklist")
    };
  }

  function mount() {
    var hub = document.getElementById("auraAiHub");
    if (!hub || document.getElementById("auraFileChecker")) return;
    var section = document.createElement("section");
    section.id = "auraFileChecker";
    section.className = "aura-file-checker";
    var title = document.createElement("h3");
    title.textContent = "🗂️ AURA File Checker · مدقّق ملفات المكتب";
    var note = document.createElement("p");
    note.className = "aura-file-note";
    note.textContent = "أضف قائمة الوثائق المطلوبة من المصدر الرسمي، ثم افحص الوثائق واحدةً تلو الأخرى عبر OCR الموجود في AURA AI. النتائج اقتراحات للمراجعة وليست قرار قبول أو رفض.";
    var serviceLabel = document.createElement("label");
    serviceLabel.textContent = "اسم الخدمة / نوع الملف";
    var service = document.createElement("input");
    service.type = "text";
    service.id = "auraCheckerService";
    service.placeholder = "مثال: ملف التسجيل في مسابقة توظيف";
    service.autocomplete = "off";
    service.className = "aura-checker-input";
    var reqLabel = document.createElement("label");
    reqLabel.textContent = "الوثائق المطلوبة (كل وثيقة في سطر مستقل)";
    var req = document.createElement("textarea");
    req.id = "auraCheckerRequirements";
    req.rows = 4;
    req.placeholder = "أدخل القائمة كما وردت في الإعلان أو المصدر الرسمي...";
    req.className = "aura-checker-input";
    var reqHint = document.createElement("small");
    reqHint.textContent = "لا نعتمد قائمة ثابتة للشروط؛ المتطلبات تختلف حسب الخدمة والإعلان والجهة.";
    var currentLabel = document.createElement("label");
    currentLabel.textContent = "تسمية الوثيقة الحالية (اختياري لتصحيح التصنيف)";
    var current = document.createElement("input");
    current.id = "auraCheckerCurrentLabel";
    current.type = "text";
    current.placeholder = "مثال: شهادة إقامة";
    current.className = "aura-checker-input";
    var add = document.createElement("button");
    add.type = "button";
    add.id = "auraCheckerAdd";
    add.className = "aura-checker-primary";
    add.textContent = "إضافة نتيجة OCR الحالية إلى الملف";
    var docsList = document.createElement("div");
    docsList.id = "auraCheckerDocuments";
    docsList.className = "aura-checker-documents";
    var run = document.createElement("button");
    run.type = "button";
    run.id = "auraCheckerRun";
    run.className = "aura-checker-primary";
    run.textContent = "فحص قائمة الوثائق";
    var clear = document.createElement("button");
    clear.type = "button";
    clear.id = "auraCheckerClear";
    clear.className = "aura-checker-secondary";
    clear.textContent = "مسح الملف المؤقت";
    var result = document.createElement("div");
    result.id = "auraCheckerResult";
    result.className = "aura-checker-result";
    result.setAttribute("aria-live", "polite");
    result.textContent = "لم يبدأ الفحص بعد. أضف قائمة المتطلبات ثم حلّل الوثائق وأضف نتائج OCR.";
    var actions = document.createElement("div");
    actions.className = "aura-checker-actions";
    actions.append(run, clear);
    section.append(title, note, serviceLabel, service, reqLabel, req, reqHint, currentLabel, current, add, docsList, actions, result);

    var expert = document.getElementById("auraServicesExpert");
    if (expert && expert.parentNode) expert.parentNode.insertBefore(section, expert.nextSibling);
    else {
      var context = document.getElementById("auraAiContext");
      if (context && context.parentNode) context.parentNode.insertBefore(section, context.nextSibling);
      else hub.insertBefore(section, hub.children[1] || null);
    }

    var documents = [];
    function renderDocs() {
      docsList.textContent = "";
      if (!documents.length) {
        var empty = document.createElement("p");
        empty.className = "aura-file-note";
        empty.textContent = "مازال ما أضفت حتى وثيقة. استعمل اختيار الملف وتحليل OCR في الأعلى، ثم اضغط إضافة النتيجة.";
        docsList.appendChild(empty);
        return;
      }
      documents.forEach(function (doc, index) {
        var row = document.createElement("div");
        row.className = "aura-checker-doc";
        var label = document.createElement("strong");
        label.textContent = (index + 1) + ". " + doc.type;
        var detail = document.createElement("small");
        detail.textContent = "نص مستخرج: " + doc.textLength + " حرف · محفوظ مؤقتاً في الذاكرة فقط";
        row.append(label, detail);
        docsList.appendChild(row);
      });
    }
    function renderResult(report) {
      result.textContent = "";
      var heading = document.createElement("strong");
      heading.textContent = "نتيجة فحص " + (service.value.trim() || "الملف") + ": " +
        report.found + " موجودة · " + report.review + " تحتاج مراجعة · " + report.missing + " ناقصة";
      result.appendChild(heading);
      var list = document.createElement("ul");
      report.results.forEach(function (item) {
        var li = document.createElement("li");
        var status = item.status === "found" ? "موجودة حسب المؤشرات" :
          item.status === "review" ? "مطابقة محتملة — راجع يدوياً" : "غير موجودة ضمن الوثائق المضافة";
        li.textContent = item.requirement + " — " + status;
        list.appendChild(li);
      });
      result.appendChild(list);
      if (report.conflicts.length) {
        var conflictTitle = document.createElement("strong");
        conflictTitle.textContent = "تعارضات محتملة تحتاج تحقق:";
        result.appendChild(conflictTitle);
        var conflictList = document.createElement("ul");
        report.conflicts.forEach(function (conflict) {
          var li = document.createElement("li");
          li.textContent = conflict.key + ": " + conflict.values.map(function (item) { return item.value; }).join(" / ");
          conflictList.appendChild(li);
        });
        result.appendChild(conflictList);
      } else {
        var noConflict = document.createElement("p");
        noConflict.textContent = "لم يتم رصد اختلاف واضح في الحقول المشتركة التي أمكن استخراجها.";
        result.appendChild(noConflict);
      }
      var caution = document.createElement("p");
      caution.className = "aura-file-note";
      caution.textContent = "تنبيه: وجود الوثيقة يعني وجود مؤشرات نصية فقط، ولا يثبت أصالتها أو صلاحيتها أو استيفاء الشروط القانونية. راجع الأصل والإعلان الرسمي قبل أي إجراء.";
      result.appendChild(caution);
    }

    add.addEventListener("click", function () {
      var textArea = document.getElementById("auraAiDocument");
      var text = textArea ? textArea.value.trim() : "";
      if (!text) {
        result.textContent = "حلّل وثيقة في أداة OCR بالأعلى أو ألصق نصها أولاً.";
        return;
      }
      var api = window.AURA_AI_DOCUMENT;
      var classification = api && api.classifyDocument ? api.classifyDocument(text) : null;
      var label = current.value.trim() || (classification && classification.name) || "وثيقة غير مصنفة";
      if (label.indexOf("غير محدد") >= 0 && !current.value.trim()) label = "وثيقة غير مصنفة — مراجعة يدوية";
      documents.push({ type: label, text: text, textLength: text.length });
      current.value = "";
      renderDocs();
      result.textContent = "تمت إضافة الوثيقة إلى قائمة الفحص المؤقتة. يمكنك إضافة وثائق أخرى بنفس الطريقة.";
    });
    run.addEventListener("click", function () {
      var requirements = req.value.split(/\r?\n/).map(function (item) { return item.trim(); }).filter(Boolean);
      if (!requirements.length) {
        result.textContent = "أدخل قائمة الوثائق المطلوبة من الإعلان أو المصدر الرسمي قبل بدء الفحص.";
        return;
      }
      var api = window.AURA_AI_DOCUMENT;
      var report = checkDocuments(requirements, documents, api && api.extractDocumentFields);
      renderResult(report);
    });
    clear.addEventListener("click", function () {
      documents = [];
      renderDocs();
      result.textContent = "تم مسح قائمة الوثائق ونتيجة الفحص المؤقتة من الذاكرة.";
      current.value = "";
    });
    renderDocs();
  }

  window.AURA_FILE_CHECKER = { normalize: normalize, checkDocuments: checkDocuments };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();