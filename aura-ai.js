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
      <label class="aura-ai-label" for="auraAiPrompt">اكتب واش تحتاج</label>
      <textarea id="auraAiPrompt" rows="3" placeholder="مثال: حضّرلي طلب خطي للمشاركة في مسابقة توظيف، أو فسّرلي الخطوات في الصفحة المفتوحة..."></textarea>
      <div class="aura-ai-tools">
        <select id="auraAiLanguage" aria-label="لغة المخرجات"><option value="ar">العربية</option><option value="fr">Français</option><option value="dz">الدارجة الجزائرية</option></select>
        <button type="button" class="aura-ai-run" id="auraAiRun">حلّل الطلب</button>
      </div>
      <label class="aura-ai-label" for="auraAiDocument">نص الوثيقة (اختياري — ألصقه بنفسك)</label>
      <textarea id="auraAiDocument" rows="3" placeholder="ألصق هنا نصاً غير حساس تريد تلخيصه أو مراجعته. لا تلصق كلمات المرور أو رموز SMS أو بيانات بنكية."></textarea>
      <div class="aura-ai-result" id="auraAiResult" aria-live="polite">الاقتراحات والنتائج تظهر هنا. راجع دائماً المعلومات الرسمية قبل اعتماد أي إجراء إداري.</div>
      <div class="aura-ai-foot"><span>نسخة أولية محلية · بدون إرسال بيانات للخارج</span><button type="button" id="auraAiCopy">نسخ النتيجة</button></div>`;
    main.insertBefore(host, main.firstElementChild);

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
    $("auraAiCopy").addEventListener("click", async () => {
      const value = $("auraAiResult").innerText || "";
      try { await navigator.clipboard.writeText(value); toast("تم نسخ النتيجة"); }
      catch (_) { $("auraAiResult").focus(); toast("حدّد النتيجة وانسخها يدوياً"); }
    });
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
  function run(){
    const prompt=$("auraAiPrompt"), doc=$("auraAiDocument"), lang=$("auraAiLanguage"), out=$("auraAiResult");
    if (!prompt || !out) return;
    out.textContent=localResponse(prompt.value,lang.value,doc ? doc.value : "");
  }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
  const observer=new MutationObserver(updateContext);
  observer.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:["class"]});
  window.addEventListener("load",mount,{once:true});
})();