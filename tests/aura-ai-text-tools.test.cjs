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
assert.ok(frDraft.text.includes("Signature : [Signature]"));
const incompleteDraft = writer.buildAdministrativeLetter({type:"general",name:"",recipient:"",subject:"",request:"",placeDate:""}, "ar");
assert.equal(incompleteDraft.missing.length, 5);
assert.ok(incompleteDraft.text.includes("[الاسم واللقب]"));
assert.ok(incompleteDraft.text.includes("[موضوع الطلب]"));

console.log("AURA AI text tools, Core router and Writer: 17 assertions passed.");

