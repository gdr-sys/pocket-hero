// I dati dei livelli e degli incantesimi.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const leggi = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

const ctx = vm.createContext({});
for (const f of ['data/livelli.js', 'data/incantesimi.js']) vm.runInContext(leggi(f), ctx);
const prendi = (nome) => vm.runInContext(nome, ctx);

test('gli slot degli incantatori crescono dal livello 1 al 20', () => {
  const s = prendi('SLOT_PIENI');
  assert.equal(s.length, 21);
  assert.deepEqual([...s[1]], [2]);
  assert.deepEqual([...s[5]], [4, 3, 2]);
  assert.deepEqual([...s[20]], [4, 3, 3, 3, 3, 2, 2, 1, 1]);
  for (let i = 1; i <= 20; i++) assert.ok(s[i].reduce((a, b) => a + b, 0) >= s[i - 1].reduce((a, b) => a + b, 0));
});

test('le dodici classi hanno dado vita, sottoclasse e aumenti per le due edizioni', () => {
  const classi = Object.entries(prendi('LIVELLI'));
  assert.equal(classi.length, 12);
  for (const [nome, c] of classi) {
    assert.ok([6, 8, 10, 12].includes(c.dv), nome);
    for (const ed of [2014, 2024]) {
      assert.ok(c.sotto[ed] >= 1 && c.sotto[ed] <= 3, nome);
      assert.ok(c.asi[ed].includes(4), nome);
    }
  }
});

test('attacco furtivo e arti marziali', () => {
  const d = prendi('LIVELLI_DADI');
  assert.equal(d.Ladro.val(1), '1d6');
  assert.equal(d.Ladro.val(19), '10d6');
  assert.equal(d.Monaco.val(1, '2014'), '1d4');
  assert.equal(d.Monaco.val(17, '2024'), '1d12');
});

test('gli incantesimi hanno nome, testo e livello da 0 a 9', () => {
  for (const nome of ['SRD14', 'SRD24']) {
    const elenco = Object.entries(prendi(nome));
    assert.ok(elenco.length > 300);
    for (const [k, x] of elenco) assert.ok(x.it && x.de && x.lv >= 0 && x.lv <= 9, k);
  }
});
