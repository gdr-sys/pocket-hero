/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// DIARIO — gli appunti di sessione fatti come Mondo (e come la Wiki di
// Pocket GM Screen): linguette per etichetta (Sessione, Lore, To Do,
// Altro e quelle create da chi gioca), locandine, pagina della nota.
// I dati restano quelli della scheda: C.notes [{title, body, tag, date}]
// e C.noteTags [{name, color}].
// ══════════════════════════════════════════════════════════════

const Diario = (() => {
  let tag = '', aperta = null, modifica = false, cerca = '', etichette = false;

  const h = (t, attr, figli) => {
    const e = document.createElement(t);
    if (attr) for (const [k, v] of Object.entries(attr)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    (figli || []).forEach(f => { if (f != null && f !== false) e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
    return e;
  };
  const prepara = () => {
    if (!Array.isArray(C.notes)) C.notes = [];
    if (!Array.isArray(C.noteTags)) C.noteTags = [
      { name: 'Sessione', color: '#4a7acb' }, { name: 'Lore', color: '#8a50c0' },
      { name: 'To Do', color: '#e8a030' }, { name: 'Altro', color: '#6a8060' },
    ];
  };
  const colore = n => (C.noteTags.find(t => t.name === n) || {}).color || '';
  const oggi = () => new Date().toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const ridisegna = () => render();

  function nuova() {
    C.notes.unshift({ title: '', body: '', tag: tag || (C.noteTags[0] || {}).name || '', date: oggi() });
    aperta = 0; modifica = true; save(); ridisegna(); window.scrollTo(0, 0);
    setTimeout(() => document.querySelector('.mw-campo-nome')?.focus(), 30);
  }

  function linguette() {
    const voci = [{ n: '', et: 'Tutte', c: C.notes.length }, ...C.noteTags.map(t => ({ n: t.name, et: t.name, c: C.notes.filter(x => x.tag === t.name).length, col: t.color }))];
    const riga = h('div', { class: 'di-filtri', role: 'group', 'aria-label': 'Filtra le note per etichetta' }, voci.map(v =>
      h('button', { type: 'button', 'aria-pressed': v.n === tag ? 'true' : 'false', class: v.n === tag ? 'on' : '',
        onclick: () => { tag = v.n; aperta = null; modifica = false; ridisegna(); } },
        [v.col ? h('span', { class: 'di-punto', style: 'background:' + v.col }) : null, v.et, v.c ? h('span', { class: 'mw-conta', text: String(v.c) }) : null])));
    riga.appendChild(h('button', { type: 'button', class: 'di-gestisci' + (etichette ? ' on' : ''), 'aria-expanded': etichette ? 'true' : 'false',
      onclick: () => { etichette = !etichette; ridisegna(); } }, [etichette ? 'Fatto' : 'Etichette']));
    return riga;
  }

  function pannelloEtichette() {
    const box = h('div', { class: 'di-etichette' }, [h('p', { text: 'Le etichette dividono le note. Puoi rinominarle, cambiare colore, toglierle o crearne di nuove.' })]);
    C.noteTags.forEach((t, i) => {
      const col = h('input', { type: 'color', value: t.color, 'aria-label': 'Colore di ' + t.name });
      col.addEventListener('input', () => { t.color = col.value; save(); });
      col.addEventListener('change', ridisegna);
      const nome = h('input', { type: 'text', value: t.name, 'aria-label': 'Nome etichetta' });
      nome.addEventListener('change', () => {
        const vecchio = t.name, nuovoNome = nome.value.trim() || vecchio;
        C.notes.forEach(x => { if (x.tag === vecchio) x.tag = nuovoNome; });
        if (tag === vecchio) tag = nuovoNome;
        t.name = nuovoNome; save(); ridisegna();
      });
      box.appendChild(h('div', { class: 'di-eti-riga' }, [col, nome,
        h('button', { type: 'button', class: 'ghost', onclick: () => {
          const quante = C.notes.filter(x => x.tag === t.name).length;
          if (quante && !confirm('Togliere l\'etichetta "' + t.name + '"? Le ' + quante + ' note restano, senza etichetta.')) return;
          C.notes.forEach(x => { if (x.tag === t.name) x.tag = ''; });
          if (tag === t.name) tag = '';
          C.noteTags.splice(i, 1); save(); ridisegna();
        } }, ['Togli'])]));
    });
    box.appendChild(h('button', { type: 'button', class: 'gold', onclick: () => { C.noteTags.push({ name: 'Nuova', color: '#888888' }); save(); ridisegna(); } }, ['+ Etichetta']));
    return box;
  }

  function elenco(p) {
    const voci = C.notes.map((v, i) => ({ v, i })).filter(({ v }) => (!tag || v.tag === tag) &&
      (!cerca || ((v.title || '') + ' ' + (v.body || '')).toLowerCase().includes(cerca.toLowerCase())));
    const barra = h('div', { class: 'mw-barra' });
    const inp = h('input', { type: 'search', class: 'mw-cerca', placeholder: 'Cerca nel diario', value: cerca, 'aria-label': 'Cerca nel diario' });
    inp.addEventListener('input', () => { cerca = inp.value; const pos = inp.selectionStart; ridisegna(); const n = document.querySelector('.mw-cerca'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
    barra.appendChild(inp);
    barra.appendChild(h('button', { type: 'button', class: 'gold', onclick: nuova }, ['+ Nota']));
    p.appendChild(barra);

    const mazzo = h('div', { class: 'mw-mazzo di-mazzo' });
    if (!C.notes.length) {
      mazzo.appendChild(h('div', { class: 'mw-vuoto' }, [
        h('p', { text: 'Il diario del tuo personaggio: cosa è successo in ogni sessione, le cose da ricordare, quelle da fare.' }),
        h('button', { type: 'button', class: 'gold', onclick: nuova }, ['Scrivi la prima nota']),
      ]));
    } else if (!voci.length) mazzo.appendChild(h('p', { class: 'mw-nessuno', text: 'Nessuna nota qui.' }));
    voci.forEach(({ v, i }) => {
      const col = colore(v.tag);
      mazzo.appendChild(h('button', { type: 'button', class: 'mw-carta di-carta', style: col ? '--col:' + col : null,
        onclick: () => { aperta = i; modifica = false; ridisegna(); window.scrollTo(0, 0); } }, [
        h('span', { class: 'di-data', text: v.date || '' }),
        h('span', { class: 'mw-indice di-indice', text: v.tag || 'Senza etichetta' }),
        h('span', { class: 'mw-nome', text: v.title || 'Senza titolo' }),
        v.body ? h('span', { class: 'mw-sotto', text: v.body }) : null,
      ]));
    });
    p.appendChild(mazzo);
  }

  function nota(p) {
    const v = C.notes[aperta];
    if (!v) { aperta = null; return elenco(p); }
    const col = colore(v.tag);
    const testa = h('div', { class: 'mw-testa' }, [
      h('button', { type: 'button', class: 'mw-torna', onclick: () => { aperta = null; modifica = false; ridisegna(); } }, [h('span', { 'aria-hidden': 'true', text: '‹' }), ' Note']),
    ]);
    const campo = (k, ph, cls, area) => {
      const e = h(area ? 'textarea' : 'input', { class: 'mw-campo ' + (cls || ''), placeholder: ph, rows: area ? '14' : null, 'aria-label': ph });
      e.value = v[k] || '';
      e.addEventListener('input', () => { v[k] = e.value; save(); });
      return e;
    };
    if (modifica) {
      testa.appendChild(campo('title', 'Titolo', 'mw-campo-nome'));
      const sel = h('select', { class: 'mw-campo', 'aria-label': 'Etichetta' }, [['', 'Senza etichetta'], ...C.noteTags.map(t => [t.name, t.name])].map(([val, et]) => {
        const o = h('option', { value: val, text: et }); if ((v.tag || '') === val) o.selected = true; return o;
      }));
      sel.addEventListener('change', () => { v.tag = sel.value; save(); });
      testa.appendChild(h('div', { class: 'di-campi' }, [
        h('label', { class: 'mw-et' }, [h('span', { text: 'Etichetta' }), sel]),
        h('label', { class: 'mw-et' }, [h('span', { text: 'Data' }), campo('date', 'gg/mm/aaaa')]),
      ]));
    } else {
      testa.appendChild(h('span', { class: 'mw-tipo di-tipo', style: col ? 'color:' + col : null, text: v.tag || 'Senza etichetta' }));
      testa.appendChild(h('h2', { text: v.title || 'Senza titolo' }));
      if (v.date) testa.appendChild(h('ul', { class: 'mw-fatti' }, [h('li', { text: v.date })]));
    }
    testa.appendChild(h('div', { class: 'mw-azioni' }, [
      h('button', { type: 'button', class: 'gold', onclick: () => { modifica = !modifica; ridisegna(); } }, [modifica ? 'Fatto' : 'Modifica']),
      h('button', { type: 'button', class: 'ghost', onclick: () => {
        if (!confirm('Eliminare la nota "' + (v.title || 'senza titolo') + '"?')) return;
        C.notes.splice(aperta, 1); aperta = null; modifica = false; save(); ridisegna();
      } }, ['Elimina']),
    ]));
    p.appendChild(h('div', { class: 'di-corte' }, [testa]));
    const testi = h('div', { class: 'mw-testi' });
    if (modifica) testi.appendChild(h('label', { class: 'mw-sez' }, [h('h3', { text: 'Testo' }), campo('body', 'Cosa è successo, cosa ricordare, cosa fare…', 'di-testo', true)]));
    else if (v.body) testi.appendChild(h('section', { class: 'mw-sez' }, [h('div', { text: v.body })]));
    else testi.appendChild(h('p', { class: 'mw-nessuno', text: 'Ancora niente da leggere: tocca Modifica per scrivere.' }));
    p.appendChild(testi);
  }

  // Il Diario vive come linguetta Note dentro la pagina Diario (js/mondo.js)
  function contenuto(p) {
    prepara();
    p.appendChild(linguette());
    if (etichette) p.appendChild(pannelloEtichette());
    if (aperta != null) nota(p); else elenco(p);
  }
  const quante = () => { prepara(); return C.notes.length; };
  const chiudi = () => { aperta = null; modifica = false; };
  return { contenuto, quante, chiudi };
})();

