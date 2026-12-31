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

  function isArabicText(value) {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(String(value || ""));
  }

  function boxOverlap(a, b) {
    var aa = wordBox(a), bb = wordBox(b);
    if (!aa || !bb) return 0;
    var x = Math.max(0, Math.min(aa.x1, bb.x1) - Math.max(aa.x0, bb.x0));
    var y = Math.max(0, Math.min(aa.y1, bb.y1) - Math.max(aa.y0, bb.y0));
    var intersection = x * y;
    var areaA = Math.max(1, (aa.x1 - aa.x0) * (aa.y1 - aa.y0));
    var areaB = Math.max(1, (bb.x1 - bb.x0) * (bb.y1 - bb.y0));
    return intersection / Math.max(1, areaA + areaB - intersection);
  }

  function mergeLanguageWords(arabicWords, latinWords) {
    var candidates = [];
    (arabicWords || []).forEach(function (word) { candidates.push({ word: word, pass: "ara" }); });
    (latinWords || []).forEach(function (word) { candidates.push({ word: word, pass: "latin" }); });
    var groups = [];
    candidates.forEach(function (candidate) {
      var group = groups.find(function (entry) {
        return entry.some(function (item) { return boxOverlap(item.word, candidate.word) >= 0.28; });
      });
      if (!group) groups.push([candidate]);
      else group.push(candidate);
    });
    return groups.map(function (group) {
      var arabicCandidates = group.filter(function (item) {
        return item.pass === "ara" && isArabicText(item.word.text) && Number(item.word.confidence || 0) >= 45;
      });
      if (arabicCandidates.length) {
        arabicCandidates.sort(function (a, b) {
          return Number(b.word.confidence || 0) - Number(a.word.confidence || 0);
        });
        return arabicCandidates[0].word;
      }
      var latinCandidates = group.filter(function (item) {
        return item.pass === "latin" && !isArabicText(item.word.text) && Number(item.word.confidence || 0) >= 45;
      });
      if (latinCandidates.length) {
        latinCandidates.sort(function (a, b) {
          return Number(b.word.confidence || 0) - Number(a.word.confidence || 0);
        });
        return latinCandidates[0].word;
      }
      group.sort(function (a, b) {
        return Number(b.word.confidence || 0) - Number(a.word.confidence || 0);
      });
      return group[0].word;
    }).filter(function (word) { return String(word.text || "").trim(); });
  }

  function buildReadableText(words, height) {
    return groupRows(words || [], height || 1000).map(function (row) { return row.text; }).join("\n");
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
      var arabicCount = row.items.filter(function (item) { return isArabicText(item.word.text); }).length;
      var rtl = arabicCount > row.items.length / 2;
      row.items.sort(function (a, b) { return rtl ? b.box.x0 - a.box.x0 : a.box.x0 - b.box.x0; });
      return {
        y: Math.round(row.cy),
        direction: rtl ? "rtl" : "ltr",
        text: row.items.map(function (item) { return String(item.word.text || "").trim(); }).filter(Boolean).join(" "),
        words: row.items,
        left: Math.min.apply(null, row.items.map(function (item) { return item.box.x0; })),
        right: Math.max.apply(null, row.items.map(function (item) { return item.box.x1; }))
      };
    }).filter(function (row) { return row.text; });
  }

  function detectColumns(rows, width) {
    var clusters = [];
    var tolerance = Math.max(18, width * 0.035);
    rows.forEach(function (row, rowIndex) {
      if (row.words.length < 2) return;
      row.words.forEach(function (item) {
        var x = item.box.cx;
        var existing = clusters.find(function (cluster) { return Math.abs(cluster.center - x) < tolerance; });
        if (!existing) {
          clusters.push({ center: x, rows: [rowIndex] });
        } else {
          existing.center = (existing.center + x) / 2;
          if (existing.rows.indexOf(rowIndex) === -1) existing.rows.push(rowIndex);
        }
      });
    });
    return clusters.filter(function (cluster) { return cluster.rows.length >= 2; })
      .sort(function (a, b) { return a.center - b.center; });
  }

  function analyzeLayout(data, width, height) {
    var words = getWords(data);
    var rows = groupRows(words, height);
    var columns = detectColumns(rows, Number(width || 1000));
    var scoredWords = words.filter(function (word) {
      return Number.isFinite(Number(word.confidence)) && String(word.text || "").trim();
    });
    var lowConfidence = scoredWords.filter(function (word) { return Number(word.confidence) < 70; })
      .slice(0, 30).map(function (word) {
        return { text: String(word.text || ""), confidence: Math.round(Number(word.confidence)) };
      });
    var reliableWordCount = scoredWords.filter(function (word) { return Number(word.confidence) >= 70; }).length;
    var averageConfidence = scoredWords.length
      ? Math.round(scoredWords.reduce(function (sum, word) { return sum + Number(word.confidence); }, 0) / scoredWords.length)
      : null;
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
      reliableWordCount: reliableWordCount,
      lowConfidenceCount: lowConfidence.length,
      averageConfidence: averageConfidence,
      quality: averageConfidence == null ? "unknown" : averageConfidence >= 80 ? "good" : averageConfidence >= 65 ? "review" : "poor",
      rowCount: rows.length,
      columns: columns.length,
      tableLikely: tableLikely,
      tableRows: tableLikely ? rowCandidates.slice(0, 12).map(function (row) { return row.text; }) : [],
      lowConfidence: lowConfidence,
      regions: regions,
      rows: rows.slice(0, 80).map(function (row) { return { y: row.y, text: row.text, direction: row.direction }; })
    };
  }

  function extractFields(text) {
    var lines = String(text || "").split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
    var fields = [];
    var definitions = [
      { key: "name", label: "الاسم", pattern: /(?:الاسم\s*(?:الكامل)?|اسم\s*المعني|nom\s*(?:et|&)\s*pr[ée]nom|pr[ée]nom)\s*[:：\-]?\s*(.{2,70})/i },
      { key: "surname", label: "اللقب", pattern: /(?:اللقب|اسم\s*العائلة|nom\s*de\s*famille)\s*[:：\-]?\s*(.{2,60})/i },
      { key: "birthDate", label: "تاريخ الميلاد", pattern: /(?:تاريخ\s*الميلاد|تاريخ\s*الازدياد|date\s*de\s*naissance)\s*[:：\-]?\s*(.{4,35})/i },
      { key: "birthPlace", label: "مكان الميلاد", pattern: /(?:مكان\s*الميلاد|مكان\s*الازدياد|lieu\s*de\s*naissance)\s*[:：\-]?\s*(.{2,60})/i },
      { key: "institution", label: "المؤسسة", pattern: /(?:المؤسسة|المؤسسة\s*التعليمية|الجامعة|المدرسة|établissement|universit[ée]|lyc[ée]e|coll[èe]ge)\s*[:：\-]?\s*(.{2,80})/i },
      { key: "schoolYear", label: "السنة الدراسية", pattern: /(?:السنة\s*الدراسية|السنة\s*التعليمية|ann[ée]e\s*scolaire|ann[ée]e\s*universitaire)\s*[:：\-]?\s*(.{4,30})/i },
      { key: "issueDate", label: "تاريخ الإصدار", pattern: /(?:حرر\s*في|تاريخ\s*الإصدار|تاريخ\s*التسليم|d[ée]livr[ée]\s*le|fait\s*le|date\s*d['’]?[ée]mission)\s*[:：\-]?\s*(.{4,35})/i },
      { key: "registrationNumber", label: "رقم التسجيل", pattern: /(?:رقم\s*التسجيل|رقم\s*الملف|matricule|n[°ºo]\s*(?:d['’]?)?inscription|num[ée]ro\s*de\s*dossier)\s*[:：\-]?\s*([A-Z0-9\/\-]{3,35})/i }
    ];
    definitions.forEach(function (definition) {
      for (var i = 0; i < lines.length; i++) {
        var match = lines[i].match(definition.pattern);
        if (match && match[1]) {
          var value = match[1].replace(/^[\s:：\-]+|[\s;،]+$/g, "").trim();
          if (value && value.length <= 100) {
            fields.push({ key: definition.key, label: definition.label, value: value, source: "label-match" });
            break;
          }
        }
      }
    });
    var datePattern = /\b(?:0?[1-9]|[12]\d|3[01])[\/.-](?:0?[1-9]|1[0-2])[\/.-](?:19|20)\d{2}\b/g;
    var seenDates = new Set(fields.filter(function (field) { return /date/i.test(field.key); }).map(function (field) { return field.value; }));
    lines.forEach(function (line) {
      var dates = line.match(datePattern) || [];
      dates.forEach(function (date) {
        if (!seenDates.has(date)) {
          fields.push({ key: "date", label: "تاريخ ظاهر", value: date, source: "date-pattern" });
          seenDates.add(date);
        }
      });
    });
    return fields.slice(0, 12);
  }

  function detectTextCues(text) {
    var value = String(text || "").toLocaleLowerCase();
    var cues = [];
    if (/(cachet|ختم|طابع|sceau)/i.test(value)) cues.push("ظهر ذكر الختم في النص المستخرج؛ وجود الختم نفسه غير مثبت.");
    if (/(signature|signé|signataire|الإمضاء|التوقيع|مضاء)/i.test(value)) cues.push("ظهر ذكر الإمضاء في النص المستخرج؛ لا يمكن تأكيد وجود توقيع بصري أو صحته.");
    if (/(date|التاريخ|حرر في|fait le)/i.test(value)) cues.push("توجد إشارة نصية إلى تاريخ؛ يلزم مقارنة التاريخ بالوثيقة الأصلية.");
    return cues;
  }

  function render(panel, report, cues, recognizedText, fields) {
    panel.textContent = "";
    function add(tag, className, value) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      node.textContent = value;
      node.dir = "auto";
      panel.appendChild(node);
      return node;
    }
    add("strong", "", "ملخص التخطيط البصري");
    add("p", "aura-vision-summary", "كلمات OCR: " + report.wordCount + " · كلمات بثقة 70% فأكثر: " + report.reliableWordCount + " · كلمات للمراجعة: " + report.lowConfidenceCount + " · متوسط الثقة: " + (report.averageConfidence == null ? "غير متاح" : report.averageConfidence + "%") + " · جودة القراءة: " + (report.quality === "good" ? "جيدة مبدئياً" : report.quality === "review" ? "تحتاج مراجعة" : report.quality === "poor" ? "ضعيفة" : "غير محددة") + " · أسطر: " + report.rowCount);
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
    add("strong", "", "النص المستخرج — راجعه وصححه قبل الاستعمال");
    var textArea = document.createElement("textarea");
    textArea.className = "aura-vision-text";
    textArea.value = String(recognizedText || "");
    textArea.dir = "auto";
    textArea.rows = 8;
    textArea.setAttribute("aria-label", "النص المستخرج القابل للتصحيح");
    textArea.placeholder = "النص المستخرج سيظهر هنا للمراجعة والتصحيح...";
    panel.appendChild(textArea);
    var copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "aura-vision-copy";
    copyButton.textContent = "نسخ النص بعد المراجعة";
    copyButton.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textArea.value).then(function () {
          copyButton.textContent = "تم نسخ النص";
        }).catch(function () { textArea.focus(); textArea.select(); });
      } else {
        textArea.focus();
        textArea.select();
        try { document.execCommand("copy"); copyButton.textContent = "تم نسخ النص"; } catch (error) {}
      }
    });
    panel.appendChild(copyButton);
    add("strong", "", "الحقول التي أمكن التعرف عليها");
    if (fields && fields.length) {
      fields.forEach(function (field) {
        add("p", "aura-vision-row", field.label + ": " + field.value + (field.source === "date-pattern" ? " · تاريخ مرشح يحتاج تأكيداً" : ""));
      });
    } else {
      add("p", "aura-vision-summary", "لم يتم العثور على حقول معنونة بثقة كافية. قد تكون تسميات الحقول غير مقروءة أو غير موجودة في الوثيقة.");
    }
    add("strong", "", "توزيع الصفحة");
    add("p", "aura-vision-summary", "أعلى الصفحة: " + report.regions.header + " أسطر · المحتوى: " + report.regions.body + " · أسفل الصفحة: " + report.regions.footer + " · أعمدة محتملة: " + report.columns);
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

  function enhanceCanvas(canvas) {
    var context = canvas.getContext("2d", { willReadFrequently: true });
    var imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    var pixels = imageData.data;
    for (var i = 0; i < pixels.length; i += 4) {
      var gray = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
      var adjusted = clamp((gray - 128) * 1.18 + 128, 0, 255);
      pixels[i] = pixels[i + 1] = pixels[i + 2] = adjusted;
    }
    context.putImageData(imageData, 0, 0);
    return canvas;
  }

  async function filePages(file, pdfjs) {
    if (file.type.startsWith("image/")) return [enhanceCanvas(await imageToCanvas(file))];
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
      pages.push(enhanceCanvas(canvas));
    }
    return pages;
  }

  async function analyzeFile(file, onProgress) {
    if (!file) throw new Error("اختَر صورة أو PDF أولاً.");
    if (file.size > 10 * 1024 * 1024) throw new Error("الحد الأقصى للملف 10 MB.");
    if (!(file.type.startsWith("image/") || file.type === "application/pdf" || /\\.pdf$/i.test(file.name))) {
      throw new Error("الصيغة المدعومة هي الصور وPDF فقط.");
    }
    var T = await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js", "Tesseract");
    if (!T || typeof T.createWorker !== "function") {
      throw new Error("نسخة محرك OCR غير متوافقة. حدّث الصفحة ثم أعد المحاولة.");
    }
    var pdfjs = null;
    if (file.type === "application/pdf" || /\\.pdf$/i.test(file.name)) {
      pdfjs = await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "pdfjsLib");
      pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
    var pages = await filePages(file, pdfjs);
    var results = [];
    var worker = null;
    var activeLanguage = "ara";
    var pageNo = 0;
    try {
      worker = await T.createWorker("ara", 1, {
        logger: function (message) {
          if (!onProgress || !message || !message.status) return;
          var percent = Number.isFinite(message.progress) ? " " + Math.round(message.progress * 100) + "%" : "";
          onProgress("OCR " + activeLanguage + " — صفحة " + pageNo + ": " + message.status + percent);
        }
      });
      for (var i = 0; i < pages.length; i++) {
        pageNo = i + 1;
        if (onProgress) onProgress("قراءة العربية — الصفحة " + pageNo + "...");
        activeLanguage = "ara";
        var arabicResult = await worker.recognize(pages[i]);
        var arabicData = arabicResult && arabicResult.data || {};

        if (onProgress) onProgress("قراءة الفرنسية والأرقام — الصفحة " + pageNo + "...");
        activeLanguage = "fra+eng";
        await worker.reinitialize("fra+eng", 1);
        var latinResult = await worker.recognize(pages[i]);
        var latinData = latinResult && latinResult.data || {};

        var mergedWords = mergeLanguageWords(getWords(arabicData), getWords(latinData));
        var data = { words: mergedWords };
        var text = buildReadableText(mergedWords, pages[i].height);
        var layout = analyzeLayout(data, pages[i].width, pages[i].height);
        results.push({
          page: pageNo,
          text: text,
          layout: layout,
          cues: detectTextCues(text),
          fields: extractFields(text),
          textQuality: layout.quality,
          passes: ["ara", "fra+eng"]
        });
        pages[i].width = pages[i].height = 1;
        if (i < pages.length - 1) {
          activeLanguage = "ara";
          await worker.reinitialize("ara", 1);
        }
      }
    } finally {
      if (worker) {
        try { await worker.terminate(); } catch (_) {}
      }
      pages.forEach(function (canvas) {
        if (canvas) { canvas.width = 1; canvas.height = 1; }
      });
    }
    return { pages: results, pageLimit: 2, source: "local-dual-ocr-reused-worker" };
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
    note.textContent = "تحسين تباين الصورة وقراءة التخطيط محلياً، مع فرز تقريبي للعربية من اليمين إلى اليسار وإبراز الكلمات الضعيفة. لا تتحقق الأداة من أصالة الوثائق أو الأختام أو التوقيعات.";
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
          render(pagePanel, page.layout, page.cues, page.text, page.fields);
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
    extractFields: extractFields,
    mergeLanguageWords: mergeLanguageWords,
    buildReadableText: buildReadableText,
    analyzeFile: analyzeFile
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();