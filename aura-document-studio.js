/* AURA Document Studio — local-first office document templates. */
(function(){
"use strict";
if(window.__AURA_DOCUMENT_STUDIO__)return;
window.__AURA_DOCUMENT_STUDIO__=true;
const TYPES={cv:{ar:"السيرة الذاتية",fr:"Curriculum vitæ"},motivation:{ar:"رسالة تحفيزية",fr:"Lettre de motivation"},school:{ar:"بحث مدرسي",fr:"Dossier scolaire"},university:{ar:"بحث جامعي",fr:"Travail universitaire"}};
const FIELDS={
cv:[["name","الاسم واللقب","Nom et prénom"],["contact","الهاتف والبريد الإلكتروني","Téléphone et e-mail"],["city","المدينة","Ville"],["profile","نبذة مهنية قصيرة","Profil professionnel"],["education","التكوين والشهادات (كل سطر شهادة)","Formation et diplômes (une ligne par diplôme)"],["experience","الخبرة والتربصات (كل سطر تجربة)","Expérience et stages (une ligne par expérience)"],["skills","المهارات (كل مهارة في سطر)","Compétences (une par ligne)"],["languages","اللغات ومستوى الإتقان","Langues et niveaux"],["other","دورات أو معلومات إضافية","Formations complémentaires"]],
motivation:[["name","الاسم واللقب","Nom et prénom"],["recipient","الجهة أو المسؤول","Organisme ou destinataire"],["position","المنصب أو التكوين المطلوب","Poste ou formation visé(e)"],["organization","اسم المؤسسة","Nom de l’établissement"],["background","التكوين أو الخبرة ذات الصلة","Formation ou expérience pertinente"],["motivation","سبب الترشح والدافع الحقيقي","Motivation réelle de la candidature"],["strengths","المهارات التي تريد إبرازها","Compétences à mettre en avant"],["date","المدينة والتاريخ","Ville et date"]],
school:[["title","عنوان البحث","Titre du travail"],["student","اسم التلميذ والقسم","Élève et classe"],["school","المؤسسة التعليمية","Établissement scolaire"],["subject","المادة","Matière"],["question","موضوع البحث أو السؤال الرئيسي","Sujet ou question principale"],["outline","العناصر أو المحاور (كل محور في سطر)","Axes du travail (un par ligne)"],["notes","ملاحظات ومعلومات موثوقة قدمتها","Notes et informations fournies"],["references","المراجع التي تحققت منها (كل مرجع في سطر)","Sources vérifiées (une par ligne)"]],
university:[["title","عنوان البحث","Titre de la recherche"],["student","اسم الطالب والتخصص","Étudiant et spécialité"],["institution","الجامعة أو المعهد","Université ou institut"],["supervisor","الأستاذ المشرف","Encadrant"],["problem","الإشكالية","Problématique"],["questions","الأسئلة الفرعية","Questions de recherche"],["method","المنهجية المعتمدة","Méthodologie"],["outline","الخطة (كل فصل/مبحث في سطر)","Plan (un chapitre/axe par ligne)"],["notes","المعطيات أو الملاحظات التي وفرتها","Données ou notes fournies"],["references","المراجع المؤكدة (كل مرجع في سطر)","Références vérifiées (une par ligne)"]]
};
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lines=s=>String(s||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const val=(d,k,p)=>String(d[k]||"").trim()||p;
function buildDocument(type,data,language){
const f=data||{},lang=language==="fr"?"fr":"ar",L=(ar,fr)=>lang==="fr"?fr:ar,missing=[];
const required=type==="cv"?["name","education","skills"]:type==="motivation"?["name","position","organization","motivation"]:type==="school"?["title","subject","question","outline"]:["title","problem","outline","references"];
required.forEach(k=>{if(!String(f[k]||"").trim())missing.push(k);});
const section=(title,content)=>title+"\n"+(content||L("[أضف المعلومات الصحيحة هنا]","[Ajoutez les informations exactes ici]"))+"\n";
let body="";
if(type==="cv"){
body=val(f,"name","[الاسم واللقب]")+"\n"+val(f,"contact","[الهاتف والبريد الإلكتروني]")+" · "+val(f,"city","[المدينة]")+"\n\n"+
section(L("الملف الشخصي","Profil"),val(f,"profile","[نبذة قصيرة مبنية على خبرتك الفعلية]"))+
section(L("التكوين والشهادات","Formation et diplômes"),lines(f.education).join("\n"))+
section(L("الخبرة والتربصات","Expérience et stages"),lines(f.experience).join("\n"))+
section(L("المهارات","Compétences"),lines(f.skills).join(" · "))+
section(L("اللغات","Langues"),f.languages)+section(L("معلومات إضافية","Informations complémentaires"),f.other);
}else if(type==="motivation"){
body=val(f,"name","[الاسم واللقب]")+"\n"+val(f,"date","[المدينة والتاريخ]")+"\n\n"+L("إلى: ","À : ")+val(f,"recipient","[الجهة المعنية]")+
"\n"+L("الموضوع: الترشح لـ ","Objet : Candidature à ")+val(f,"position","[المنصب أو التكوين]")+"\n\n"+L("السيد/السيدة المحترم(ة)،","Madame, Monsieur,")+"\n\n"+
section(L("التكوين والخبرة ذات الصلة","Formation et expérience pertinentes"),f.background)+
section(L("الدافع وأسباب الترشح","Motivation de la candidature"),f.motivation)+
section(L("المهارات","Compétences"),f.strengths)+L("وتفضلوا بقبول فائق الاحترام والتقدير.","Je vous prie d’agréer, Madame, Monsieur, l’expression de ma considération distinguée.")+"\n\n"+L("الإمضاء: [الإمضاء]","Signature : [Signature]");
}else if(type==="school"){
body=val(f,"title","[عنوان البحث]")+"\n"+L("إعداد التلميذ: ","Réalisé par : ")+val(f,"student","[الاسم والقسم]")+"\n"+L("المؤسسة: ","Établissement : ")+val(f,"school","[المؤسسة]")+"\n"+L("المادة: ","Matière : ")+val(f,"subject","[المادة]")+"\n\n"+
section(L("مقدمة","Introduction"),val(f,"question","[قدّم الموضوع وسبب اختياره]"))+
section(L("العرض والمحاور","Développement et axes"),lines(f.outline).map((x,i)=>(i+1)+". "+x).join("\n"))+
section(L("معلومات وملاحظات","Informations et notes"),f.notes)+
section(L("خاتمة","Conclusion"),"[لخّص النتائج التي توصلت إليها دون إضافة معلومات غير موثقة]")+
section(L("المراجع","Sources"),lines(f.references).join("\n"));
}else{
body=val(f,"title","[عنوان البحث]")+"\n"+L("الطالب: ","Étudiant : ")+val(f,"student","[الاسم والتخصص]")+"\n"+L("المؤسسة: ","Établissement : ")+val(f,"institution","[الجامعة أو المعهد]")+"\n"+L("المشرف: ","Encadrant : ")+val(f,"supervisor","[اسم المشرف]")+"\n\n"+
section(L("ملخص أولي","Résumé provisoire"),"[اكتب ملخصاً بعد إنجاز البحث]")+
section(L("مقدمة عامة","Introduction générale"),val(f,"problem","[الإشكالية وسياق الدراسة]"))+
section(L("الأسئلة الفرعية","Questions de recherche"),f.questions)+section(L("المنهجية","Méthodologie"),f.method)+
section(L("الخطة","Plan détaillé"),lines(f.outline).map((x,i)=>(i+1)+". "+x).join("\n"))+
section(L("المعطيات والملاحظات","Données et notes"),f.notes)+
section(L("خاتمة أولية","Conclusion provisoire"),"[تُكتب بعد تحليل النتائج]")+
section(L("قائمة المراجع","Bibliographie"),lines(f.references).join("\n"));
}
return{title:val(f,"title",TYPES[type][lang]),text:L("مسودة أولية — راجع المعلومات قبل الاستعمال","Projet initial — vérifiez les informations avant utilisation")+"\n\n"+body,missing,type,language:lang};
}
function mount(){
const host=$("auraAiHub");if(!host||$("auraDocumentStudio"))return;
const panel=document.createElement("details");panel.id="auraDocumentStudio";panel.className="aura-document-studio";
panel.innerHTML=[
'<summary><span>📚 AURA Document Studio</span><small>CV · رسائل · بحوث</small></summary>',
'<p class="aura-studio-note">إنشاء مسودات منظمة محلياً. لا يتم اختراع معلومات أو مراجع؛ راجع كل معلومة ومصدر قبل التسليم.</p>',
'<div class="aura-studio-controls"><label for="auraStudioType">نوع الوثيقة</label><select id="auraStudioType"><option value="cv">السيرة الذاتية / CV</option><option value="motivation">رسالة تحفيزية / Lettre de motivation</option><option value="school">بحث مدرسي</option><option value="university">بحث جامعي</option></select>',
'<label for="auraStudioLanguage">لغة الوثيقة</label><select id="auraStudioLanguage"><option value="ar">العربية</option><option value="fr">Français</option></select></div>',
'<div id="auraStudioFields" class="aura-studio-fields"></div><button type="button" id="auraStudioGenerate" class="aura-studio-primary">إنشاء المسودة</button>',
'<label class="aura-studio-output-label" for="auraStudioOutput">المسودة القابلة للتعديل</label><textarea id="auraStudioOutput" rows="14" placeholder="ستظهر الوثيقة هنا بعد الإنشاء..."></textarea>',
'<div id="auraStudioStatus" class="aura-studio-status" role="status" aria-live="polite">المخرجات مسودات للمراجعة وليست وثائق رسمية جاهزة تلقائياً.</div>',
'<div class="aura-studio-actions"><button type="button" id="auraStudioCopy">نسخ النص</button><button type="button" id="auraStudioWord">تنزيل Word</button><button type="button" id="auraStudioPrint">طباعة / PDF</button></div>'
].join("");
host.appendChild(panel);
$("auraStudioType").addEventListener("change",renderFields);$("auraStudioLanguage").addEventListener("change",renderFields);
$("auraStudioGenerate").addEventListener("click",generate);$("auraStudioCopy").addEventListener("click",copyOutput);
$("auraStudioWord").addEventListener("click",downloadWord);$("auraStudioPrint").addEventListener("click",printOutput);renderFields();
}
function renderFields(){
const type=$("auraStudioType").value,lang=$("auraStudioLanguage").value;
$("auraStudioFields").innerHTML=FIELDS[type].map(([key,ar,fr])=>{
const label=lang==="fr"?fr:ar,multi=["education","experience","skills","outline","references","notes","questions","method","motivation","background","strengths","profile"].includes(key);
return '<label class="aura-studio-field"><span>'+esc(label)+'</span>'+(multi?'<textarea data-studio-field="'+key+'" rows="'+(key==="notes"||key==="outline"?3:2)+'" placeholder="'+esc(label)+'"></textarea>':'<input data-studio-field="'+key+'" type="text" autocomplete="off" placeholder="'+esc(label)+'">')+'</label>';
}).join("");
$("auraStudioOutput").value="";$("auraStudioStatus").textContent="أدخل المعلومات المتوفرة فقط، ثم أنشئ المسودة.";
}
function collect(){const d={};$("auraStudioFields").querySelectorAll("[data-studio-field]").forEach(el=>d[el.dataset.studioField]=el.value);return d;}
function generate(){const r=buildDocument($("auraStudioType").value,collect(),$("auraStudioLanguage").value);$("auraStudioOutput").value=r.text;$("auraStudioStatus").textContent=r.missing.length?"تم إنشاء المسودة. راجع وأكمل الحقول الأساسية الناقصة قبل الطباعة.":"تم إنشاء المسودة. راجع الأسماء والتواريخ والمعلومات والمراجع قبل الاستعمال.";}
async function copyOutput(){const text=$("auraStudioOutput").value;if(!text.trim()){$("auraStudioStatus").textContent="أنشئ المسودة أولاً.";return;}try{await navigator.clipboard.writeText(text);$("auraStudioStatus").textContent="تم نسخ المسودة.";}catch(_){$("auraStudioOutput").focus();$("auraStudioOutput").select();$("auraStudioStatus").textContent="حدّد النص وانسخه يدوياً.";}}
async function downloadWord(){
const text=$("auraStudioOutput").value;if(!text.trim()){$("auraStudioStatus").textContent="أنشئ المسودة أولاً.";return;}
if(!window.JSZip||!window.AURA_AI_CONVERTER){$("auraStudioStatus").textContent="مكتبة إنشاء Word غير متاحة حالياً. استعمل الطباعة واختر حفظ PDF.";return;}
try{const zip=new JSZip();
zip.file("[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
zip.folder("_rels").file(".rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
zip.folder("word").file("document.xml",window.AURA_AI_CONVERTER.buildWordDocumentXml(text));
const blob=await zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"}),url=URL.createObjectURL(blob),a=document.createElement("a");
a.href=url;a.download="AURA-"+$("auraStudioType").value+".docx";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
$("auraStudioStatus").textContent="تم تنزيل ملف Word. راجع اتجاه النص والتنسيق بعد فتحه.";
}catch(e){$("auraStudioStatus").textContent="تعذر إنشاء Word: "+(e.message||"خطأ غير معروف");}
}
function printOutput(){const text=$("auraStudioOutput").value;if(!text.trim()){$("auraStudioStatus").textContent="أنشئ المسودة أولاً.";return;}const w=window.open("","_blank");if(!w){$("auraStudioStatus").textContent="اسمح بفتح نافذة الطباعة في المتصفح.";return;}w.document.write('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>AURA Document</title><style>body{font-family:Arial,Tahoma,sans-serif;white-space:pre-wrap;line-height:1.9;padding:28px;color:#17243a;direction:auto;unicode-bidi:plaintext}@media print{body{padding:10mm}}</style><body>'+esc(text)+'</body></html>');w.document.close();w.onload=()=>w.print();}
window.AURA_DOCUMENT_STUDIO={buildDocument,TYPES,FIELDS};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();