/* AURA Vision AI — local visual-layout review for office documents. */
(function () {
  "use strict";
  if (window.__AURA_VISION_AI__) return;
  window.__AURA_VISION_AI__ = true;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function getWords(data) {
    if (data && Array.isArray(data.words) && data.words.length) return data.words;
    var found = [];
    (data && data.lines || []).forEach(function (line) {
      (line.words || []).forEach(function (word) { found.push(word); });
    });
    return found;
  }

  function wordBox(word) {
    var box = word && word.bbox || {};
    var x0 = Number(box.x0), y0 = Number(box.y0), x1 = Number(box.x1), y1 = Number(box.y1);
    if (![x0, y0, x1, y1].every(Number.isFinite)) return null;
    return { x0: x0, y0: y0, x1: x1, y1: y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }

  function groupRows(words, height) {
    var items = words.map(function (word) {
      var box = wordBox(word);
      return box ? { word: word, box: box } : null;
    }).filter(Boolean).sort(function (a, b) {
      return a.box.cy - b.box.cy || a.box.x0 - b.box.x0;
    });
    var tolerance = Math.max(8, Number(height || 1000) * 0.012);
    var rows = [];
    items.forEach(function (item) {
      var row = rows.find(function (candidate) {
        return Math.abs(candidate.cy - item.box.cy) <= tolerance;
      });
      if (!row) {
        row = { cy: item.box.cy, items: [] };
        rows.push(row);
      }
      row.items.push(item);
      row.cy = row.items.reduce(function (sum, part) { return sum + part.box.cy; }, 0) / row.items.length;
    });
    return rows.map(function (row) {
      row.items.sort(function (a, b) { return a.box.x0 - b.box.x0; });
      return {
        y: Math.round(row.cy),
        text: row.items.map(function (item) { return String(item.word.text || "").trim(); }).filter(Boolean).join(" "),
        words: row.items,
        left: Math.min.apply(null, row.items.map(function (item) { return item.box.x0; })),
        right: Math.max.apply(null, row.items.map(function (item) { return item.box.x1; }))
      };
    }).filter(function (row) { return row.text; });
  }

  function detectColumns(rows, width) {
    var centers = [];
    rows.forEach(function (row) {
      if (row.words.length < 2) return;
      row.words.forEach(function (item) {
        var x = item.box.cx;
        var existing = centers.find(function (center) { return Math.abs(center - x) < Math.max(18, width * 0.035); });
        if (existing == null) centers.push(x);
        else centers[centers.indexOf(existing)] = (existing + x) / 2;
      });
    });
    return centers.sort(function (a, b) { return a - b; });
  }

  function analyzeLayout(data, width, height) {
    var words = getWords(data);
    var rows = groupRows(words, height);
    var columns = detectColumns(rows, Number(width || 1000));
    var lowConfidence = words.filter(function (word) {
      return Number.isFinite(Number(word.confidence)) && Number(word.confidence) < 55 && String(word.text || "").trim();
    }).slice(0, 30).map(function (word) {
      return { text: String(word.text || ""), confidence: Math.round(Number(word.confidence)) };
    });
    var rowCandidates = rows.filter(function (row) { return row.words.length >= 3; });
    var tableLikely = rowCandidates.length >= 2 && columns.length >= 2;
    var pageHeight = Number(height || 1);
    var regions = {
      header: rows.filter(function (row) { return row.y <= pageHeight * 0.22; }).length,
      body: rows.filter(function (row) { return row.y > pageHeight * 0.22 && row.y < pageHeight * 0.82; }).length,
      footer: rows.filter(function (row) { return row.y >= pageHeight * 0.82; }).length
    };
    return {
      wordCount: words.length,
      rowCount: rows.length,
      columns: columns.length,
      tableLikely: tableLikely,
      tableRows: tableLikely ? rowCandidates.slice(0, 12).map(function (row) { return row.text; }) : [],
      lowConfidence: lowConfidence,
      regions: regions,
      rows: rows.slice(0, 80).map(function (row) { return { y: row.y, text: row.text }; })
    };
  }

  function detectTextCues(text) {
    var value = String(text || "").toLocaleLowerCase();
    var cues = [];
    if (/(cachet|ختم|طابع|sceau)/i.test(value)) cues.push("ظهر ذكر الختم في النص المستخرج؛ وجود الختم نفسه غير مثبت.");
    if (/(signature|signé|signataire|الإمضاء|التوقيع|مضاء)/i.test(value)) cues.push("ظهر ذكر الإمضاء في النص المستخرج؛ لا يمكن تأكيد وجود توقيع بصري أو صحته.");
    if (/(date|التاريخ|حرر في|fait le)/i.test(value)) cues.push("توجد إشارة نصية إلى تاريخ؛ يلزم مقارنة التاريخ بالوثيقة الأصلية.");
    return cues;
  }

  function render(panel, report, cues) {
    panel.textContent = "";
    function add(tag, className, value) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      node.textContent = value;
      panel.appendChild(node);
      return node;
    }
    add("strong", "", "ملخص التخطيط البصري");
    add("p", "aura-vision-summary", "كلمات مقروءة: " + report.wordCount + " · أسطر تقريبية: " + report.rowCount + " · مناطق الصفحة: رأس " + report.regions.header + "، وسط " + report.regions.body + "، أسفل " + report.regions.footer);
    add("p", "aura-vision-summary", report.tableLikely
      ? "احتمال وجود جدول: نعم، ظهرت صفوف متعددة ومحاذاة أعمدة محتملة."
      : "لم تظهر مؤشرات كافية على جدول واضح؛ راجع التخطيط يدوياً.");
    if (report.tableRows.length) {
      add("strong", "", "صفوف مرشحة من الجدول");
      report.tableRows.forEach(function (line) { add("p", "aura-vision-row", line); });
    }
    add("strong", "", "كلمات تحتاج مراجعة");
    if (report.lowConfidence.length) {
      report.lowConfidence.forEach(function (item) {
        add("p", "aura-vision-row", item.text + " · ثقة OCR: " + item.confidence + "%");
      });
    } else add("p", "aura-vision-summary", "لم يرجع محرك OCR كلمات منخفضة الثقة؛ هذا لا يضمن خلو النص من الأخطاء.");
    add("strong", "", "مؤشرات إدارية");
    if (cues.length) cues.forEach(function (cue) { add("p", "aura-vision-row", cue); });
    else add("p", "aura-vision-summary", "لم تظهر كلمات تشير إلى ختم أو إمضاء أو تاريخ.");
    add("p", "aura-vision-warning", "تنبيه: التحليل يقدّر توزيع النص فقط. لا يتحقق من أصالة الوثيقة أو الختم أو التوقيع، وقد يخطئ في الجداول والحقول. لا تعتمد النتيجة دون مراجعة الصورة الأصلية.");
  }

  function loadScript(src, globalName) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () { window[globalName] ? resolve(window[globalName]) : reject(new Error("تعذر تحميل محرك القراءة.")); };
      script.onerror = function () { reject(new Error("تعذر تحميل مكتبة القراءة. تحقق من الاتصال.")); };
      document.head.appendChild(script);
    });
  }

  function imageToCanvas(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var image = new Image();
      image.onload = function () {
        var scale = Math.min(1, 2400 / Math.max(image.naturalWidth, image.naturalHeight));
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        var context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas);
      };
      image.onerror = function () { URL.revokeObjectURL(url); reject(new Error("تعذر فتح الصورة.")); };
      image.src = url;
    });
  }

  async function filePages(file, pdfjs) {
    if (file.type.startsWith("image/")) return [await imageToCanvas(file)];
    var bytes = new Uint8Array(await file.arrayBuffer());
    var pdf = await pdfjs.getDocument({ data: bytes }).promise;
    var pages = [];
    var count = Math.min(pdf.numPages, 2);
    for (var n = 1; n <= count; n++) {
      var page = await pdf.getPage(n);
      var viewport = page.getViewport({ scale: Math.min(2, 1800 / Math.max(page.getViewport({ scale: 1 }).width, page.getViewport({ scale: 1 }).height)) });
      var canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      await page.render({ canvasContext: canvas.getContext("2d", { willReadFrequently: true }), viewport: viewport }).promise;
      pages.push(canvas);
    }
    return pages;
  }

  async function analyzeFile(file, onProgress) {
    if (!file) throw new Error("اختَر صورة أو PDF أولاً.");
    if (file.size > 10 * 1024 * 1024) throw new Error("الحد الأقصى للملف 10 MB.");
    if (!(file.type.startsWith("image/") || file.type === "application/pdf" || /\.pdf$/i.test(file.name))) {
      throw new Error("الصيغة المدعومة هي الصور وPDF فقط.");
    }
    var T = await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js", "Tesseract");
    var pdfjs = null;
    if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
      pdfjs = await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "pdfjsLib");
      pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
    var pages = await filePages(file, pdfjs);
    var results = [];
    for (var i = 0; i < pages.length; i++) {
      if (onProgress) onProgress("تحليل الصفحة " + (i + 1) + " من " + pages.length + "...");
      var result = await T.recognize(pages[i], "ara+fra+eng");
      var data = result && result.data || {};
      var text = String(data.text || "").trim();
      results.push({
        page: i + 1,
        text: text,
        layout: analyzeLayout(data, pages[i].width, pages[i].height),
        cues: detectTextCues(text)
      });
      pages[i].width = pages[i].height = 1;
    }
    return { pages: results, pageLimit: 2, source: "local-ocr" };
  }

  function mount() {
    var hub = document.getElementById("auraAiHub");
    if (!hub || document.getElementById("auraVisionAI")) return;
    var section = document.createElement("section");
    section.id = "auraVisionAI";
    section.className = "aura-vision-ai";
    var heading = document.createElement("h3");
    heading.textContent = "👁️ AURA Vision AI · فهم التخطيط البصري";
    var note = document.createElement("p");
    note.className = "aura-vision-note";
    note.textContent = "قراءة محلية لتوزيع النص، الصفوف، الأعمدة والكلمات غير الواضحة. لا تتحقق من أصالة الأختام أو التوقيعات.";
    var label = document.createElement("label");
    label.htmlFor = "auraVisionFile";
    label.textContent = "اختيار صورة أو PDF للتحليل البصري";
    var input = document.createElement("input");
    input.id = "auraVisionFile";
    input.type = "file";
    input.accept = "image/*,application/pdf,.pdf";
    input.className = "aura-vision-input";
    var button = document.createElement("button");
    button.type = "button";
    button.className = "aura-vision-run";
    button.textContent = "تحليل التخطيط والحقول";
    var status = document.createElement("p");
    status.className = "aura-vision-note";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.textContent = "الملف يعالج داخل المتصفح ولا يتم رفعه أو حفظه.";
    var output = document.createElement("div");
    output.className = "aura-vision-result";
    output.setAttribute("aria-live", "polite");
    output.textContent = "نتائج التحليل ستظهر هنا.";
    section.append(heading, note, label, input, button, status, output);
    var checker = document.getElementById("auraFileChecker");
    if (checker && checker.parentNode) checker.parentNode.insertBefore(section, checker);
    else hub.appendChild(section);
    button.addEventListener("click", async function () {
      var file = input.files && input.files[0];
      if (!file) { status.textContent = "اختَر ملفاً أولاً."; return; }
      button.disabled = true;
      status.textContent = "جارٍ تحميل محرك التحليل المحلي...";
      try {
        var result = await analyzeFile(file, function (message) { status.textContent = message; });
        output.textContent = "";
        result.pages.forEach(function (page) {
          var pagePanel = document.createElement("section");
          pagePanel.className = "aura-vision-page";
          var pageTitle = document.createElement("h4");
          pageTitle.textContent = "الصفحة " + page.page;
          pagePanel.appendChild(pageTitle);
          render(pagePanel, page.layout, page.cues);
          output.appendChild(pagePanel);
        });
        status.textContent = "اكتمل التحليل محلياً. لم يتم رفع الملف أو حفظه. " +
          (file.type === "application/pdf" && result.pages.length === 2 ? "تم تحليل أول صفحتين فقط." : "");
      } catch (error) {
        status.textContent = error && error.message || "تعذر إكمال التحليل.";
      } finally {
        button.disabled = false;
      }
    });
  }

  window.AURA_VISION_AI = {
    analyzeLayout: analyzeLayout,
    detectTextCues: detectTextCues,
    analyzeFile: analyzeFile
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();