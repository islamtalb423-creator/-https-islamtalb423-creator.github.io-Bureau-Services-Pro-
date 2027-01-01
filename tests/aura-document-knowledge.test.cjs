const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '..', 'aura-document-knowledge.js'), 'utf8');
const sandbox = {window:{}, document:{readyState:'loading',addEventListener(){}}, setTimeout(){}};
vm.runInNewContext(source, sandbox);
const kb = sandbox.window.AURADocumentKnowledge;
test('catalog contains Algerian document families', () => {
  assert.ok(kb.catalog.length >= 75);
  for (const id of ['identity','education','employment','housing','tax-business','bank-post','transport','justice','health'])
    assert.ok(kb.groups.some(g=>g.id===id));
});
test('recognizes Arabic and French samples', () => {
  const samples = [
    ['الجمهورية الجزائرية شهادة ميلاد','شهادة الميلاد'],
    ['CERTIFICAT DE SCOLARITE','شهادة مدرسية'],
    ['RELEVE DE NOTES','كشف النقاط'],
    ['ATTESTATION DE TRAVAIL','شهادة العمل'],
    ['CARTE CHIFA CNAS','بطاقة الشفاء'],
    ['INSCRIPTION AADL LOCATION VENTE','ملف عدل AADL'],
    ['CARTE GRISE','البطاقة الرمادية'],
    ['CASIER JUDICIAIRE BULLETIN N°3','صحيفة السوابق العدلية رقم 3']
  ];
  for (const [text, expected] of samples) assert.equal(kb.classify(text).label, expected, text);
});
test('unknown and empty text are not force-classified', () => {
  assert.equal(kb.classify('').status, 'empty');
  assert.equal(kb.classify('abc xyz 123').status, 'unknown');
});
