const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const window = {
  __AURA_AI_OFFICE__: false,
  addEventListener() {}
};
const document = {
  readyState: "loading",
  documentElement: {},
  querySelector() { return null; },
  addEventListener() {}
};
class MutationObserver {
  constructor(callback) { this.callback = callback; }
  observe() {}
}
vm.runInNewContext(fs.readFileSync(require("node:path").join(__dirname, "..", "aura-ai.js"), "utf8"), {
  window, document, MutationObserver, console, setTimeout, URL, Promise
});

const tools = window.AURA_AI_TEXT_TOOLS;
assert.ok(tools, "text tools should be exposed for local unit tests");

const core = window.AURA_AI_CORE;
assert.ok(core, "AURA Core router should be exposed for local unit tests");
assert.equal(core.detectIntent("حضّرلي طلب خطي", ""), "letter");
assert.equal(core.detectIntent("حلل هذه الوثيقة", ""), "document");
assert.equal(core.detectIntent("اشرحلي خطوات التسجيل", ""), "steps");
assert.equal(core.detectIntent("اقترح تحسينات للصفحة", ""), "page_help");
assert.equal(core.detectIntent("ساعدني", ""), "general");
assert.equal(core.buildContextSummary().mode, "read-only");

const arabic = tools.correctText("الجمهوريه الجزائريه الديمقراطيه الشعبيه   وزاره التربيه الوطنيه", "ar");
assert.equal(arabic, "الجمهورية الجزائرية الديمقراطية الشعبية وزارة التربية الوطنية");

const french = tools.correctText("REPUBLIQUE ALGERIENNE DEMOCRATIQUE   MINISTERE EDUCATION NATIONALE", "fr");
assert.equal(french, "RÉPUBLIQUE ALGÉRIENNE DÉMOCRATIQUE MINISTÈRE ÉDUCATION NATIONALE");

const protectedValues = tools.correctText("TALBI Badr-eddine 01/05/2001 2019/2020 12345678", "ar");
assert.match(protectedValues, /TALBI Badr-eddine/);
assert.match(protectedValues, /01\/05\/2001/);
assert.match(protectedValues, /2019\/2020/);
assert.match(protectedValues, /12345678/);

const glossaryArFr = tools.translateGlossary("وزارة التربية الوطنية - طلب خطي", "ar-fr");
assert.match(glossaryArFr, /Ministère de l'Éducation nationale/);
assert.match(glossaryArFr, /Demande manuscrite/);
const glossaryFrAr = tools.translateGlossary("Certificat de scolarité / Nom et prénom", "fr-ar");
assert.match(glossaryFrAr, /شهادة مدرسية/);
assert.match(glossaryFrAr, /الاسم واللقب/);
const translatedKeepsUnknown = tools.translateGlossary("طلب خطي XYZ 12/04/2025", "ar-fr");
assert.match(translatedKeepsUnknown, /XYZ/);
assert.match(translatedKeepsUnknown, /12\/04\/2025/);
const expandedArabic = tools.correctText("المديريه الولايه البلديه", "ar");
assert.equal(expandedArabic, "المديرية الولاية البلدية");
const expandedFrench = tools.correctText("ETUDIANT ETUDIANTE", "fr");
assert.equal(expandedFrench, "ÉTUDIANT ÉTUDIANTE");

const formatted = tools.formatText("  عنوان الوثيقة   \n\n\nالنص   هنا  ", "ar");
assert.equal(formatted, "عنوان الوثيقة\n\nالنص هنا");


const writer = window.AURA_AI_WRITER;
assert.ok(writer, "AURA Writer should be exposed for local unit tests");
const arDraft = writer.buildAdministrativeLetter({
  type: "job",
  name: "سليم بن أحمد",
  recipient: "مدير المؤسسة",
  subject: "طلب المشاركة في مسابقة التوظيف",
  request: "أرغب في المشاركة في المسابقة المعلن عنها.",
  placeDate: "تيسمسيلت، 30/12/2026"
}, "ar");
assert.ok(arDraft.text.includes("30/12/2026"));
assert.equal(arDraft.missing.length, 0);
const frDraft = writer.buildAdministrativeLetter({
  type: "certificate",
  name: "Nadia Benali",
  recipient: "Monsieur le Directeur",
  subject: "Demande de certificat",
  request: "Je sollicite la délivrance du document.",
  placeDate: "Tissemsilt, le 30/12/2026"
}, "fr");
assert.ok(frDraft.text.includes("Signature : [Signature]"));
const incompleteDraft = writer.buildAdministrativeLetter({type:"general",name:"",recipient:"",subject:"",request:"",placeDate:""}, "ar");
assert.equal(incompleteDraft.missing.length, 5);
assert.ok(incompleteDraft.text.includes("[الاسم واللقب]"));
assert.ok(incompleteDraft.text.includes("[موضوع الطلب]"));


const converter = window.AURA_AI_CONVERTER;
assert.ok(converter, "PDF-to-Word converter helpers should be exposed for local unit tests");
assert.equal(converter.escapeWordXml("A&B <C>"), "A&amp;B &lt;C&gt;");
const wordXml = converter.buildWordDocumentXml("طلب إداري & مراجعة\nEnglish paragraph");
assert.match(wordXml, /طلب إداري &amp; مراجعة/);
assert.match(wordXml, /<w:bidi\/>/);
assert.match(wordXml, /English paragraph/);
assert.equal((wordXml.match(/<w:p>/g)||[]).length, 2);


const documentAI = window.AURA_AI_DOCUMENT;
assert.ok(documentAI, "AURA Document AI should be exposed for local unit tests");
const extractedFields = documentAI.extractDocumentFields(
  "Nom et prénom : Nadia Benali\nDate de délivrance : 12/04/2025\nÉtablissement : Lycée El Nour\nAnnée scolaire : 2024/2025\nCertificat de scolarité"
);
assert.ok(extractedFields.some(x => x.key === "name" && x.value === "Nadia Benali"));
assert.ok(extractedFields.some(x => x.key === "issueDate" && x.value === "12/04/2025"));
assert.ok(extractedFields.some(x => x.key === "institution" && x.value === "Lycée El Nour"));
assert.ok(extractedFields.some(x => x.key === "schoolYear" && x.value === "2024/2025"));
assert.ok(extractedFields.some(x => x.key === "documentType" && x.value === "شهادة مدرسية"));
const noFields = documentAI.extractDocumentFields("Texte sans champs administratifs identifiables");
assert.equal(noFields.some(x => x.key === "name"), false);
const schoolByCues = documentAI.classifyDocument("Élève inscrit en classe de 3e · année scolaire 2025/2026 · établissement scolaire");
assert.equal(schoolByCues.name, "شهادة مدرسية");
assert.ok(schoolByCues.confidence > 0 && schoolByCues.confidence < 70);
assert.match(schoolByCues.reason, /عدة مؤشرات/);
const schoolArabicVariant = documentAI.classifyDocument("شهادة التمدرس - السنة الدراسية 2025/2026");
assert.equal(schoolArabicVariant.name, "شهادة مدرسية");
const unknownClassification = documentAI.classifyDocument("نص عشوائي لا يحتوي على معلومات إدارية");
assert.match(unknownClassification.reason, /لا يحتوي/);



const expertWindow = {};
const expertDocument = {
  readyState: "loading",
  addEventListener() {},
  getElementById() { return null; }
};
vm.runInNewContext(fs.readFileSync(require("node:path").join(__dirname, "..", "aura-services-expert.js"), "utf8"), {
  window: expertWindow, document: expertDocument
});
const expert = expertWindow.AURA_SERVICES_EXPERT;
assert.ok(expert, "AURA Services Expert should expose its local knowledge API");
assert.ok(expert.records.length >= 8, "the knowledge pack should include existing and newly reviewed service cards");
assert.ok(expert.records.some(x => x.id === "anem-unemployment" && x.status === "official-law-portal-unverified"));
assert.match(expert.answer("منحة البطالة ANEM"), /المرسوم التنفيذي 26-87/);
assert.ok(expert.records.some(x => x.id === "cnas-elhanaa" && x.url === "https://elhanaa.cnas.dz/"));
assert.ok(expert.records.some(x => x.id === "fnpos-rural-2027" && x.status === "pending-official-details"));
assert.match(expert.answer("كيف نعاون في ملف FNPOS السكن الريفي؟"), /تفاصيل الدورة تنتظر الإعلان الرسمي/);
assert.ok(expert.records.some(x => x.id === "onefd-distance-learning" && x.url === "https://inscriptic.onefd.edu.dz/"));
assert.match(expert.answer("خدمات ONEFD والتسجيل في المراسلة"), /الفروض الإلكترونية/);
assert.ok(expert.records.some(x => x.id === "google-gmail-account" && x.status === "official-google-guidance"));
assert.match(expert.answer("إنشاء Gmail واسترجاع حساب Google"), /لا تطلبها ولا تسجلها/);
assert.ok(expert.records.some(x => x.id === "edahabia-card-order" && x.status === "official-poste-guide-dynamic"));
assert.match(expert.answer("طلب البطاقة الذهبية EDAHABIA"), /OTP/);
assert.equal(expert.answer("اكتب طلب خطي عام"), "");

console.log("AURA AI text tools, Core, Writer and Document AI assertions passed.");

const checkerWindow = { AURA_AI_DOCUMENT: documentAI };
const checkerDocument = { readyState: "loading", addEventListener() {} };
vm.runInNewContext(fs.readFileSync(require("node:path").join(__dirname, "..", "aura-file-checker.js"), "utf8"), {
  window: checkerWindow, document: checkerDocument
});
const checker = checkerWindow.AURA_FILE_CHECKER;
assert.ok(checker, "AURA File Checker API should be exposed");
const checklistReport = checker.checkDocuments(
  ["شهادة مدرسية", "شهادة إقامة بلدية", "بطاقة التعريف"],
  [
    { type: "شهادة مدرسية", text: "Certificat de scolarité\nNom et prénom : Nadia Benali\nDate de délivrance : 12/04/2025" },
    { type: "وثيقة غير مصنفة", text: "شهادة إقامة" }
  ],
  documentAI.extractDocumentFields
);
assert.equal(checklistReport.found, 1);
assert.equal(checklistReport.missing, 1);
assert.equal(checklistReport.review, 1);
assert.equal(checklistReport.documentsCount, 2);
const conflictReport = checker.checkDocuments(
  ["شهادة مدرسية"],
  [
    { type: "شهادة مدرسية", text: "Nom et prénom : Nadia Benali" },
    { type: "شهادة إقامة", text: "Nom et prénom : Nadia B." }
  ],
  documentAI.extractDocumentFields
);
assert.equal(conflictReport.conflicts.length, 1);
assert.equal(checker.checkDocuments([], [], documentAI.extractDocumentFields).status, "no-checklist");
console.log("AURA File Checker assertions passed.");

const visionWindow = {};
const visionDocument = { readyState: "loading", addEventListener() {} };
vm.runInNewContext(fs.readFileSync(require("node:path").join(__dirname, "..", "aura-vision-ai.js"), "utf8"), {
  window: visionWindow, document: visionDocument, Promise, Math, Number, String, Array, Set
});
const vision = visionWindow.AURA_VISION_AI;
assert.ok(vision, "AURA Vision AI should expose its local analysis API");
const syntheticWords = [];
[
  { y: 100, words: ["الاسم", "اللقب", "التاريخ"] },
  { y: 140, words: ["Nadia", "Benali", "12/04/2025"] },
  { y: 180, words: ["Amine", "Kaci", "10/05/2025"] }
].forEach((row) => {
  row.words.forEach((text, index) => {
    const x = 80 + index * 180;
    syntheticWords.push({
      text,
      confidence: text === "Benali" ? 42 : 91,
      bbox: { x0: x, y0: row.y, x1: x + 70, y1: row.y + 18 }
    });
  });
});
const layout = vision.analyzeLayout({ words: syntheticWords }, 800, 1000);
assert.equal(layout.wordCount, 9);
assert.equal(layout.rowCount, 3);
assert.equal(layout.tableLikely, true);
assert.ok(layout.lowConfidence.some((item) => item.text === "Benali"));
assert.ok(vision.detectTextCues("Cachet et Signature : Fait le 12/04/2025").length >= 2);

assert.equal(vision.detectTextCues("Texte administratif sans repères").length, 0);
const arabicLine = vision.analyzeLayout({ words: [
  { text: "الاسم", confidence: 92, bbox: { x0: 500, y0: 250, x1: 560, y1: 270 } },
  { text: "واللقب", confidence: 88, bbox: { x0: 390, y0: 250, x1: 470, y1: 270 } },
  { text: "التاريخ", confidence: 91, bbox: { x0: 260, y0: 250, x1: 340, y1: 270 } }
]}, 800, 1000);
assert.match(arabicLine.rows[0].text, /^الاسم واللقب التاريخ$/);
assert.equal(arabicLine.rows[0].direction, "rtl");
assert.equal(arabicLine.quality, "good");
assert.equal(arabicLine.reliableWordCount, 3);
assert.equal(layout.quality, "good");

assert.ok(layout.lowConfidenceCount >= 1);
const merged = vision.mergeLanguageWords(
  [{ text: "الجمهورية", confidence: 86, bbox: { x0: 300, y0: 300, x1: 420, y1: 325 } }],
  [
    { text: "Republic", confidence: 94, bbox: { x0: 302, y0: 301, x1: 419, y1: 324 } },
    { text: "2026", confidence: 91, bbox: { x0: 120, y0: 300, x1: 170, y1: 325 } }
  ]
);
assert.equal(merged.length, 2);
assert.equal(merged.find((word) => word.text === "الجمهورية") != null, true);
const latinPreferred = vision.mergeLanguageWords(
  [{ text: "مشوش", confidence: 28, bbox: { x0: 600, y0: 300, x1: 660, y1: 325 } }],
  [{ text: "Lycée", confidence: 89, bbox: { x0: 601, y0: 301, x1: 659, y1: 324 } }]
);
assert.equal(latinPreferred[0].text, "Lycée");
const readable = vision.buildReadableText([
  { text: "الاسم", confidence: 90, bbox: { x0: 500, y0: 400, x1: 560, y1: 420 } },
  { text: "واللقب", confidence: 90, bbox: { x0: 390, y0: 400, x1: 470, y1: 420 } },
  { text: "Nadia", confidence: 90, bbox: { x0: 200, y0: 400, x1: 270, y1: 420 } }
], 1000);
assert.equal(readable, "الاسم واللقب Nadia");


console.log("AURA Vision AI layout and cue assertions passed.");
