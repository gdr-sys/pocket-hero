/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// EDIZIONE — un personaggio è "regole 2014" o "regole 2024" e tutta l'app
// segue quella (C.baseEdition). Alcune parti si possono forzare
// sull'altra edizione, una per una: in quel caso il campo della parte
// (spellEdition, itemEdition, conditionEdition, exhaustionEdition) è
// diverso da baseEdition e dove serve compare un avviso con "Torna".
// ══════════════════════════════════════════════════════════════

const Edizione = (() => {
  const PARTI = {
    spell: ['spellEdition', 'Incantesimi'],
    item: ['itemEdition', 'Oggetti ed equipaggiamento'],
    condition: ['conditionEdition', 'Condizioni'],
    exhaustion: ['exhaustionEdition', 'Esaurimento'],
  };
  const base = () => (typeof C !== 'undefined' && C.baseEdition) || '2014';
  const di = parte => (PARTI[parte] && C[PARTI[parte][0]]) || base();

  // Cambia l'edizione del personaggio: tutte le parti la seguono, le forzature si azzerano
  function imposta(ed) {
    C.baseEdition = ed;
    Object.values(PARTI).forEach(([campo]) => { C[campo] = ed; });
    save(); render();
  }
  const forzate = () => Object.entries(PARTI).filter(([, [campo]]) => C[campo] && C[campo] !== base());

  const el = (t, cls, figli) => { const e = document.createElement(t); if (cls) e.className = cls; (figli || []).forEach(f => f != null && e.append(f)); return e; };
  const bottone = (testo, cls, fn) => { const b = el('button', cls, [testo]); b.type = 'button'; b.addEventListener('click', fn); return b; };

  // Avviso da mettere in una pagina quando quella parte è forzata
  function avviso(parte) {
    if (!PARTI[parte] || di(parte) === base()) return null;
    const [campo, nome] = PARTI[parte];
    return el('div', 'ed-avviso', [
      el('span', '', [nome + ': qui usi le regole ' + di(parte) + ', il personaggio è ' + base() + '.']),
      bottone('Torna al ' + base(), 'ghost sm', () => { C[campo] = base(); save(); render(); }),
    ]);
  }

  // Scelta 2014/2024 a pillole, per la Scheda e le Impostazioni
  function scelta() {
    const b = base();
    const g = el('div', 'ed-scelta', [el('span', 'ed-et', ['Regole'])]);
    g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Edizione delle regole');
    ['2014', '2024'].forEach(ed => {
      const x = bottone(ed, ed === b ? 'on' : '', () => { if (ed !== b) imposta(ed); });
      x.setAttribute('aria-pressed', ed === b ? 'true' : 'false');
      g.appendChild(x);
    });
    return g;
  }

  // Tessera per le Impostazioni: edizione e parti forzate
  function tessera() {
    const c = el('div', 'card ed-tessera', [
      el('div', 'lbl', ['Regole di ' + ((C.name || '').trim() || 'questo personaggio')]),
      el('p', 'ed-spiega', ['Vale solo per questo personaggio: ogni personaggio ha la sua edizione, e puoi averne uno 2014 e uno 2024. La sua scheda segue l\'edizione scelta in tutto: incantesimi, oggetti, talenti, condizioni, esaurimento, nomi (razza nel 2014, specie nel 2024). Se il tuo tavolo prende qualcosa dall\'altra edizione, puoi forzare solo quella parte.']),
      scelta(),
    ]);
    const lista = el('div', 'ed-parti');
    Object.entries(PARTI).forEach(([parte, [campo, nome]]) => {
      const forz = C[campo] && C[campo] !== base();
      const altra = base() === '2014' ? '2024' : '2014';
      lista.appendChild(el('div', 'ed-parte', [
        el('span', '', [nome]),
        el('span', 'ed-val' + (forz ? ' forz' : ''), [forz ? 'forzato al ' + C[campo] : 'come il personaggio (' + base() + ')']),
        bottone(forz ? 'Torna al ' + base() : 'Usa il ' + altra, 'ghost sm', () => { C[campo] = forz ? base() : altra; save(); render(); }),
      ]));
    });
    c.appendChild(lista);
    return c;
  }

  const nomeSpecie = () => base() === '2024' ? 'Specie' : 'Razza';

  return { di, base, imposta, avviso, scelta, tessera, nomeSpecie, forzate };
})();
