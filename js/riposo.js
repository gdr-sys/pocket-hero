/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// RIPOSI GUIDATI
// Riposo breve: scegli quanti dadi vita spendere, li tira, cura e
// ricarica quello che torna col riposo breve.
// Riposo lungo: dice cosa succede e lo fa, secondo l'edizione:
// nel 2014 tornano metà dei dadi vita, nel 2024 tutti.
// Stessa finestra della guida (classi g-*).
// ══════════════════════════════════════════════════════════════

const Riposo = (() => {
  let radice = null, R = null;
  const ed = () => C.baseEdition || '2014';
  const mod = v => Math.floor(((Number(v) || 10) - 10) / 2);

  function h(tag, attr, figli) {
    const e = document.createElement(tag);
    if (attr) for (const [k, v] of Object.entries(attr)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    (figli || []).forEach(f => { if (f == null || f === false) return; e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
    return e;
  }
  const sez = (t, figli) => h('section', { class: 'g-sez' }, [h('h3', { text: t }), ...figli]);
  const nota = t => h('p', { class: 'g-nota', text: t });

  // Dadi vita, uno per classe (anche per le schede senza multiclasse)
  function gruppi() {
    if (C.classes && C.classes.length) return C.classes.map((c, i) => ({ nome: c.customName || c.name || 'Classe', dado: c.hdType || '1d8', max: Number(c.lv) || 1, usati: Number(c.hdUsed) || 0, i }));
    return [{ nome: C.cls || 'Dadi vita', dado: C.hdType || '1d8', max: C.lv || 1, usati: Number(C.hdUsed) || 0, i: -1 }];
  }
  function segnaUsato(i) {
    if (i < 0) C.hdUsed = (Number(C.hdUsed) || 0) + 1;
    else C.classes[i].hdUsed = (Number(C.classes[i].hdUsed) || 0) + 1;
  }

  // Cosa torna col riposo breve, in parole
  function cosaTornaBreve() {
    const e = ed(), out = [];
    const PARZIALI = e === '2024' ? ['second_wind', 'channel_cleric', 'channel_paladin'] : [];
    (C.res || []).filter(r => r.recharge === 'short' && (r.max || 0) > 0).forEach(r => out.push(r.n + (PARZIALI.includes(r._scalingKey) ? ' (un uso)' : ' (tutti gli usi)')));
    if (C.pactMagic && C.pactMagic.m > 0) out.push('slot del patto');
    if (C.showWildshape && C.wsUses) out.push('forma selvatica' + (e === '2024' ? ' (un uso)' : ' (tutti gli usi)'));
    const usi = [...(C.cn || []), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(l => C.sl[l] || [])].filter(x => x.usi && x.usi.ric === 'breve');
    usi.forEach(x => out.push(x.n));
    return out;
  }
  function promemoriaBreve() {
    const nomi = [...(C.classFeatures || []), ...(C.raceFeatures || [])].map(f => f.name || '');
    const out = [];
    if (nomi.some(n => /Recupero arcano/i.test(n))) out.push('Recupero arcano: una volta al giorno puoi riavere slot per un totale di livelli pari a metà del livello da mago (arrotondato per eccesso), nessuno sopra il 5°. Segnali nella pagina Incantesimi.');
    if (nomi.some(n => /Recupero naturale/i.test(n))) out.push('Recupero naturale: come il recupero arcano, con metà del livello da druido.');
    if (nomi.some(n => /Canto di riposo/i.test(n))) out.push('Canto di riposo: chi ti ascolta e spende dadi vita recupera PF in più.');
    return out;
  }

  // ── Riposo breve ──
  function spendi(g, t) {
    const cm = mod(C.con);
    const pf = Math.max(ed() === '2024' ? 1 : 0, t + cm);
    R.spesi[g.i] = (R.spesi[g.i] || 0) + 1;
    R.cura += pf;
    R.tiri.push(g.dado.replace(/^1/, '') + ': ' + t + (cm ? (cm > 0 ? ' + ' : ' − ') + Math.abs(cm) : '') + ' = ' + pf + ' PF');
    disegnaBreve();
  }
  function disegnaBreve() {
    radice.innerHTML = '';
    const corpo = h('div', { class: 'g-corpo' });
    const cm = mod(C.con);
    const pfOra = Math.min(C.maxHp || 0, (C.hp || 0) + R.cura);
    corpo.appendChild(nota('Un\'ora di pausa. Spendi i dadi vita che vuoi: per ognuno tiri il dado e aggiungi la Costituzione (' + (cm >= 0 ? '+' : '') + cm + ').'));
    corpo.appendChild(sez('Punti ferita: ' + pfOra + ' su ' + (C.maxHp || 0), [
      h('div', { class: 'rp-gruppi' }, gruppi().map(g => {
        const liberi = g.max - g.usati - (R.spesi[g.i] || 0);
        return h('div', { class: 'rp-gruppo' }, [
          h('div', { class: 'rp-nome' }, [h('strong', { text: g.nome }), h('span', { text: liberi + ' di ' + g.max + ' dadi ' + g.dado.replace(/^1/, '') })]),
          (() => {
            // Chi tira un dado vero scrive il risultato e preme Invio o Aggiungi
            const facce = Number(String(g.dado).split('d')[1]) || 8;
            const inp = h('input', { class: 'g-campo rp-dado', type: 'number', min: '1', max: String(facce), inputmode: 'numeric', placeholder: 'Ho tirato…', 'aria-label': 'Risultato del dado tirato a mano', disabled: liberi <= 0 || pfOra >= (C.maxHp || 0) });
            const usa = () => { const t = Math.round(Number(inp.value)); if (!(t >= 1 && t <= facce)) { inp.focus(); return; } spendi(g, t); };
            inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') usa(); });
            return h('div', { class: 'rp-vero' }, [inp, h('button', { class: 'g-btn quieto', type: 'button', disabled: liberi <= 0 || pfOra >= (C.maxHp || 0), onclick: usa }, ['Aggiungi'])]);
          })(),
          h('button', { class: 'g-btn azione', type: 'button', disabled: liberi <= 0 || pfOra >= (C.maxHp || 0), onclick: () => {
            const facce = Number(String(g.dado).split('d')[1]) || 8;
            spendi(g, 1 + Math.floor(Math.random() * facce));
          } }, ['Tira con l\'app']),
        ]);
      })),
      R.tiri.length ? h('ul', { class: 'rp-tiri' }, R.tiri.map(t => h('li', { text: t }))) : null,
      pfOra >= (C.maxHp || 0) && (C.maxHp || 0) > 0 ? nota('Sei già al massimo dei punti ferita.') : null,
    ]));
    const torna = cosaTornaBreve();
    corpo.appendChild(sez('Alla fine del riposo tornano', [torna.length ? h('ul', { class: 'g-tratti' }, torna.map(t => h('li', { text: t }))) : nota('Nessuna risorsa che torni col riposo breve.')]));
    const prom = promemoriaBreve();
    if (prom.length) corpo.appendChild(sez('Da ricordare', prom.map(nota)));
    monta('Riposo breve', corpo, 'Fine del riposo', fineBreve);
  }
  function fineBreve() {
    Object.entries(R.spesi).forEach(([i, n]) => { for (let k = 0; k < n; k++) segnaUsato(Number(i)); });
    C.hp = Math.min(C.maxHp || 0, (C.hp || 0) + R.cura);
    rechargeResources('short');
    if (C.pactMagic) C.pactMagic.u = 0;
    if (C.wsUses) C.wsUses.cur = ed() === '2024' ? Math.min(C.wsUses.max || 2, (C.wsUses.cur || 0) + 1) : (C.wsUses.max || 2);
    save(); chiudi(); render();
  }

  // ── Riposo lungo ──
  function dadiCheTornano() {
    const e = ed();
    return gruppi().map(g => ({ ...g, torna: Math.min(g.usati, e === '2024' ? g.usati : Math.max(1, Math.floor(g.max / 2))) }));
  }
  function disegnaLungo() {
    radice.innerHTML = '';
    const corpo = h('div', { class: 'g-corpo' });
    const e = ed();
    const voci = [];
    voci.push('Punti ferita al massimo (' + (C.maxHp || 0) + '); i PF temporanei spariscono.');
    const dd = dadiCheTornano().filter(g => g.torna > 0);
    voci.push(dd.length ? 'Dadi vita: ne recuperi ' + dd.map(g => g.torna + ' ' + g.dado.replace(/^1/, '')).join(', ') + (e === '2024' ? ' (nel 2024 tornano tutti).' : ' (nel 2014 metà dei tuoi dadi).') : 'Dadi vita: li hai già tutti.');
    if ([1, 2, 3, 4, 5, 6, 7, 8, 9].some(l => C.ss[l] && C.ss[l].m > 0) || (C.pactMagic && C.pactMagic.m > 0)) voci.push('Tutti gli slot incantesimo.');
    const res = (C.res || []).filter(r => (r.recharge === 'long' || r.recharge === 'short') && (r.max || 0) > 0).map(r => r.n);
    if (res.length) voci.push('Risorse: ' + res.join(', ') + '.');
    const usi = [...(C.cn || []), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(l => C.sl[l] || [])].filter(x => x.usi && x.usi.max > 0 && !(x.dalLiv && (C.lv || 1) < x.dalLiv)).map(x => x.n);
    if (usi.length) voci.push('Incantesimi senza slot: ' + usi.join(', ') + '.');
    if ((C.exhaustion || 0) > 0) voci.push('Esaurimento: da ' + C.exhaustion + ' a ' + (C.exhaustion - 1) + '.');
    if (C.ds || C.df) voci.push('Tiri salvezza contro la morte azzerati.');
    corpo.appendChild(nota('Almeno 8 ore, di cui al massimo 2 di attività leggera.'));
    corpo.appendChild(sez('Cosa succede', [h('ul', { class: 'g-tratti' }, voci.map(v => h('li', { text: v })))]));
    monta('Riposo lungo', corpo, 'Riposa', fineLungo);
  }
  function fineLungo() {
    C.hp = C.maxHp || 0; C.thp = 0; C.ds = 0; C.df = 0;
    dadiCheTornano().forEach(g => {
      if (g.i < 0) C.hdUsed = Math.max(0, (Number(C.hdUsed) || 0) - g.torna);
      else C.classes[g.i].hdUsed = Math.max(0, (Number(C.classes[g.i].hdUsed) || 0) - g.torna);
    });
    for (let l = 1; l <= 9; l++) if (C.ss[l]) C.ss[l].u = 0;
    C.exhaustion = Math.max(0, (C.exhaustion || 0) - 1);
    rechargeResources('long');
    if (C.pactMagic) C.pactMagic.u = 0;
    if (C.wsUses) C.wsUses.cur = C.wsUses.max || 2;
    C.turnActions = { a: false, ab: false, r: false, m: false };
    save(); chiudi(); render();
  }

  function monta(titolo, corpo, etichetta, azione) {
    radice.appendChild(h('div', { class: 'g-finestra rp-finestra', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'rp-titolo', tabindex: '-1' }, [
      h('header', { class: 'g-testa' }, [
        h('div', { class: 'g-testa-riga' }, [
          h('span', { class: 'g-passo', text: C.name || 'Il personaggio' }),
          h('button', { class: 'g-esci', type: 'button', onclick: chiudi }, ['Annulla']),
        ]),
        h('h2', { id: 'rp-titolo', text: titolo }),
      ]),
      corpo,
      h('footer', { class: 'g-piede' }, [h('span', { class: 'g-manca' }), h('button', { class: 'g-btn azione', type: 'button', onclick: azione }, [etichetta])]),
    ]));
  }
  function tasti(ev) { if (ev.key === 'Escape' && radice) chiudi(); }
  function chiudi() {
    if (radice) { radice.remove(); radice = null; }
    document.documentElement.classList.remove('g-aperta');
    document.removeEventListener('keydown', tasti);
  }
  function apri(fn) {
    R = { spesi: {}, cura: 0, tiri: [] };
    radice = h('div', { class: 'g-velo' });
    document.body.appendChild(radice);
    document.documentElement.classList.add('g-aperta');
    document.addEventListener('keydown', tasti);
    fn();
    radice.querySelector('.g-finestra')?.focus();
  }
  return { breve: () => apri(disegnaBreve), lungo: () => apri(disegnaLungo) };
})();
