/* AURA AI — internal, local-first assistant. Read-only: never writes office records. */
(function(){
  "use strict";
  if (window.__AURA_AI_OFFICE__) return;
  window.__AURA_AI_OFFICE__ = true;

  const pageNames = {
    home:"لوحة التحكم", files:"إدارة الملفات", invoices:"الفواتير والمالية",
    customers:"الزبائن", services:"الخدمات", scanner:"السكانار والوثائق",
    archive:"الأرشيف", reports:"التقارير", activity:"سجل النشاطات",
    settings:"الإعدادات", registrations:"التسجيلات", appointments:"المواعيد",
    checklists:"قوائم الوثائق"
  };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function currentPage(){
    const p = document.querySelector(".page.active");
    if (!p) return {id:"unknown",name:"الصفحة الحالية"};
    const id = p.id || "unknown";
    const h = p.querySelector(".section-title");
    return {id,name:pageNames[id] || (h ? h.textContent.trim().slice(0,70) : "الصفحة الحالية")};
  }
  function mount(){
    const main = document.querySelector("main");
    if (!main || $("auraAiHub")) return;
    const host = document.createElement("section");
    host.id = "auraAiHub";
    host.className = "aura-ai-hub";
    host.innerHTML = `
      <div class="aura-ai-head">
        <div><div class="aura-ai-kicker">AURA AI · مساعد المكتب الداخلي</div>
        <h2>كيف نعاونك في الخدمة اليوم؟</h2>
        <p>مساعد محلي يفهم الصفحة المفتوحة ويقترح الخطوات. ما يبدّل حتى سجل وما يسجّل حتى عملية.</p></div>
        <span class="aura-ai-mark" aria-hidden="true">✦</span>
      </div>
      <div class="aura-ai-context" id="auraAiContext">السياق الحالي: لوحة التحكم</div>
      <div class="aura-ai-actions">
        <button type="button" data-aura-action="steps">📋 خطوات الخدمة</button>
        <button type="button" data-aura-action="letter">✍️ طلب خطي</button>
        <button type="button" data-aura-action="review">🔎 تحليل وثيقة</button>
        <button type="button" data-aura-action="help">💡 اقتراحات</button>
      </div>
      <details class="aura-writer" open>
        <summary>✍️ AURA Writer · محرّر الوثائق الإدارية</summary>
        <p class="aura-writer-note">املأ المعلومات المتوفرة فقط. الخانات الناقصة تبقى واضحة بين [ ] ولا يتم اختراع أي معلومة.</p>
        <label class="aura-ai-label" for="auraWriterType">نوع النموذج</label>
        <select id="auraWriterType" class="aura-writer-input">
          <option value="general">طلب إداري عام</option>
          <option value="job">طلب المشاركة في توظيف</option>
          <option value="registration">طلب تسجيل</option>
          <option value="certificate">طلب استخراج شهادة أو وثيقة</option>
          <option value="appeal">طلب طعن أو مراجعة</option>
        </select>
        <div class="aura-writer-grid">
          <label>الاسم واللقب<input id="auraWriterName" class="aura-writer-input" autocomplete="off" placeholder="الاسم الكامل"></label>
          <label>العنوان<input id="auraWriterAddress" class="aura-writer-input" autocomplete="off" placeholder="العنوان (اختياري)"></label>
          <label>إلى السيد/السيدة<input id="auraWriterRecipient" class="aura-writer-input" placeholder="صفة المسؤول أو الجهة"></label>
          <label>المدينة والتاريخ<input id="auraWriterPlaceDate" class="aura-writer-input" placeholder="مثال: تيسمسيلت، 30/12/2026"></label>
          <label class="aura-writer-wide">موضوع الطلب<input id="auraWriterSubject" class="aura-writer-input" placeholder="موضوع الطلب بدقة"></label>
          <label class="aura-writer-wide">تفاصيل الطلب<textarea id="auraWriterRequest" class="aura-writer-input" rows="3" placeholder="اكتب واش حاب تطلب، بالمعلومات الصحيحة فقط"></textarea></label>
          <label class="aura-writer-wide">الوثائق المرفقة (اختياري)<input id="auraWriterAttachments" class="aura-writer-input" placeholder="مثال: نسخة بطاقة التعريف، شهادة ..."></label>
        </div>
        <button type="button" class="aura-ai-run aura-writer-generate" id="auraWriterGenerate">إنشاء الوثيقة</button>
        <div id="auraWriterStatus" class="aura-writer-note" role="status" aria-live="polite">النموذج قابل للتعديل والمراجعة قبل الطباعة أو التسليم.</div>
      </details>
      <label class="aura-ai-label" for="auraAiPrompt">اكتب واش تحتاج</label>
      <textarea id="auraAiPrompt" rows="3" placeholder="مثال: حضّرلي طلب خطي للمشاركة في مسابقة توظيف، أو فسّرلي الخطوات في الصفحة المفتوحة..."></textarea>
      <div class="aura-ai-tools">
        <select id="auraAiLanguage" aria-label="لغة المخرجات"><option value="ar">العربية</option><option value="fr">Français</option><option value="dz">الدارجة الجزائرية</option></select>
        <button type="button" class="aura-ai-run" id="auraAiRun">حلّل الطلب</button>
      </div>
      <label class="aura-ai-label" for="auraAiFile">اختيار وثيقة من الهاتف (صورة أو PDF)</label>
      <input id="auraAiFile" class="aura-ai-file" type="file" accept="image/*,application/pdf,.pdf" />
      <div class="aura-ai-file-actions">
        <button type="button" class="aura-ai-run" id="auraAiAnalyzeFile">قراءة وتحليل الملف محلياً</button>
        <button type="button" id="auraAiConvertWord">تحويل PDF إلى Word</button>
        <button type="button" id="auraAiClearFile">مسح الملف والنتيجة</button>
      </div>
      <div id="auraAiFileStatus" class="aura-ai-file-status" role="status" aria-live="polite">الملف يبقى على جهازك؛ لا يتم رفعه أو حفظه في ملف الزبون.</div>
      <section id="auraAiExtractedFields" class="aura-doc-fields" hidden aria-live="polite">
        <h3>البيانات المستخرجة للمراجعة</h3>
        <p class="aura-ai-text-note">الحقول اقتراحات من OCR وقد تحتوي أخطاء. راجعها مقابل الوثيقة الأصلية قبل استعمالها.</p>
        <div id="auraAiExtractedList" class="aura-doc-fields-list"></div>
        <button type="button" id="auraAiUseWriter" class="aura-ai-run">نقل الاسم والتاريخ إلى AURA Writer</button>
      </section>
      <label class="aura-ai-label" for="auraAiDocument">أو ألصق نص الوثيقة يدوياً</label>
      <textarea id="auraAiDocument" rows="3" placeholder="ألصق هنا النص المستخرج أو النص الذي تريد تصحيحه. تجنب كلمات المرور ورموز SMS والبيانات البنكية."></textarea>
      <div class="aura-ai-text-actions" aria-label="أدوات تصحيح النص">
        <button type="button" id="auraAiCorrectText">تصحيح لغوي</button>
        <button type="button" id="auraAiFormatText">تنسيق إداري</button>
      </div>
      <div class="aura-ai-text-actions" aria-label="أداة الترجمة">
        <select id="auraAiTranslateDirection" aria-label="اتجاه الترجمة">
          <option value="ar-fr">العربية إلى الفرنسية</option>
          <option value="fr-ar">الفرنسية إلى العربية</option>
        </select>
        <button type="button" id="auraAiTranslateText">ترجمة المصطلحات</button>
      </div>
      <p class="aura-ai-text-note">التصحيح محلي ومحافظ. الترجمة تعتمد قاموساً إدارياً للعبارات المعروفة فقط، وليست ترجمة كاملة للنصوص الحرة؛ راجع النتيجة قبل استعمالها.</p>
      <div class="aura-ai-result" id="auraAiResult" aria-live="polite">الاقتراحات والنتائج تظهر هنا. راجع دائماً المعلومات الرسمية قبل اعتماد أي إجراء إداري.</div>
      <div class="aura-ai-foot"><span>نسخة أولية محلية · بدون إرسال بيانات للخارج</span><button type="button" id="auraAiCopy">نسخ النتيجة</button></div>`;
    main.insertBefore(host, main.firstElementChild);
    if (!window.__AURA_SERVICES_EXPERT_LOADER__) {
      window.__AURA_SERVICES_EXPERT_LOADER__ = true;
      const expertScript = document.createElement("script");
      expertScript.src = "./aura-services-expert.js";
      expertScript.async = true;
      expertScript.onerror = () => { window.__AURA_SERVICES_EXPERT_LOAD_ERROR__ = true; };
      document.head.appendChild(expertScript);
    }
    if (!window.__AURA_FILE_CHECKER_LOADER__) {
      window.__AURA_FILE_CHECKER_LOADER__ = true;
      const checkerScript = document.createElement("script");
      checkerScript.src = "./aura-file-checker.js";
      checkerScript.async = true;
      checkerScript.onerror = () => { window.__AURA_FILE_CHECKER_LOAD_ERROR__ = true; };
      document.head.appendChild(checkerScript);
    }
    if (!window.__AURA_VISION_AI_LOADER__) {
      window.__AURA_VISION_AI_LOADER__ = true;
      const visionScript = document.createElement("script");
      visionScript.src = "./aura-vision-ai.js";
      visionScript.async = true;
      visionScript.onerror = () => { window.__AURA_VISION_AI_LOAD_ERROR__ = true; };
      document.head.appendChild(visionScript);
    }

    host.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-aura-action]");
      if (!b) return;
      const action = b.getAttribute("data-aura-action");
      const prompts = {
        steps:"اشرح لي خطوات العمل المناسبة للخدمة المفتوحة، مع نقاط التحقق قبل إكمالها.",
        letter:"أنشئ نموذج طلب خطي رسمي قابل للتعديل، باستعمال خانات فارغة دون اختراع معلومات.",
        review:"حلّل نص الوثيقة الملصق: استخرج الموضوع، التواريخ، الوثائق المذكورة، والنقاط التي تحتاج تحققاً.",
        help:"اقترح تحسينات عملية لهذه المهمة داخل المكتب دون تعديل بيانات الزبائن أو العمليات."
      };
      $("auraAiPrompt").value = prompts[action] || "";
      run();
    });
    $("auraAiRun").addEventListener("click", run);
    $("auraWriterGenerate").addEventListener("click", generateAdministrativeLetter);
    $("auraAiFile").addEventListener("change",ev=>{
      selectedDocument=ev.target.files&&ev.target.files[0]||null;
      $("auraAiFileStatus").textContent=selectedDocument
        ? "تم اختيار: "+selectedDocument.name+" · "+Math.max(1,Math.round(selectedDocument.size/1024))+" KB. لم يتم رفعه."
        : "لم يتم اختيار ملف.";
    });
    $("auraAiAnalyzeFile").addEventListener("click",analyzeSelectedFile);
    $("auraAiConvertWord").addEventListener("click",convertPdfToWord);
    $("auraAiUseWriter").addEventListener("click",applyExtractedFieldsToWriter);
    $("auraAiClearFile").addEventListener("click",()=>{
      selectedDocument=null; $("auraAiFile").value=""; $("auraAiDocument").value="";
      const extractedPanel=$("auraAiExtractedFields");if(extractedPanel)extractedPanel.hidden=true;
      window.__AURA_EXTRACTED_FIELDS__=[];
      $("auraAiFileStatus").textContent="تم مسح الاختيار والنص المؤقت من الصفحة.";
      $("auraAiResult").textContent="اختَر ملفاً جديداً أو ألصق نصاً للمراجعة.";
    });
    $("auraAiCopy").addEventListener("click", async () => {
      const value = $("auraAiResult").innerText || "";
      try { await navigator.clipboard.writeText(value); toast("تم نسخ النتيجة"); }
      catch (_) { $("auraAiResult").focus(); toast("حدّد النتيجة وانسخها يدوياً"); }
    });
    $("auraAiCorrectText").addEventListener("click",()=>processDocumentText("correct"));
    $("auraAiFormatText").addEventListener("click",()=>processDocumentText("format"));
    $("auraAiTranslateText").addEventListener("click",()=>processDocumentText("translate"));
    document.addEventListener("click", updateContext, true);
    updateContext();
  }
  function toast(msg){
    if (typeof window.notify === "function") window.notify(msg);
    else {
      const el = document.createElement("div"); el.className="aura-ai-toast"; el.textContent=msg;
      document.body.appendChild(el); setTimeout(()=>el.remove(),2200);
    }
  }
  function updateContext(){
    const p=currentPage(), el=$("auraAiContext");
    if (el) el.textContent="السياق الحالي: "+p.name+" · قراءة فقط";
  }
  let selectedDocument = null;
  let pdfJsPromise = null;
  let tesseractPromise = null;
  function loadScriptOnce(src, globalName, current){
    if(window[globalName]) return Promise.resolve(window[globalName]);
    if(current) return current;
    return new Promise(resolve=>{
      const script=document.createElement("script");
      script.src=src; script.async=true;
      script.onload=()=>resolve(window[globalName]||null);
      script.onerror=()=>resolve(null);
      document.head.appendChild(script);
    });
  }
  function loadPdfJs(){
    if(window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if(!pdfJsPromise) pdfJsPromise=loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js","pdfjsLib",null).then(lib=>{
      if(lib) lib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      return lib;
    });
    return pdfJsPromise;
  }
  function loadTesseract(){
    if(window.Tesseract) return Promise.resolve(window.Tesseract);
    if(!tesseractPromise) tesseractPromise=loadScriptOnce("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js","Tesseract",null);
    return tesseractPromise;
  }
  let jsZipPromise=null;
  function loadJsZip(){
    if(window.JSZip) return Promise.resolve(window.JSZip);
    if(!jsZipPromise) jsZipPromise=loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","JSZip",null);
    return jsZipPromise;
  }
  function escapeWordXml(value){
    return String(value==null?"":value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
  }
  function buildWordDocumentXml(text){
    const paragraphs=String(text||"").replace(/\r/g,"").split(/\n+/).map(x=>x.trim()).filter(Boolean);
    const body=paragraphs.map(line=>{
      const rtl=/[\u0600-\u06FF]/.test(line);
      const pPr=rtl?"<w:pPr><w:bidi/></w:pPr>":"<w:pPr><w:jc w:val=\"left\"/></w:pPr>";
      const rPr=rtl?"<w:rPr><w:rtl/><w:lang w:val=\"ar-DZ\"/></w:rPr>":"<w:rPr><w:lang w:val=\"fr-FR\"/></w:rPr>";
      return "<w:p>"+pPr+"<w:r>"+rPr+"<w:t xml:space=\"preserve\">"+escapeWordXml(line)+"</w:t></w:r></w:p>";
    }).join("");
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>';
  }
  async function convertPdfToWord(){
    const status=$("auraAiFileStatus"), out=$("auraAiResult");
    if(!selectedDocument){status.textContent="اختَر ملف PDF أولاً.";return;}
    const file=selectedDocument, isPdf=file.type==="application/pdf"||/\.pdf$/i.test(file.name);
    if(!isPdf){status.textContent="تحويل Word متاح لملفات PDF فقط في هذه المرحلة.";return;}
    if(file.size>10*1024*1024){status.textContent="حجم الملف أكبر من 10 MB. اختَر ملفاً أصغر.";return;}
    status.textContent="جارٍ استخراج النص وإنشاء ملف Word محلياً...";
    out.textContent="التحويل قيد التنفيذ. لا تغلق الصفحة.";
    try{
      const pdfjs=await loadPdfJs();
      if(!pdfjs)throw new Error("تعذر تحميل قارئ PDF. تحقق من الاتصال ثم أعد المحاولة.");
      const bytes=new Uint8Array(await file.arrayBuffer());
      const pdf=await pdfjs.getDocument({data:bytes}).promise;
      if(pdf.numPages>30)throw new Error("الملف يتجاوز حد 30 صفحة في التحويل الحالي.");
      const pages=[];
      for(let n=1;n<=pdf.numPages;n++){
        const page=await pdf.getPage(n),content=await page.getTextContent();
        const line=(content.items||[]).map(item=>(item.str||"")+(item.hasEOL?"\n":" ")).join("").replace(/[ \t]+\n/g,"\n").trim();
        if(line)pages.push("الصفحة "+n+"\n"+line);
      }
      const extracted=pages.join("\n\n");
      if(!extracted.trim())throw new Error("لم يُعثر على نص قابل للاستخراج. يبدو أن الملف ممسوح ضوئياً؛ تحويل OCR إلى Word غير متاح في هذه المرحلة.");
      const JSZip=await loadJsZip();
      if(!JSZip)throw new Error("تعذر تحميل أداة إنشاء Word. تحقق من الاتصال ثم أعد المحاولة.");
      const zip=new JSZip();
      zip.file("[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
      zip.folder("_rels").file(".rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
      zip.folder("word").file("document.xml",buildWordDocumentXml(extracted));
      const blob=await zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
      const url=URL.createObjectURL(blob),anchor=document.createElement("a");
      anchor.href=url;anchor.download=(file.name.replace(/\.pdf$/i,"")||"document")+".docx";
      document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
      status.textContent="تم إنشاء ملف Word وتنزيله. راجع النص مقابل PDF الأصلي.";
      out.textContent="اكتمل تحويل PDF إلى Word. التحويل يحافظ على النص والفقرات الأساسية فقط؛ لا يضمن الحفاظ على الجداول أو الصور أو التنسيق الأصلي. الملفات الممسوحة ضوئياً تحتاج OCR منفصلاً.";
    }catch(error){
      status.textContent="تعذر التحويل: "+(error&&error.message||"خطأ غير معروف");
      out.textContent="لم يكتمل التحويل. "+(error&&error.message||"خطأ غير معروف");
    }
  }
  window.AURA_AI_CONVERTER={escapeWordXml,buildWordDocumentXml};
  function normalizeDocumentText(value){
    return String(value||"").toLowerCase()
      .normalize("NFD").replace(/[\\u0300-\\u036f]/g,"")
      .replace(/[أإآٱ]/g,"ا").replace(/[ىي]/g,"ي")
      .replace(/ة/g,"ه").replace(/[ـًٌٍَُِّْٰ]/g,"")
      .replace(/[^\\p{L}\\p{N}]+/gu," ").replace(/\\s+/g," ").trim();
  }
  function classifyDocument(text){
    const normalized=normalizeDocumentText(text);
    const compact=normalized.replace(/\\s/g,"");
    const rules=[
      {name:"شهادة طبية لطب الأمراض الصدرية (Phtisiologie)",strong:["certificat medical de phtisiologie","certificat medical phtisiologie","certificat de phtisiologie","phtisiologie"],support:["tuberculose","medecin","affection","examine","etablissement public de sante de proximite"]},
      {name:"شهادة طبية",strong:["certificat medical","attestation medicale","شهادة طبية"],support:["medecin","examine","maladie","infirmité","emploi","etablissement public de sante"]},
      {name:"شهادة مدرسية",strong:["شهادة مدرسية","شهادة تمدرس","شهادة مدرسية للتلميذ","certificat de scolarite","attestation de scolarite","certificat de frequentation scolaire","attestation de frequentation scolaire"],support:["annee scolaire","annee academique","eleve","etablissement scolaire","inscription scolaire","scolarite","classe","niveau scolaire"]},
      {name:"كشف النقاط",strong:["كشف النقاط","كشف نقاط","releve de notes","bulletin de notes","releve scolaire"],support:["moyenne generale","moyenne","trimestre","semestre","note","matiere"]},
      {name:"شهادة ميلاد",strong:["شهادة ميلاد","مستخرج من شهادة الميلاد","acte de naissance","extrait de naissance"],support:["date de naissance","lieu de naissance","ne le","nee le"]},
      {name:"بطاقة التعريف",strong:["بطاقة التعريف","بطاقة التعريف الوطنية","carte nationale d identite","carte d identite","identity card"],support:["republique algerienne","numero d identite"]},
      {name:"جواز سفر",strong:["جواز سفر","passeport","passport"],support:["passport number","numero du passeport"]},
      {name:"شهادة إقامة",strong:["شهادة إقامة","شهادة السكن","certificat de residence","attestation de residence","residence certificate"],support:["demeurant a","adresse","commune"]},
      {name:"شهادة عمل",strong:["شهادة عمل","certificat de travail","attestation de travail"],support:["employeur","fonction","date de recrutement"]}
    ];
    let best=null;
    for(const rule of rules){
      let score=0, evidence=[], strongHit=false;
      for(const key of rule.strong){
        const k=normalizeDocumentText(key);
        if(normalized.includes(k)||compact.includes(k.replace(/\\s/g,""))){score+=6;strongHit=true;evidence.push(key);}
      }
      for(const key of rule.support){
        const k=normalizeDocumentText(key);
        if(k&&normalized.includes(k)){score+=2;evidence.push(key);}
      }
      if(score&&(!best||score>best.score))best={name:rule.name,score,evidence,strongHit};
    }
    if(!best||best.score<4)return {name:"نوع غير محدد — يلزم التحقق يدوياً",confidence:0,evidence:[],reason:"النص لا يحتوي على عنوان وثيقة واضح أو مجموعة مؤشرات متوافقة."};
    const confidence=best.strongHit?Math.min(92,76+Math.max(0,best.score-6)*2):Math.min(68,48+best.score*3);
    return {name:best.name,confidence,evidence:best.evidence.slice(0,5),reason:best.strongHit?"تم العثور على عبارة عنوان مباشرة أو مرادف واضح.":"تم ترشيح النوع من عدة مؤشرات داخل النص؛ يلزم تأكيد العنوان يدوياً."};
  }
  function hasUsablePdfText(value){
    const s=String(value||"").trim();
    if(s.length<24)return false;
    const letters=(s.match(/[\p{L}\p{N}]/gu)||[]).length;
    return letters>=18;
  }

  function firstCapture(text, patterns){
    for(const pattern of patterns){
      const match=String(text||"").match(pattern);
      if(match&&match[1]) return match[1].replace(/[|;،]+$/,"").trim().slice(0,100);
    }
    return "";
  }
  function extractDocumentFields(text){
    const source=String(text||"").replace(/\r/g,"");
    const lines=source.split("\n").map(x=>x.trim()).filter(Boolean);
    const joined=lines.join("\n");
    const fields=[];
    const add=(key,label,value,confidence,evidence)=>{
      if(value)fields.push({key,label,value,confidence,evidence});
    };
    const name=firstCapture(joined,[
      /(?:الاسم\s*واللقب|اللقب\s*والاسم|nom\s+et\s+pr[ée]nom|nom\s+complet|pr[ée]nom\s+et\s+nom)\s*[:：-]\s*([^\n]+)/i
    ]);
    add("name","الاسم واللقب",name,82,"حقل يحمل تسمية الاسم واللقب");
    const issueDate=firstCapture(joined,[
      /(?:تاريخ\s*(?:الإصدار|الاصدار|التحرير|التسليم)|حرر\s*في|d[ée]livr[ée]\s+le|date\s+de\s+(?:d[ée]livrance|d[ée]livrance)|fait\s+le)\s*[:：-]?\s*(\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4})/i
    ]);
    add("issueDate","تاريخ الإصدار أو التحرير",issueDate,78,"تاريخ بجانب تسمية الإصدار أو التحرير");
    const institution=firstCapture(joined,[
      /(?:المؤسسة|اسم\s*المؤسسة|المدرسة|الجامعة|établissement(?:\s+scolaire)?|universit[ée]|organisme)\s*[:：-]\s*([^\n]+)/i
    ]);
    add("institution","المؤسسة أو الجهة",institution,72,"اسم بجانب تسمية المؤسسة أو الجهة");
    const schoolYear=(joined.match(/\b(?:19|20)\d{2}\s*[\/-]\s*(?:19|20)\d{2}\b/)||[])[0]||"";
    add("schoolYear","السنة الدراسية المحتملة",schoolYear,75,"نمط سنة/سنة");
    const docType=classifyDocument(source);
    add("documentType","نوع الوثيقة المحتمل",docType.name,docType.confidence||0,docType.evidence.join("، ")||"لم توجد مؤشرات كافية");
    return fields;
  }
  function renderExtractedFields(fields){
    const panel=$("auraAiExtractedFields"), list=$("auraAiExtractedList");
    if(!panel||!list)return;
    list.textContent="";
    if(!fields.length){
      const p=document.createElement("p");p.textContent="لم يتم التعرف على حقول منظمة بثقة كافية. راجع النص المستخرج يدوياً.";list.appendChild(p);
    }else fields.forEach(field=>{
      const row=document.createElement("div");row.className="aura-doc-field";
      const label=document.createElement("strong");label.textContent=field.label;
      const value=document.createElement("span");value.textContent=field.value;
      const confidence=document.createElement("small");confidence.textContent="ثقة تقريبية: "+(field.confidence||"غير كافية")+"%";
      const evidence=document.createElement("small");evidence.textContent="المؤشر: "+field.evidence;
      row.append(label,value,confidence,evidence);list.appendChild(row);
    });
    panel.hidden=false;
    window.__AURA_EXTRACTED_FIELDS__=fields;
  }
  function applyExtractedFieldsToWriter(){
    const fields=window.__AURA_EXTRACTED_FIELDS__||[];
    const name=fields.find(x=>x.key==="name"&&x.confidence>=70);
    const date=fields.find(x=>x.key==="issueDate"&&x.confidence>=70);
    const nameInput=$("auraWriterName"), requestInput=$("auraWriterRequest");
    if(nameInput&&name&&!nameInput.value.trim())nameInput.value=name.value;
    if(requestInput&&date&&!requestInput.value.trim())requestInput.value="تاريخ الوثيقة: "+date.value;
    const writer=$("auraWriterGenerate");
    if(writer)writer.scrollIntoView({behavior:"smooth",block:"center"});
    toast("تم نقل الاسم والتاريخ المتاحين إلى الخانات الفارغة فقط. راجعها قبل الاستعمال.");
  }
  let auraVisionPromise = null;
  async function loadAuraVisionAI(){
    if(window.AURA_VISION_AI && typeof window.AURA_VISION_AI.analyzeFile === "function") return window.AURA_VISION_AI;
    if(!auraVisionPromise) auraVisionPromise=loadScriptOnce("./aura-vision-ai.js","AURA_VISION_AI",null);
    const vision=await auraVisionPromise;
    if(!vision || typeof vision.analyzeFile !== "function") throw new Error("تعذر تشغيل AURA Vision. حدّث الصفحة وتأكد من تحميل ملفات المشروع.");
    return vision;
  }
  async function analyzeSelectedFile(){
    const status=$("auraAiFileStatus"), out=$("auraAiResult"), doc=$("auraAiDocument");
    if(!selectedDocument){if(status)status.textContent="اختَر صورة أو ملف PDF أولاً.";return;}
    if(selectedDocument.size>10*1024*1024){status.textContent="حجم الملف أكبر من 10 MB. اختَر ملفاً أصغر.";return;}
    const file=selectedDocument, isPdf=file.type==="application/pdf"||/\\.pdf$/i.test(file.name);
    status.textContent="جارٍ تجهيز محرك القراءة المحلي...";
    out.textContent="جارٍ تحليل الملف... لا تغلق الصفحة.";
    try{
      let extracted="", pageLimitNote="", visionQuality=[];
      if(isPdf){
        const pdfjs=await loadPdfJs();
        if(!pdfjs) throw new Error("تعذر تحميل قارئ PDF. تحقق من الاتصال ثم أعد المحاولة.");
        const bytes=new Uint8Array(await file.arrayBuffer());
        const pdf=await pdfjs.getDocument({data:bytes}).promise;
        const pageCount=Math.min(pdf.numPages,2), nativePages=[];
        let needsVisionOcr=false;
        for(let n=1;n<=pageCount;n++){
          const page=await pdf.getPage(n), content=await page.getTextContent();
          const pageText=(content.items||[]).map(x=>x.str||"").join(" ").replace(/\\s+/g," ").trim();
          nativePages.push(pageText);
          if(!hasUsablePdfText(pageText)) needsVisionOcr=true;
        }
        let visionPages=[];
        if(needsVisionOcr){
          const vision=await loadAuraVisionAI();
          const result=await vision.analyzeFile(file,message=>{if(status)status.textContent=message;});
          visionPages=result.pages||[];
        }
        for(let i=0;i<pageCount;i++){
          let pageText=nativePages[i];
          if(!hasUsablePdfText(pageText)){
            const visionPage=visionPages.find(x=>x.page===i+1)||visionPages[i];
            const visionText=String(visionPage&&visionPage.text||"").trim();
            if(visionText.length>pageText.length) pageText=visionText;
            if(visionPage) visionQuality.push("الصفحة "+(i+1)+": جودة OCR "+(visionPage.textQuality||"غير محددة"));
          }
          extracted+="\\n[الصفحة "+(i+1)+"]\\n"+pageText;
        }
        if(pdf.numPages>2) pageLimitNote=" تمت قراءة أول صفحتين فقط من أصل "+pdf.numPages+" صفحات.";
      }else if(file.type.startsWith("image/")){
        const vision=await loadAuraVisionAI();
        const result=await vision.analyzeFile(file,message=>{if(status)status.textContent=message;});
        const page=(result.pages||[])[0];
        extracted=String(page&&page.text||"").trim();
        if(page) visionQuality.push("جودة OCR: "+(page.textQuality||"غير محددة")+
          " · كلمات موثوقة: "+(page.layout&&page.layout.reliableWordCount!=null?page.layout.reliableWordCount:"غير متاح"));
      }else throw new Error("الصيغة غير مدعومة. اختَر صورة أو PDF.");
      if(!extracted.trim()) throw new Error("لم يستخرج OCR أي نص. جرّب صورة أوضح، مستقيمة، وبإضاءة جيدة؛ أو ألصق النص يدوياً.");
      doc.value=extracted;
      renderExtractedFields(extractDocumentFields(extracted));
      const dates=extracted.match(/\\b(?:\\d{1,2}[\\/.-]){2}\\d{2,4}\\b/g)||[];
      const classification=classifyDocument(extracted);
      const schoolYear=(extracted.match(/\\b(?:19|20)\\d{2}\\s*[\\/-]\\s*(?:19|20)\\d{2}\\b/)||[])[0]||"لم يُستخرج";
      const signals=classification.evidence.length?classification.evidence.join("، "):"لم تظهر مؤشرات كافية";
      const readWarning=visionQuality.length?"\\n"+visionQuality.join("\\n"):"";
      out.textContent="نتيجة القراءة الأولية\\n\\nنوع الوثيقة المحتمل: "+classification.name+
        (classification.confidence?"\\nقوة المؤشرات التقريبية: "+classification.confidence+"%":"\\nالتصنيف غير محسوم")+
        "\\nسبب الترشيح: "+(classification.reason||"لا توجد مؤشرات تصنيف كافية")+
        "\\nمؤشرات التصنيف: "+signals+
        (classification.name==="شهادة مدرسية"?"\\nالسنة الدراسية المحتملة: "+schoolYear:"")+
        "\\nالتواريخ التي ظهرت: "+(dates.length?dates.slice(0,8).join("، "):"لم يُتعرف على تاريخ واضح")+
        readWarning+
        "\\n\\nالنص المستخرج متاح في خانة «نص الوثيقة» للمراجعة والتصحيح.\\nدرجة القوة مؤشر آلي تقريبي وليست احتمالاً إحصائياً. هذه النتيجة غير رسمية ولا تثبت صحة الوثيقة.";
      status.textContent="اكتمل التحليل محلياً. لم يتم رفع الملف أو حفظه في سجلات المكتب."+pageLimitNote;
    }catch(err){
      status.textContent=err.message||"تعذر تحليل الملف.";
      out.textContent="لم يكتمل التحليل. يمكنك المحاولة مجدداً أو لصق النص يدوياً.";
    }
  }
  const arabicWordFixes = {
    "الجمهوريه":"الجمهورية","الجزائريه":"الجزائرية","الديموقراطيه":"الديمقراطية",
    "الديمقراطيه":"الديمقراطية","الشعبيه":"الشعبية","وزاره":"وزارة",
    "التربيه":"التربية","الوطنيه":"الوطنية","شهاده":"شهادة",
    "مدرسيه":"مدرسية","السنه":"السنة","الدراسيه":"الدراسية",
    "الاداريه":"الإدارية","الاداري":"الإداري","الاجراءات":"الإجراءات",
    "مسوول":"مسؤول","مسوولة":"مسؤولة","الموول":"المؤول",
    "المطلوبه":"المطلوبة","الاستماره":"الاستمارة","المشاركه":"المشاركة",
    "المسابقه":"المسابقة","الوظيفه":"الوظيفة","المديريه":"المديرية",
    "الولايه":"الولاية","البلديه":"البلدية","الاقامه":"الإقامة",
    "الاداره":"الإدارة","الادارة":"الإدارة","الاجتماعيه":"الاجتماعية",
    "المهنيه":"المهنية","الجامعيه":"الجامعية","الوثيقه":"الوثيقة",
    "الوثائق":"الوثائق","المرفقات":"المرفقات","المعلومات":"المعلومات"
  };
  const frenchWordFixes = {
    "republique":"république","algerienne":"algérienne","democratique":"démocratique",
    "ministere":"ministère","education":"éducation","scolarite":"scolarité",
    "annee":"année","eleve":"élève","etudes":"études","ecole":"école",
    "etablissement":"établissement","depot":"dépôt","piece":"pièce",
    "identite":"identité","naissance":"naissance",
    "naisssance":"naissance","etudiant":"étudiant","etudiante":"étudiante",
    "administration":"administration","inscription":"inscription",
    "candidature":"candidature","documents":"documents","demande":"demande",
    "attestation":"attestation","certificat":"certificat","scolaire":"scolaire",
    "professionnelle":"professionnelle","professionnel":"professionnel",
    "dossier":"dossier","requis":"requis","requise":"requise"
  };
  const arabicAdminGlossary = {
    "الجمهورية الجزائرية الديمقراطية الشعبية":"République algérienne démocratique et populaire",
    "وزارة التربية الوطنية":"Ministère de l'Éducation nationale",
    "طلب خطي":"Demande manuscrite","طلب إداري":"Demande administrative",
    "شهادة مدرسية":"Certificat de scolarité","شهادة عمل":"Certificat de travail",
    "شهادة ميلاد":"Acte de naissance","كشف النقاط":"Relevé de notes",
    "ملف الترشح":"Dossier de candidature","الوثائق المطلوبة":"Pièces requises",
    "تاريخ الميلاد":"Date de naissance","الاسم واللقب":"Nom et prénom",
    "حرر بـ":"Fait à","الإمضاء":"Signature","مديرية التربية":"Direction de l'éducation",
    "بلدية":"Commune","ولاية":"Wilaya"
  };
  const frenchAdminGlossary = {
    "république algérienne démocratique et populaire":"الجمهورية الجزائرية الديمقراطية الشعبية",
    "ministère de l'éducation nationale":"وزارة التربية الوطنية",
    "demande manuscrite":"طلب خطي","demande administrative":"طلب إداري",
    "certificat de scolarité":"شهادة مدرسية","certificat de travail":"شهادة عمل",
    "acte de naissance":"شهادة ميلاد","relevé de notes":"كشف النقاط",
    "dossier de candidature":"ملف الترشح","pièces requises":"الوثائق المطلوبة",
    "date de naissance":"تاريخ الميلاد","nom et prénom":"الاسم واللقب",
    "fait à":"حرر بـ","signature":"الإمضاء","direction de l'éducation":"مديرية التربية",
    "commune":"بلدية","wilaya":"ولاية"
  };
  function replacePhraseIgnoreCase(text, phrase, replacement) {
    const lower=String(text).toLocaleLowerCase(), needle=phrase.toLocaleLowerCase();
    let cursor=0, index=0, output="";
    while((index=lower.indexOf(needle,cursor))!==-1) {
      output+=String(text).slice(cursor,index)+replacement;
      cursor=index+phrase.length;
    }
    return output?output+String(text).slice(cursor):String(text);
  }
  function translateGlossaryLocally(value,direction) {
    const dictionary=direction==="ar-fr"?arabicAdminGlossary:frenchAdminGlossary;
    let result=String(value||"");
    for(const [phrase,replacement] of Object.entries(dictionary).sort((a,b)=>b[0].length-a[0].length))
      result=replacePhraseIgnoreCase(result,phrase,replacement);
    return result;
  }
  function preserveWordCase(source,replacement){
    if(source===source.toLocaleUpperCase("fr")) return replacement.toLocaleUpperCase("fr");
    if(/^\p{Lu}/u.test(source)) return replacement.charAt(0).toLocaleUpperCase("fr")+replacement.slice(1);
    return replacement;
  }
  function correctTextLocally(value,language){
    const source=String(value||"");
    const fixes=language==="fr"?frenchWordFixes:arabicWordFixes;
    const wordsCorrected=source.replace(/\p{L}+/gu,word=>{
      const replacement=fixes[word.toLocaleLowerCase("fr")];
      return replacement?preserveWordCase(word,replacement):word;
    });
    return wordsCorrected
      .replace(/[ \t]+/g," ")
      .replace(/\s+([،,؛;:.!?؟])/g,"$1")
      .replace(/([،,؛;:.!?؟])(?=\S)/g,"$1 ")
      .replace(/\n[ \t]+/g,"\n")
      .replace(/\n{3,}/g,"\n\n")
      .split(/\r?\n/).map(line=>line.trimEnd()).join("\n")
      .trim();
  }
  function formatAdministrativeText(value,language){
    const corrected=correctTextLocally(value,language);
    return corrected.split(/\r?\n/).map(line=>line.trim()).filter((line,index,all)=>line||(
      index>0&&index<all.length-1
    )).join("\n").replace(/\n{3,}/g,"\n\n");
  }
  function processDocumentText(mode){
    const doc=$("auraAiDocument"), lang=$("auraAiLanguage"), out=$("auraAiResult");
    const source=doc?doc.value.trim():"";
    if(!source){toast("ألصق النص أولاً أو استخرج النص من صورة/PDF.");return;}
    const language=lang&&lang.value==="fr"?"fr":"ar";
    const direction=$("auraAiTranslateDirection")&&$("auraAiTranslateDirection").value||"ar-fr";
    const result=mode==="format"
      ?formatAdministrativeText(source,language)
      :mode==="translate"
        ?translateGlossaryLocally(source,direction)
        :correctTextLocally(source,language);
    const heading=mode==="format"?"النص بعد التنسيق الإداري":mode==="translate"?"نتيجة ترجمة المصطلحات":"النص بعد التصحيح اللغوي";
    out.textContent=heading+"\\n\\n"+result+"\\n\\n"+(mode==="translate"
      ?"تنبيه: تُرجمت العبارات الموجودة في القاموس فقط؛ الأجزاء الأخرى بقيت كما هي. هذه ليست ترجمة كاملة للنصوص الحرة."
      :"ملاحظة: هذه معالجة محلية محدودة وليست تدقيقاً لغوياً توليدياً. راجع الأسماء والتواريخ والأرقام مقابل الأصل قبل الاستعمال.");
    toast(mode==="format"?"تم تنسيق النص للمراجعة":mode==="translate"?"تمت ترجمة المصطلحات المعروفة":"تم تطبيق التصحيح المحافظ");
  }
  window.AURA_AI_TEXT_TOOLS = {
    correctText:correctTextLocally,
    formatText:formatAdministrativeText,
    translateGlossary:translateGlossaryLocally
  };
  function localResponse(prompt, lang, doc){
    const p=currentPage(), q=(prompt||"").trim(), lower=q.toLowerCase();
    if (!q) return "اكتب طلبك أولاً، أو اختر إحدى المهام السريعة.";
    if (lang==="fr") {
      if (lower.includes("lettre") || lower.includes("طلب") || lower.includes("خطّي") || lower.includes("خطي")) return "Modèle à compléter —\n\nNom et prénom : [Nom complet]\nAdresse : [Adresse]\nTéléphone : [Téléphone]\n\nÀ Monsieur/Madame [Responsable]\n\nObjet : Demande de [objet]\n\nJ’ai l’honneur de solliciter votre bienveillance afin de [préciser la demande].\n\nVeuillez agréer, Madame/Monsieur, l’expression de mon profond respect.\n\nFait à [Ville], le [Date]\nSignature : [Signature]\n\nVérifiez l’intitulé exact et les pièces exigées dans l’annonce officielle.";
      return "Contexte : "+p.name+".\n\n1. Vérifier l’annonce ou la source officielle.\n2. Confirmer les conditions et les pièces exigées.\n3. Préparer le dossier sans inventer d’informations.\n4. Faire relire les données par le client.\n5. Ne valider aucune opération sans confirmation explicite.\n\nAssistant local : cette réponse est une aide de travail, pas une confirmation administrative.";
    }
    if (lang==="dz") {
      if (lower.includes("طلب خطي") || lower.includes("طلب كتابي") || lower.includes("lettre") || lower.includes("خطي")) {
        return "نموذج طلب خطي — بدّل المعلومات بين المعقوفين:\\n\\nالاسم واللقب: [الاسم الكامل]\\nالعنوان: [العنوان]\\n\\nإلى السيد/السيدة: [المسؤول]\\n\\nالموضوع: طلب [موضوع الطلب]\\n\\nيشرفني نتقدم لسيادتكم بهذا الطلب من أجل [اكتب واش راك تطلب باختصار].\\n\\nوفي انتظار ردكم، تقبلوا مني فائق الاحترام والتقدير.\\n\\nحرر بـ [المدينة] في [التاريخ]\\nالإمضاء: [الإمضاء]\\n\\nراجع الصيغة والوثائق المطلوبة في الإعلان الرسمي قبل استعمال النموذج.";
      }
      if (lower.includes("وثيقة") || lower.includes("document") || lower.includes("حلل") || lower.includes("تحليل")) {
        if (!doc.trim()) return "ألصق نص الوثيقة في الخانة المخصصة، ونراجعوهالك مراجعة أولية. ما تبعثش كلمات السر ولا رموز SMS ولا معلومات بنكية.";
        const lines=doc.split(/\\r?\\n/).map(x=>x.trim()).filter(Boolean);
        const dates=doc.match(/\\b(?:\\d{1,2}[\\/.-]){2}\\d{2,4}\\b/g)||[];
        return "مراجعة أولية للنص:\\n• الأسطر: "+lines.length+"\\n• التواريخ المحتملة: "+(dates.length?dates.join("، "):"ما بان حتى تاريخ واضح")+"\\n• بداية النص: "+(lines.slice(0,3).join(" / ").slice(0,350)||"ما كاينش نص")+"\\n\\nهذي مراجعة نصية فقط، ماشي تحقق رسمي من صحة الوثيقة.";
      }
      return "نخدم معاك في سياق «"+p.name+"».\\n\\nنقدر نعاونك في ترتيب خطوات الخدمة، صياغة طلب خطي، مراجعة نص وثيقة، واقتراح تحسينات.\\n\\nالنسخة الحالية محلية وبقواعد بسيطة، ما فيهاش بعد نموذج ذكاء اصطناعي لغوي متصل. ما تبدّل حتى سجل ولا فاتورة ولا سعر، وأي عملية تبقى بموافقتك.";
    }
    if (lower.includes("طلب خطي") || lower.includes("طلب كتابي") || lower.includes("lettre") || lower.includes("خطّي") || lower.includes("خطي")) {
      return "نموذج طلب خطي قابل للتعديل\n\nالاسم واللقب: [الاسم الكامل]\nالعنوان: [العنوان]\nرقم الهاتف: [اختياري]\n\nإلى السيد/السيدة: [صفة المسؤول]\n\nالموضوع: طلب [موضوع الطلب]\n\nلي عظيم الشرف أن أتقدم إلى سيادتكم المحترمة بهذا الطلب، والمتمثل في [شرح مختصر وواضح للطلب].\n\nوفي انتظار ردكم، تقبلوا مني فائق عبارات الاحترام والتقدير.\n\nحرر بـ: [المدينة] في: [التاريخ]\nالإمضاء: [الإمضاء]\n\nملاحظة: عوّض الخانات بمعلومات صحيحة، وتأكد من الصيغة والوثائق المطلوبة في الإعلان أو الجهة الرسمية.";
    }
    if (lower.includes("تحليل") || lower.includes("وثيقة") || lower.includes("document") || lower.includes("راجع")) {
      if (!doc.trim()) return "باش نحلل الوثيقة، ألصق نصها في خانة «نص الوثيقة». ما نقدرش نقرأ ملفاً من جهازك تلقائياً في هذه النسخة. تجنب مشاركة كلمات المرور ورموز التحقق والبيانات البنكية.";
      const lines=doc.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
      const dates=doc.match(/\b(?:\d{1,2}[\/.-]){2}\d{2,4}\b/g)||[];
      const nums=doc.match(/\b\d{6,18}\b/g)||[];
      return "مراجعة أولية للنص الملصق\n\n• عدد الأسطر غير الفارغة: "+lines.length+"\n• التواريخ المحتملة: "+(dates.length?dates.join("، "):"لم أتعرف على تاريخ واضح")+
        "\n• أرقام طويلة تحتاج تحققاً: "+(nums.length?nums.length+" رقم/أرقام (لم أعرضها حفاظاً على الخصوصية)":"لا يوجد")+
        "\n• بداية النص: "+(lines.slice(0,3).join(" / ").slice(0,420)||"لا يوجد نص")+
        "\n\nهذه مراجعة نصية بسيطة وليست OCR أو تحققاً من صحة الوثيقة. قارن المعلومات بالأصل وبالمصدر الرسمي.";
    }
    if (lower.includes("خطوات") || lower.includes("كيف") || lower.includes("إجراء") || lower.includes("تسجيل")) {
      return "خطوات عمل مقترحة — "+p.name+"\n\n1. حدّد الخدمة المطلوبة بالضبط.\n2. افتح الإعلان أو البوابة الرسمية وتحقق من أن الخدمة متاحة حالياً.\n3. حضّر قائمة الوثائق المطلوبة من المصدر الرسمي فقط.\n4. راجع البيانات مع صاحب الملف قبل الإرسال.\n5. احتفظ بنسخة منظمة من الوثائق بموافقة صاحبها.\n6. لا تضغط على تأكيد نهائي ولا تسجل دفعاً قبل موافقة صاحب المكتب والزبون.\n\nإذا كتبت اسم الخدمة بدقة، نقدر نجهز لك قائمة تحقق مخصصة.";
    }
    return "فهمت طلبك في سياق «"+p.name+"».\n\nنقدر نعاونك في: تنظيم خطوات الخدمة، صياغة طلب خطي، مراجعة نص وثيقة، أو اقتراح تحسينات.\n\nملاحظة النسخة الحالية: المساعد محلي وبسيط، يعتمد على قواعد ونص يقدمه المستخدم؛ مازال ما فيهش نموذج لغوي سحابي. ما يغيّرش السجلات أو الأسعار أو الفواتير، وأي إجراء يبقى بيدك.";
  }
  function detectIntent(prompt, documentText){
    const q=String(prompt||"").toLocaleLowerCase("ar");
    const doc=String(documentText||"").trim();
    if(/طلب\s*خطي|طلب\s*كتابي|lettre|demande\s+administrative|courrier/.test(q)) return "letter";
    if(doc || /حلل|تحليل|راجع|مراجعة|اقرأ|استخراج|وثيقة|مستند|document|ocr|releve|certificat/.test(q)) return "document";
    if(/خطوات|كيف|إجراء|اجراء|مراحل|تسجيل|inscription|procedure|étapes|etapes/.test(q)) return "steps";
    if(/اقتراح|تحسين|مساعدة|عاون|aide|suggestion|amélior|amelior/.test(q)) return "page_help";
    return "general";
  }
  const intentNames={
    letter:"صياغة وثيقة إدارية",
    document:"تحليل ومراجعة وثيقة",
    steps:"توجيه خطوات الخدمة",
    page_help:"مساعدة مرتبطة بالصفحة",
    general:"مساعدة عامة"
  };
  function buildContextSummary(){
    const p=currentPage();
    return {pageId:p.id,pageName:p.name,mode:"read-only"};
  }
  function buildAdministrativeLetter(fields, language){
    const f=fields||{}, lang=language==="fr"?"fr":"ar";
    const get=(key,placeholder)=>String(f[key]||"").trim()||placeholder;
    const missing=[];
    [["name","الاسم واللقب"],["recipient","الجهة الموجه إليها"],["subject","موضوع الطلب"],["request","تفاصيل الطلب"],["placeDate","مكان وتاريخ التحرير"]].forEach(([key,label])=>{if(!String(f[key]||"").trim())missing.push(label);});
    const name=get("name","[الاسم واللقب]");
    const address=String(f.address||"").trim();
    const recipient=get("recipient","[صفة المسؤول أو الجهة]");
    const subject=get("subject","[موضوع الطلب]");
    const request=get("request","[اكتب تفاصيل الطلب كما قدمها صاحب الملف]");
    const placeDate=get("placeDate","[المدينة] في [التاريخ]");
    const attachments=String(f.attachments||"").trim();
    const type=f.type||"general";
    if(lang==="fr"){
      const openings={
        general:"J’ai l’honneur de vous adresser la présente demande afin de solliciter [objet de la demande].",
        job:"J’ai l’honneur de présenter ma demande de participation au recrutement mentionné en objet. Les informations relatives au poste et aux conditions doivent être vérifiées dans l’annonce officielle.",
        registration:"J’ai l’honneur de solliciter mon inscription à [intitulé exact de la formation ou du dispositif], sous réserve des conditions publiées par l’organisme concerné.",
        certificate:"J’ai l’honneur de solliciter la délivrance de [intitulé exact du document demandé].",
        appeal:"Je vous prie de bien vouloir réexaminer ma situation concernant [objet du recours], sur la base des éléments et justificatifs joints."
      };
      return {text:"Nom et prénom : "+name+(address?"\nAdresse : "+address:"")+"\n\nÀ "+recipient+"\n\nObjet : "+subject+"\n\nMadame, Monsieur,\n\n"+(openings[type]||openings.general)+"\n"+request+"\n\nJe reste à votre disposition pour tout renseignement complémentaire.\n\nVeuillez agréer, Madame, Monsieur, l’expression de ma considération distinguée.\n\nFait à "+placeDate+"\nSignature : [Signature]"+(attachments?"\n\nPièces jointes : "+attachments:""),missing};
    }
    const openings={
      general:"لي عظيم الشرف أن أتقدم إلى سيادتكم المحترمة بهذا الطلب، والمتمثل في:",
      job:"لي عظيم الشرف أن أتقدم إلى سيادتكم المحترمة بطلب المشاركة في عملية التوظيف المذكورة في الموضوع، وفق الشروط المحددة في الإعلان الرسمي.",
      registration:"يشرفني أن أتقدم إلى سيادتكم بهذا الطلب قصد التسجيل في [التسمية الدقيقة للتكوين أو البرنامج]، وفق الشروط الرسمية المعلنة.",
      certificate:"يشرفني أن أتقدم إلى سيادتكم بطلب استخراج وتسليمي [التسمية الدقيقة للشهادة أو الوثيقة المطلوبة].",
      appeal:"يشرفني أن أتقدم إلى سيادتكم بهذا الطلب راجياً إعادة دراسة وضعيتي المتعلقة بـ[موضوع الطعن]، استناداً إلى المعلومات والوثائق المرفقة."
    };
    return {text:"الاسم واللقب: "+name+(address?"\nالعنوان: "+address:"")+"\n\nإلى السيد/السيدة: "+recipient+"\n\nالموضوع: "+subject+"\n\nوبعد،\n\n"+(openings[type]||openings.general)+"\n"+request+"\n\nوفي انتظار ردكم، تقبلوا مني فائق عبارات الاحترام والتقدير.\n\nحرر بـ: "+placeDate+"\nالإمضاء: [الإمضاء]"+(attachments?"\n\nالوثائق المرفقة: "+attachments:""),missing};
  }
  function generateAdministrativeLetter(){
    const value=id=>{const el=$(id);return el?el.value:"";};
    const fields={type:value("auraWriterType"),name:value("auraWriterName"),address:value("auraWriterAddress"),recipient:value("auraWriterRecipient"),placeDate:value("auraWriterPlaceDate"),subject:value("auraWriterSubject"),request:value("auraWriterRequest"),attachments:value("auraWriterAttachments")};
    const language=value("auraAiLanguage");
    const result=buildAdministrativeLetter(fields,language);
    $("auraAiResult").textContent=(language==="fr"?"PROJET DE DOCUMENT — À RELIRE":"مسودة وثيقة إدارية — للمراجعة")+
      "\n\n"+result.text+
      "\n\n"+(result.missing.length?(language==="fr"?"Champs à compléter : ":"خانات يلزم إكمالها: ")+result.missing.join("، "):(language==="fr"?"Tous les champs principaux sont renseignés.":"المعلومات الأساسية مدخلة."))+
      "\n\n"+(language==="fr"?"Vérifiez les noms, dates, intitulés et pièces exigées auprès de la source officielle avant signature ou dépôt.":"راجع الأسماء والتواريخ والتسميات والوثائق المطلوبة من المصدر الرسمي قبل الإمضاء أو الإيداع.");
    const status=$("auraWriterStatus");
    if(status)status.textContent=result.missing.length?"تم إنشاء مسودة، وبقيت خانات تحتاج إلى إكمال.":"تم إنشاء المسودة؛ راجعها قبل الاستعمال.";
  }
  window.AURA_AI_WRITER={buildAdministrativeLetter};
  window.AURA_AI_DOCUMENT={extractDocumentFields,classifyDocument,normalizeDocumentText};
  function run(){
    const prompt=$("auraAiPrompt"), doc=$("auraAiDocument"), lang=$("auraAiLanguage"), out=$("auraAiResult");
    if (!prompt || !out) return;
    const context=buildContextSummary();
    const documentText=doc ? doc.value : "";
    const intent=detectIntent(prompt.value,documentText);
    const expertAnswer=window.AURA_SERVICES_EXPERT && window.AURA_SERVICES_EXPERT.answer(prompt.value);
    const answer=expertAnswer || localResponse(prompt.value,lang.value,documentText);
    out.textContent="AURA CORE · "+(intentNames[intent]||intentNames.general)+
      "\nالسياق: "+context.pageName+" ("+context.pageId+")"+
      "\nوضع التشغيل: قراءة واقتراح فقط — لا يتم تعديل سجلات المكتب."+
      "\n\n"+answer+
      "\n\nمراجعة بشرية مطلوبة قبل اعتماد أي وثيقة أو إجراء.";
  }
  window.AURA_AI_CORE = {
    detectIntent,
    buildContextSummary,
    intentNames
  };
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
  const observer=new MutationObserver(updateContext);
  observer.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:["class"]});
  window.addEventListener("load",mount,{once:true});
})();