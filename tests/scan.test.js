// Asks the page's own code what it finds in a text. Run with: node tests/scan.test.js
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert');

// the script of the page up to the part that draws, which hands its scanner over here
const page = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const code = page.slice(page.indexOf('const NAMED'), page.indexOf('/* the page */'));
const { scanText, mask, RULES } = vm.runInNewContext(`(function () { ${code} return { scanText, mask, RULES }; })()`);

const found = (text) => Array.from(scanText(text, 'a.txt'), (f) => f.rule.name);
const lines = (text) => Array.from(scanText(text, 'a.txt'), (f) => f.ctx);

test('a database address with a password in it is one finding, and no email address', () => {
  assert.deepStrictEqual(found('DB=postgres://shop:Blue-Falcon-77@db.shop.example:5432/orders'), ['Database address with its password']);
  assert.deepStrictEqual(found('https://deploy:Blue-Falcon-77@git.shop.example/site.git'), ['Password inside a web address']);
  assert.deepStrictEqual(found('DB=postgres://shop:Blue-Falcon-77@db.shop.example/orders for huda@shop.example'), ['Database address with its password', 'Email address']);
});

test('nothing of the password is left on the line', () => {
  for (const line of lines('DB=postgres://shop:Blue-Falcon-77@db.shop.example:5432/orders')) assert.doesNotMatch(line, /Blue|Falcon|77/);
});

test('account numbers, in one piece and in groups of four', () => {
  for (const n of ['SA0380000000608010167519', 'SA03 8000 0000 6080 1016 7519', 'AE07 0331 2345 6789 0123 456', 'GB29 NWBK 6016 1331 9268 19']) assert.deepStrictEqual(found('to ' + n), ['IBAN of another country'], n);
  for (const n of ['KW66DEMO0000000000001234567801', 'KW66 DEMO 0000 0000 0000 1234 5678 01']) assert.deepStrictEqual(found('to ' + n), ['Kuwaiti IBAN'], n);
});

test('a password after its name in Arabic', () => {
  const name = ['Password after its name in Arabic'];
  for (const text of ['كلمة المرور: Blue-Falcon-77', 'كلمة السر هي Falcon77', 'وكلمة مرور قاعدة البيانات: Falcon@77!', 'الرقم السري: 4821', 'الرقم السري : ٤٨٢١', 'الباسورد: falcon77', 'رمز الدخول = "falcon"', 'كلمه المرور: «صقر-أزرق»']) {
    assert.deepStrictEqual(found(text), name, text);
    for (const line of lines(text)) assert.doesNotMatch(line, /Falcon|falcon|77|4821|٤٨٢١|أزرق/, text);
  }
});

test('a sentence about a password is left alone', () => {
  for (const text of ['كلمة المرور هي اسم ابنتي', 'كلمة المرور: 8 أحرف على الأقل', 'لا ترسل كلمة المرور لأحد', 'كلمة السر: غيرها كل سنة', 'كيف أستعيد كلمة المرور؟']) assert.deepStrictEqual(found(text), [], text);
});

test('a card number counts when its check digit is right', () => {
  for (const n of ['4111111111111111', '4111 1111 1111 1111', '5555-5555-5555-4444']) assert.deepStrictEqual(found('card ' + n), ['Payment card number'], n);
  assert.deepStrictEqual(found('order 4111111111111112'), []);
});

test('of a card the last four digits are shown, and of a short password nothing', () => {
  assert.match(mask({ raw: '4111111111111111', rule: { luhn: true } }), /^•{12}1111$/);
  assert.strictEqual(mask({ raw: 'hunter22', rule: {} }), '•'.repeat(8));
});

test('every rule has a name, a grade and what to do', () => {
  for (const r of RULES) assert.ok(r.name && r.fix && ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO'].includes(r.sev), r.id);
});
