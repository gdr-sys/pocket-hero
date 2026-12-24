/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// SALI DI LIVELLO
// Una finestra (stessa grafica della guida) che porta il personaggio
// al livello dopo: classe (anche una nuova, multiclasse), punti ferita
// tirati o medi, privilegi nuovi, sottoclasse, aumento di caratteristica
// o talento, trucchetti e incantesimi nuovi, slot. Tutto resta
// modificabile a mano sulla scheda.
// Dati: data/livelli.js (LIVELLI, LIVELLI_DADI, SLOT_PIENI).
// ══════════════════════════════════════════════════════════════

const Livello = (() => {
  let L = null;        // le scelte
  let radice = null;
  const CAR = [['str', 'Forza'], ['dex', 'Destrezza'], ['con', 'Costituzione'], ['int', 'Intelligenza'], ['wis', 'Saggezza'], ['cha', 'Carisma']];
  const CARATT_INC = { Bardo: 'cha', Chierico: 'wis', Druido: 'wis', Mago: 'int', Paladino: 'cha', Ranger: 'wis', Stregone: 'cha', Warlock: 'cha' };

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
  const chip = (sel, testo, onclick, dis) => h('button', { class: 'g-chip' + (sel ? ' on' : ''), type: 'button', 'aria-pressed': sel ? 'true' : 'false', disabled: dis, onclick }, [testo]);
  const scheda = (sel, titolo, sotto, onclick) => h('button', { class: 'g-scelta' + (sel ? ' on' : ''), type: 'button', 'aria-pressed': sel ? 'true' : 'false', onclick }, [
    h('span', { class: 'g-scelta-t', text: titolo }), sotto ? h('span', { class: 'g-scelta-s', text: sotto }) : null]);
  const mod = v => Math.floor(((Number(v) || 10) - 10) / 2);
  const segno = n => (n >= 0 ? '+' : '') + n;

  // ── Stato del personaggio ──
  const ed = () => C.baseEdition || '2014';
  const classi = () => {
    if (C.classes && C.classes.length) return C.classes;
    if (C.cls) return [{ name: C.cls, sub: C.sub || '', lv: C.lv || 1, hdType: C.hdType || '1d8', hdUsed: C.hdUsed || 0 }];
    return [];
  };
  const totLiv = () => classi().reduce((t, c) => t + (Number(c.lv) || 0), 0) || C.lv || 1;
  const datiClasse = n => LIVELLI[n] || null;
  const scelta = () => {
    if (L.nuova) return { name: L.nuova, sub: '', lv: 0, nuova: true };
    return classi()[L.ci] || null;
  };
  const nuovoLiv = () => (Number((scelta() || {}).lv) || 0) + 1;

  function haTratto(re) {
    return [...(C.raceFeatures || []), ...(C.classFeatures || []), ...(C.selectedFeats || [])].some(f => re.test(f.name || ''));
  }
  function pfExtra() {
    let x = 0;
    if (haTratto(/Robustezza nanica/i) || /Nano delle colline/i.test(C.race || '')) x += 1;
    if (haTratto(/Duro a Morire|^Robusto$/i)) x += 2;
    if (haTratto(/Resilienza draconica/i)) x += 1;
    return x;
  }

  // Privilegi del nuovo livello: classe, sottoclasse SRD se è quella scelta, dadi che crescono
  function novita() {
    const cl = scelta(); if (!cl) return [];
    const d = datiClasse(cl.name); if (!d) return [];
    const lv = nuovoLiv(), e = ed();
    const out = [];
    if (cl.nuova) {
      const g = typeof G_CLASSI !== 'undefined' && G_CLASSI[cl.name];
      const p1 = g && g.priv ? (g.priv[e] || g.priv['2014'] || []) : [];
      p1.forEach(([n, ds, t]) => out.push({ n, d: ds, t }));
    }
    ((d.f[e] || {})[lv] || []).filter(([, ds]) => !/^Scegli il tuo (cammino|collegio|circolo|archetipo|giuramento|patrono)|^Scegli la tua (scuola|tradizione)/i.test(ds)).forEach(([n, ds]) => out.push({ n, d: ds }));
    const srd = d.srd && d.srd[e];
    const sub = (L.sub || cl.sub || '').toLowerCase();
    if (srd && sub && sub.includes(srd.chiave)) ((srd.f || {})[lv] || []).forEach(([n, ds]) => out.push({ n, d: ds, sub: true }));
    const dado = LIVELLI_DADI[cl.name];
    if (dado) {
      const prima = lv > 1 ? dado.val(lv - 1, e) : '';
      const ora = dado.val(lv, e);
      if (ora !== prima) out.push({ n: dado.nome + ' ' + ora, d: 'Il dado sale a ' + ora + '.', dado: true });
    }
    return out;
  }

  // Livello da incantatore per gli slot (multiclasse compresa; il warlock ha slot del patto a parte)
  function livIncantatore(lista) {
    const e = ed();
    let tot = 0, quanti = 0;
    lista.forEach(c => {
      const d = datiClasse(c.name); const lv = Number(c.lv) || 0;
      if (!d || !lv) return;
      if (d.mag === 'piena') { tot += lv; quanti++; }
      else if (d.mag === 'mezza') { tot += e === '2024' ? Math.ceil(lv / 2) : (lv >= 2 ? Math.floor(lv / 2) : 0); quanti++; }
    });
    // Con una sola classe a metà si usa la sua tabella (arrotonda per eccesso)
    if (quanti === 1) {
      const c = lista.find(x => (datiClasse(x.name) || {}).mag === 'mezza');
      if (c) { const lv = Number(c.lv) || 0; return e === '2024' ? Math.ceil(lv / 2) : (lv >= 2 ? Math.ceil(lv / 2) : 0); }
    }
    return tot;
  }
  function classiDopo() {
    const lista = classi().map(c => ({ ...c }));
    if (L.nuova) lista.push({ name: L.nuova, lv: 1 });
    else if (lista[L.ci]) lista[L.ci].lv = (Number(lista[L.ci].lv) || 0) + 1;
    return lista;
  }
  function slotDopo() {
    const li = livIncantatore(classiDopo());
    return li ? (SLOT_PIENI[Math.min(20, li)] || []) : null;
  }
  function slotPrima() {
    const li = livIncantatore(classi());
    return li ? (SLOT_PIENI[Math.min(20, li)] || []) : [];
  }

  // Quanti trucchetti e incantesimi in più
  function contiMagia() {
    const cl = scelta(); if (!cl) return null;
    const d = datiClasse(cl.name); if (!d || !d.mag) return null;
    const e = ed(), lv = nuovoLiv();
    const tr = d.trucchetti && d.trucchetti[e];
    const nTr = tr ? (lv === 1 ? tr[0] : tr.slice(1).filter(x => x === lv).length) : 0;
    const k = d.conosciuti && d.conosciuti[e];
    let nInc = 0, testo = '';
    if (Array.isArray(k)) nInc = lv === 1 ? k[0] : Math.max(0, k[lv - 1] - k[lv - 2]);
    else if (k === 'libro') { nInc = lv === 1 ? 6 : 2; testo = 'Aggiungi ' + nInc + ' incantesimi al libro.'; }
    else if (k === 'preparati') testo = 'Prepari ogni giorno ' + G_CAR_NOME(CARATT_INC[cl.name]) + ' + livello incantesimi dalla tua lista: non serve sceglierli ora.';
    else if (k === 'preparati-mezzi') testo = 'Prepari ogni giorno Carisma + metà livello incantesimi da paladino: non serve sceglierli ora.';
    // livello massimo degli incantesimi che puoi lanciare
    let maxLv = 0;
    if (d.mag === 'patto') maxLv = typeof pactMagicTable === 'function' ? Math.min(5, pactMagicTable(lv).lv) : 1;
    else {
      const lc = d.mag === 'piena' ? lv : (e === '2024' ? Math.ceil(lv / 2) : (lv >= 2 ? Math.ceil(lv / 2) : 0));
      maxLv = (SLOT_PIENI[Math.min(20, lc)] || []).length;
    }
    return { nTr, nInc, testo, maxLv };
  }
  const G_CAR_NOME = k => (CAR.find(c => c[0] === k) || [, 'la caratteristica'])[1];

  function elenco(classe, livelli) {
    const e = ed();
    const db = e === '2024' ? SRD24 : SRD14;
    const mappa = (typeof SPELL_CLASSI !== 'undefined' && SPELL_CLASSI) || {};
    const altra = e === '2024' ? '2014' : '2024';
    const gia = new Set([...(C.cn || []), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(l => C.sl[l] || [])].map(s => (s.n || '').toLowerCase()));
    return Object.entries(db)
      .filter(([k, v]) => livelli.includes(v.lv) && ((mappa[e] && mappa[e][k]) || (mappa[altra] && mappa[altra][k]) || []).includes(classe) && !gia.has((v.it || k).toLowerCase()))
      .map(([k, v]) => ({ k, ...v }))
      .sort((a, b) => a.lv - b.lv || a.it.localeCompare(b.it, 'it'));
  }
  function sceltaIncantesimi(titolo, arr, max, lista) {
    const box = h('div', { class: 'g-inc' });
    lista.forEach(sp => {
      const sel = arr.includes(sp.k);
      box.appendChild(h('details', { class: 'g-inc-voce' + (sel ? ' on' : '') }, [
        h('summary', null, [
          h('button', { type: 'button', class: 'g-inc-scegli', 'aria-pressed': sel ? 'true' : 'false', disabled: !sel && arr.length >= max, onclick: ev => { ev.preventDefault(); const i = arr.indexOf(sp.k); if (i >= 0) arr.splice(i, 1); else if (arr.length < max) arr.push(sp.k); disegna(); } }, [sel ? 'Scelto' : 'Scegli']),
          h('span', { class: 'g-inc-nome', text: sp.it + (sp.lv ? ' (' + sp.lv + '°)' : '') }),
          h('span', { class: 'g-inc-info', text: [sp.sc, sp.ra, (sp.du || '').startsWith('Concentrazione') ? 'concentrazione' : ''].filter(Boolean).join(' · ') }),
        ]),
        h('p', { text: sp.de }),
      ]));
    });
    return sez(titolo + ': ' + arr.length + ' di ' + max, [lista.length ? box : nota('Nessun incantesimo in elenco: aggiungilo poi a mano.')]);
  }

  // ── Disegno ──
  function disegna() {
    if (!radice) return;
    const scorri = radice.querySelector('.g-corpo')?.scrollTop || 0;
    radice.innerHTML = '';
    const corpo = h('div', { class: 'g-corpo' });
    const cl = scelta(), d = cl && datiClasse(cl.name), e = ed();
    const lvNuovo = cl ? nuovoLiv() : 0;
    const tot = totLiv() + 1;

    // Classe
    const elencoClassi = classi();
    const altre = Object.keys(LIVELLI).filter(n => !elencoClassi.some(c => c.name === n));
    corpo.appendChild(sez('In quale classe sali', [
      h('div', { class: 'g-chips' }, [
        ...elencoClassi.map((c, i) => chip(!L.nuova && L.ci === i, (c.customName || c.name) + ' ' + c.lv + ' → ' + ((Number(c.lv) || 0) + 1), () => { L.ci = i; L.nuova = ''; azzera(); disegna(); })),
      ]),
      h('label', { class: 'g-etichetta' }, ['Oppure prendi un livello in un\'altra classe (multiclasse)']),
      (() => {
        const s = h('select', { class: 'g-campo', onchange: ev => { L.nuova = ev.target.value; azzera(); disegna(); } }, [
          h('option', { value: '' }, ['—']), ...altre.map(n => h('option', { value: n }, [n]))]);
        s.value = L.nuova || '';
        return s;
      })(),
      L.nuova ? nota('Per il multiclasse servono almeno 13 nella caratteristica principale della classe nuova e di quella che hai già. Al 1° livello di una classe nuova prendi solo parte delle sue competenze: segnale poi a mano.') : null,
    ]));
    if (!cl || !d) {
      if (cl && !d) corpo.appendChild(nota('Questa classe non è nell\'elenco SRD: sali di livello a mano sulla scheda.'));
      return monta(corpo, scorri, false);
    }

    // Punti ferita
    const dv = d.dv, media = Math.floor(dv / 2) + 1, cm = mod(C.con), extra = pfExtra();
    const base = L.pfModo === 'tiro' ? (L.pfTiro || 0) : L.pfModo === 'mano' ? (L.pfMano || 0) : media;
    const pf = Math.max(1, base + cm + extra);
    corpo.appendChild(sez('Punti ferita', [
      h('div', { class: 'g-righe2' }, [
        scheda(L.pfModo === 'media', 'Media: ' + media, 'Il valore fisso del d' + dv + '.', () => { L.pfModo = 'media'; disegna(); }),
        scheda(L.pfModo === 'tiro', L.pfTiro ? 'Tirato: ' + L.pfTiro : 'Tira 1d' + dv, L.pfTiro ? 'Tocca di nuovo per ritirare.' : 'Lasci fare ai dadi.', () => { L.pfModo = 'tiro'; L.pfTiro = 1 + Math.floor(Math.random() * dv); disegna(); }),
        scheda(L.pfModo === 'mano', 'Ho tirato io', 'Scrivi il risultato del tuo dado.', () => { L.pfModo = 'mano'; disegna(); setTimeout(() => radice && radice.querySelector('.lv-dado')?.focus(), 0); }),
      ]),
      L.pfModo === 'mano' ? h('input', { class: 'g-campo lv-dado', type: 'number', min: '1', max: String(dv), inputmode: 'numeric', value: L.pfMano || '', placeholder: 'Il tuo d' + dv, 'aria-label': 'Risultato del d' + dv, onchange: ev => { const t = Math.round(Number(ev.target.value)); L.pfMano = t >= 1 && t <= dv ? t : 0; disegna(); } }) : null,
      L.pfModo === 'mano' && !L.pfMano ? nota('Scrivi quanto hai fatto col tuo d' + dv + ': poi aggiungo la Costituzione (' + (cm < 0 ? '−' + (-cm) : '+' + cm) + ').') : nota('Guadagni ' + pf + ' punti ferita: ' + base + ' ' + (cm < 0 ? '− ' + (-cm) : '+ ' + cm) + ' di Costituzione' + (extra ? ' + ' + extra + ' da tratti e talenti' : '') + '. Massimo da ' + (C.maxHp || 0) + ' a ' + ((C.maxHp || 0) + pf) + '.'),
    ]));

    // Sottoclasse
    const srd = d.srd && d.srd[e];
    if (lvNuovo === d.sotto[e] && !cl.sub) {
      corpo.appendChild(sez('Sottoclasse', [
        h('div', { class: 'g-chips' }, [
          srd ? chip(L.sub === srd.nome, srd.nome, () => { L.sub = srd.nome; L.subAltra = ''; disegna(); }) : null,
          chip(L.sub && (!srd || L.sub !== srd.nome), 'Un\'altra', () => { L.sub = L.subAltra || ' '; disegna(); }),
        ]),
        L.sub && (!srd || L.sub !== srd.nome) ? (() => {
          const i = h('input', { class: 'g-campo', type: 'text', value: L.subAltra || '', placeholder: 'Nome della sottoclasse', oninput: ev => { L.subAltra = ev.target.value; L.sub = ev.target.value || ' '; piede(); } });
          return i;
        })() : null,
        nota(srd ? 'Nelle regole libere (SRD) c\'è ' + srd.nome + ', con i suoi privilegi già pronti. Le altre sottoclassi le scrivi tu.' : 'Scrivi la sottoclasse e aggiungi i privilegi a mano.'),
      ]));
    }

    // Sottoclasse non delle regole libere: i suoi privilegi li scrive chi gioca
    const subLibera = subFuoriSrd();
    if (subLibera) corpo.appendChild(sez(subLibera === 'la tua sottoclasse' ? 'Privilegi della tua sottoclasse' : 'Privilegi di ' + subLibera, [
      nota('A questo livello la tua sottoclasse ti dà qualcosa di nuovo. Non è nelle regole libere: copia nome e testo dal tuo manuale, così li ritrovi nella scheda. Puoi anche lasciarli vuoti e scriverli dopo.'),
      ...L.privSub.map((p, i) => h('div', { class: 'lv-priv' }, [
        h('input', { class: 'g-campo', type: 'text', value: p.n, placeholder: 'Nome del privilegio', 'aria-label': 'Nome del privilegio', oninput: ev => { p.n = ev.target.value; } }),
        h('textarea', { class: 'g-campo', rows: '2', placeholder: 'Cosa fa (facoltativo)', 'aria-label': 'Cosa fa il privilegio', oninput: ev => { p.d = ev.target.value; } }, [p.d]),
      ])),
      h('button', { class: 'g-btn quieto', type: 'button', onclick: () => { L.privSub.push({ n: '', d: '' }); disegna(); } }, ['+ Un altro privilegio']),
    ]));

    // Privilegi nuovi
    const nov = novita();
    const pb = typeof profByLevel === 'function' ? profByLevel(tot) : 2;
    const pbPrima = typeof profByLevel === 'function' ? profByLevel(tot - 1) : 2;
    corpo.appendChild(sez('Cosa ottieni al ' + lvNuovo + '° livello da ' + cl.name.toLowerCase(), [
      nov.length ? h('ul', { class: 'g-tratti' }, nov.map(f => h('li', null, [h('strong', { text: f.n + '. ' }), f.d]))) : nota('Nessun privilegio nuovo a questo livello.'),
      (() => { const inc = incantesimiSottoclasse(cl.name, L.sub || cl.sub, e, lvNuovo); return inc.length ? nota('Incantesimi sempre preparati che si aggiungono da soli: ' + inc.map(x => x[0]).join(', ') + '.') : null; })(),
      pb !== pbPrima ? nota('Il bonus di competenza sale a +' + pb + '.') : null,
      (() => {
        const sd = slotDopo(), sp = slotPrima();
        if (!sd) return null;
        const diff = sd.map((n, i) => n - (sp[i] || 0)).map((n, i) => n > 0 ? n + ' di ' + (i + 1) + '°' : '').filter(Boolean);
        return diff.length ? nota('Slot incantesimo nuovi: ' + diff.join(', ') + '.') : null;
      })(),
    ]));

    // Aumento di caratteristica o talento
    const asi = (d.asi[e] || []).includes(lvNuovo);
    const dono = e === '2024' && lvNuovo === 19;
    if (asi || dono) {
      const figli = [];
      if (dono) figli.push(nota('Al 19° livello del 2024 prendi un Dono epico (o un altro talento per cui hai i requisiti).'));
      figli.push(h('div', { class: 'g-chips' }, [
        !dono ? chip(L.asi === '2', '+2 a una caratteristica', () => { L.asi = '2'; L.car = []; disegna(); }) : null,
        !dono ? chip(L.asi === '11', '+1 a due caratteristiche', () => { L.asi = '11'; L.car = []; disegna(); }) : null,
        chip(L.asi === 'talento', dono ? 'Dono epico o talento' : 'Un talento', () => { L.asi = 'talento'; L.car = []; disegna(); }),
      ]));
      if (L.asi === '2' || L.asi === '11') {
        const max = L.asi === '2' ? 1 : 2;
        figli.push(h('div', { class: 'g-chips' }, CAR.map(([k, n]) => {
          const val = Number(C[k]) || 10, sel = L.car.includes(k), pieno = val + (L.asi === '2' ? 2 : 1) > 20;
          return chip(sel, n + ' ' + val + (sel ? ' → ' + (val + (L.asi === '2' ? 2 : 1)) : ''), () => { const i = L.car.indexOf(k); if (i >= 0) L.car.splice(i, 1); else if (L.car.length < max) L.car.push(k); disegna(); }, (!sel && (L.car.length >= max || pieno)));
        })));
        figli.push(nota(L.car.includes('con') && mod((Number(C.con) || 10) + (L.asi === '2' ? 2 : 1)) > mod(C.con) ? 'Massimo 20. Il modificatore di Costituzione sale: guadagni anche 1 punto ferita per ogni livello.' : 'Massimo 20.'));
      }
      if (L.asi === 'talento') {
        const lista = (typeof FEATS_DB !== 'undefined' ? FEATS_DB : []).filter(f => f.ed === e);
        const s = h('select', { class: 'g-campo', onchange: ev => { L.talento = ev.target.value; disegna(); } }, [h('option', { value: '' }, ['Scegli un talento…']), ...lista.map(f => h('option', { value: f.name }, [f.name])), h('option', { value: '__altro' }, ['Un altro (lo scrivo io)'])]);
        s.value = L.talento || '';
        figli.push(s);
        if (L.talento === '__altro') figli.push(h('input', { class: 'g-campo', type: 'text', value: L.talentoAltro || '', placeholder: 'Nome del talento', oninput: ev => { L.talentoAltro = ev.target.value; piede(); } }));
        const f = lista.find(x => x.name === L.talento);
        if (f) figli.push(nota(f.desc));
        if (f && /(Aumenta|\+1 a)/i.test(f.desc)) figli.push(nota('Se il talento aumenta una caratteristica, segnalo poi nella scheda.'));
      }
      corpo.appendChild(sez(dono ? 'Dono epico' : 'Aumento dei punteggi di caratteristica', figli));
    }

    // Suppliche occulte e metamagia
    const sc = sceltePrivilegi();
    if (sc) corpo.appendChild(sez(sc.d.titolo + ': ' + L.opz.length + ' di ' + sc.n, [
      nota('Ne scegli ' + sc.n + (sc.n > 1 ? ' nuove' : ' nuova') + '. Quelle che hai già non compaiono.'),
      h('div', { class: 'g-righe2' }, sc.lista.map(([n, dd]) => scheda(L.opz.includes(n), n, dd, () => { const i = L.opz.indexOf(n); if (i >= 0) L.opz.splice(i, 1); else if (L.opz.length < sc.n) L.opz.push(n); disegna(); }))),
    ]));

    // Padronanza, maestria, nemico e terreno
    const nP = quante('padr');
    if (nP) {
      const gia = giaPadr(), filtro = (typeof G_ARMI_PADR !== 'undefined' && G_ARMI_PADR[cl.name]) || (() => true);
      corpo.appendChild(sez('Padronanza delle armi: ' + L.padr.length + ' di ' + nP, [nota(gia.length ? 'Ora hai: ' + gia.join(', ') + '. Aggiungine ' + nP + '.' : 'Aggiungi ' + nP + (nP > 1 ? ' armi.' : ' arma.')),
        h('div', { class: 'g-chips' }, G_ARMI.filter(a => filtro(a) && !gia.includes(a)).map(a => chip(L.padr.includes(a), a, () => { const i = L.padr.indexOf(a); if (i >= 0) L.padr.splice(i, 1); else if (L.padr.length < nP) L.padr.push(a); disegna(); })))]));
    }
    const nM = quante('maestria');
    if (nM) {
      const ab = Object.entries(C.sk || {}).filter(([k, s]) => s.p && !s.e).map(([k]) => k).sort();
      corpo.appendChild(sez('Maestria: ' + L.maestria.length + ' di ' + nM, [nota('Raddoppi il bonus di competenza in ' + nM + (nM > 1 ? ' abilità' : ' abilità') + ' in cui sei già competente.'),
        h('div', { class: 'g-chips' }, ab.map(a => chip(L.maestria.includes(a), G_NOME_ABILITA(a), () => { const i = L.maestria.indexOf(a); if (i >= 0) L.maestria.splice(i, 1); else if (L.maestria.length < nM) L.maestria.push(a); disegna(); })))]));
    }
    if (quante('nemico')) {
      const gia = giaNemici('Nemico prescelto: ');
      corpo.appendChild(sez('Un altro nemico prescelto', [h('div', { class: 'g-chips' }, NEMICI.filter(n => !gia.includes(n)).map(n => chip(L.nemico === n, n, () => { L.nemico = n; disegna(); })))]));
    }
    if (quante('terreno')) {
      const gia = giaNemici('Esploratore nato: ');
      corpo.appendChild(sez('Un altro terreno prescelto', [h('div', { class: 'g-chips' }, TERRENI.filter(n => !gia.includes(n)).map(n => chip(L.terreno === n, n, () => { L.terreno = n; disegna(); })))]));
    }

    // Incantesimi
    const m = contiMagia();
    if (m && (m.nTr || m.nInc || m.testo || (m.maxLv && sostituibili().length))) {
      if (m.testo) corpo.appendChild(sez('Incantesimi', [nota(m.testo)]));
      if (m.nTr) corpo.appendChild(sceltaIncantesimi('Trucchetti nuovi', L.tr, m.nTr, elenco(cl.name, [0])));
      const sost = sostituibili();
      if (sost.length && m.maxLv) {
        const s = h('select', { class: 'g-campo', 'aria-label': 'Incantesimo da sostituire', onchange: ev => { L.via = ev.target.value; if (!L.via && L.inc.length > m.nInc) L.inc.length = m.nInc; disegna(); } }, [h('option', { value: '' }, ['Nessuno, li tengo tutti']), ...sost.map(n => h('option', { value: n }, [n]))]);
        s.value = L.via || '';
        corpo.appendChild(sez('Sostituire un incantesimo (facoltativo)', [nota('Salendo di livello puoi dimenticare un incantesimo che conosci e sceglierne un altro al suo posto.'), s]));
      }
      const nIncTot = m.nInc + (L.via ? 1 : 0);
      if (nIncTot && m.maxLv) corpo.appendChild(sceltaIncantesimi('Incantesimi nuovi (fino al ' + m.maxLv + '° livello)', L.inc, nIncTot, elenco(cl.name, Array.from({ length: m.maxLv }, (_, i) => i + 1))));
    }

    monta(corpo, scorri, true);
  }

  // Altre scelte che arrivano salendo: livello di classe → quante
  const ALTRE = {
    padr: { Guerriero: { 2024: { 4: 1, 10: 1, 16: 1 } }, Barbaro: { 2024: { 4: 1, 10: 1 } } },
    maestria: { Ladro: { 2014: { 6: 2 }, 2024: { 6: 2 } }, Bardo: { 2014: { 3: 2, 10: 2 }, 2024: { 2: 2, 9: 2 } }, Ranger: { 2024: { 2: 1, 9: 2 } } },
    nemico: { Ranger: { 2014: { 6: 1, 14: 1 } } },
    terreno: { Ranger: { 2014: { 6: 1, 10: 1 } } },
  };
  const NEMICI = ['Aberrazioni', 'Bestie', 'Celestiali', 'Costrutti', 'Draghi', 'Elementali', 'Folletti', 'Giganti', 'Immondi', 'Melme', 'Mostruosità', 'Non morti', 'Vegetali', 'Due razze umanoidi'];
  const TERRENI = ['Artico', 'Costa', 'Deserto', 'Foresta', 'Montagna', 'Palude', 'Pianura', 'Sottosuolo'];
  function quante(tipo) { const cl = scelta(); return cl ? ((((ALTRE[tipo] || {})[cl.name] || {})[ed()] || {})[nuovoLiv()] || 0) : 0; }
  const giaPadr = () => { const f = (C.classFeatures || []).find(x => x.name === 'Padronanza delle armi'); const m = f && (f.desc || '').match(/di: ([^.]+)/); return m ? m[1].split(',').map(s => s.trim()) : []; };
  const giaNemici = p => (C.classFeatures || []).filter(f => f.name.startsWith(p)).map(f => f.name.slice(p.length));
  // Chi conosce gli incantesimi può sostituirne uno salendo di livello
  function sostituibili() {
    const cl = scelta(); if (!cl || L.nuova || !['Bardo', 'Ranger', 'Stregone', 'Warlock'].includes(cl.name)) return [];
    const d = datiClasse(cl.name); if (!d || !Array.isArray(d.conosciuti && d.conosciuti[ed()])) return [];
    const out = [];
    for (let l = 1; l <= 9; l++) (C.sl[l] || []).forEach(s => { if (!s.sempre && !s.dalLiv && (!s.fonte || s.fonte === 'Classe')) out.push(s.n); });
    return out;
  }

  // Il nome della sottoclasse se non è quella delle regole libere e a questo livello dà privilegi
  function subFuoriSrd() {
    const cl = scelta(); if (!cl) return '';
    const d = datiClasse(cl.name); if (!d) return '';
    const e = ed(), lv = nuovoLiv(), srd = d.srd && d.srd[e];
    const altra = !cl.sub && L.sub && (!srd || L.sub !== srd.nome); // ha scelto Un'altra, magari senza nome ancora
    const sub = ((L.sub || '').trim() || cl.sub || '').trim() || (altra ? 'la tua sottoclasse' : '');
    if (!sub || (srd && sub.toLowerCase().includes(srd.chiave) && !altra)) return '';
    const livelliSub = srd ? Object.keys(srd.f || {}).map(Number) : [];
    return (lv === d.sotto[e] || livelliSub.includes(lv)) ? sub : '';
  }

  // Quante suppliche o metamagie si scelgono a questo livello, e tra quali
  function sceltePrivilegi() {
    const cl = scelta(); if (!cl || typeof LIVELLI_SCELTE === 'undefined') return null;
    const d = LIVELLI_SCELTE[cl.name]; if (!d) return null;
    const e = ed(), lv = nuovoLiv(), n = (d.nuove[e] || {})[lv] || 0;
    if (!n) return null;
    const prese = (C.classFeatures || []).map(f => f.name);
    const lista = (d.opz[e] || []).filter(([nome, , min]) => lv >= (min || 1) && !prese.includes(d.prefisso + nome));
    return { d, n: Math.min(n, lista.length), lista };
  }

  function manca() {
    const cl = scelta(), d = cl && datiClasse(cl.name);
    if (!cl || !d) return 'Scegli la classe.';
    const e = ed(), lv = nuovoLiv();
    if (L.pfModo === 'mano' && !L.pfMano) return 'Scrivi il risultato del dado (da 1 a ' + d.dv + ').';
    if (lv === d.sotto[e] && !cl.sub && !(L.sub || '').trim()) return 'Scegli la sottoclasse.';
    const asi = (d.asi[e] || []).includes(lv) || (e === '2024' && lv === 19);
    if (asi) {
      if (!L.asi) return 'Scegli aumento o talento.';
      if (L.asi === '2' && L.car.length < 1) return 'Scegli la caratteristica.';
      if (L.asi === '11' && L.car.length < 2) return 'Scegli due caratteristiche.';
      if (L.asi === 'talento' && !(L.talento && (L.talento !== '__altro' || (L.talentoAltro || '').trim()))) return 'Scegli il talento.';
    }
    const nP = quante('padr'), nM = quante('maestria');
    if (nP && L.padr.length < nP) return 'Scegli le armi per la padronanza (' + L.padr.length + '/' + nP + ').';
    if (nM && L.maestria.length < Math.min(nM, Object.values(C.sk || {}).filter(s => s.p && !s.e).length)) return 'Scegli le abilità per la maestria (' + L.maestria.length + '/' + nM + ').';
    if (quante('nemico') && !L.nemico) return 'Scegli il nemico prescelto.';
    if (quante('terreno') && !L.terreno) return 'Scegli il terreno prescelto.';
    if (L.via && L.inc.length < (contiMagia() || {}).nInc + 1) return 'Scegli l\'incantesimo che prende il posto di ' + L.via + '.';
    const sc = sceltePrivilegi();
    if (sc && L.opz.length < sc.n) return 'Scegli ' + sc.d.titolo.toLowerCase() + ' (' + L.opz.length + '/' + sc.n + ').';
    return '';
  }

  // Aggiorna solo il piede (scrivendo nei campi non si ridisegna, per non perdere il cursore)
  function piede() {
    if (!radice) return;
    const m = manca(), s = radice.querySelector('.g-manca'), bt = radice.querySelector('.g-piede .g-btn.azione');
    if (s) s.textContent = m; if (bt) bt.disabled = !!m;
  }
  function monta(corpo, scorri, pronto) {
    const m = pronto ? manca() : 'Scegli la classe.';
    const cl = scelta();
    radice.appendChild(h('div', { class: 'g-finestra', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'lv-titolo', tabindex: '-1' }, [
      h('header', { class: 'g-testa' }, [
        h('div', { class: 'g-testa-riga' }, [
          h('span', { class: 'g-passo', text: (C.name || 'Il personaggio') + ' · livello ' + totLiv() + ' → ' + (totLiv() + 1) }),
          h('button', { class: 'g-esci', type: 'button', onclick: chiudi }, ['Annulla']),
        ]),
        h('h2', { id: 'lv-titolo', text: 'Sali di livello' }),
      ]),
      corpo,
      h('footer', { class: 'g-piede' }, [
        h('span', { class: 'g-manca', role: 'status', text: m }),
        h('button', { class: 'g-btn azione', type: 'button', disabled: !!m, onclick: applica }, [cl ? 'Sali al ' + (totLiv() + 1) + '° livello' : 'Sali di livello']),
      ]),
    ]));
    const c = radice.querySelector('.g-corpo'); if (c) c.scrollTop = scorri;
  }

  // ── Scrive nella scheda ──
  function applica() {
    if (manca()) return;
    const e = ed(), cl = scelta(), d = datiClasse(cl.name);
    const nuovi = novita(), extraPf = pfExtra(), sd = slotDopo(), sc = sceltePrivilegi(), nP = quante('padr'), nM = quante('maestria'), vuoleNem = quante('nemico'), vuoleTer = quante('terreno'); // prima di toccare la scheda
    if (typeof snapshot === 'function') try { snapshot(); } catch (er) {}
    // Com'era prima: serve a "Torna al livello precedente"
    const prima = { quando: Date.now(), daLv: totLiv() + 1, classe: cl.name };
    CAMPI_LIV.forEach(k => { prima[k] = C[k] === undefined ? null : JSON.parse(JSON.stringify(C[k])); });
    C._livelli = [...(C._livelli || []), prima].slice(-5);
    if (!C.classes || !C.classes.length) C.classes = classi().map(c => ({ ...c }));
    let idx = L.ci;
    if (L.nuova) {
      C.classes.push({ name: L.nuova, sub: '', lv: 1, hdType: '1d' + d.dv, hdUsed: 0 });
      idx = C.classes.length - 1;
      if (L.nuova === 'Druido') C.showWildshape = true;
    } else C.classes[idx].lv = (Number(C.classes[idx].lv) || 0) + 1;
    const lv = C.classes[idx].lv;
    if ((L.sub || '').trim() && !C.classes[idx].sub) C.classes[idx].sub = L.sub.trim();
    if (idx === 0) { C.cls = C.classes[0].name; C.sub = C.classes[0].sub || ''; }
    C.lv = C.classes.reduce((t, c) => t + (Number(c.lv) || 0), 0);
    if (!C.profManual && typeof profByLevel === 'function') C.prof = profByLevel(C.lv);
    // Punti ferita
    const media = Math.floor(d.dv / 2) + 1;
    const pf = Math.max(1, (L.pfModo === 'tiro' ? L.pfTiro || media : L.pfModo === 'mano' ? L.pfMano : media) + mod(C.con) + extraPf);
    C.maxHp = (Number(C.maxHp) || 0) + pf;
    C.hp = (Number(C.hp) || 0) + pf;
    // Privilegi (sostituisce quelli con lo stesso nome: "Attacco extra (2)" e simili restano distinti)
    if (!C.classFeatures) C.classFeatures = [];
    nuovi.forEach(f => {
      if (f.dado) {
        const vecchio = C.classFeatures.find(x => x.tag === cl.name && x.name.startsWith(f.n.split(' ').slice(0, -1).join(' ')) && /\dd\d/.test(x.name));
        if (vecchio) { vecchio.name = f.n; vecchio.desc = f.d; return; }
      }
      if (C.classFeatures.some(x => x.name === f.n && x.tag === cl.name)) return;
      C.classFeatures.push({ name: f.n, desc: f.d, actionType: f.t || tipoAzione(f.d), tag: cl.name });
    });
    if (sc) L.opz.forEach(n => { const o = sc.lista.find(x => x[0] === n); C.classFeatures.push({ name: sc.d.prefisso + n, desc: o ? o[1] : '', actionType: tipoAzione(o ? o[1] : ''), tag: cl.name }); });
    if (nP && L.padr.length) {
      let f = C.classFeatures.find(x => x.name === 'Padronanza delle armi');
      const tutte = [...giaPadr(), ...L.padr];
      if (!f) { f = { name: 'Padronanza delle armi', actionType: 'Passiva', tag: cl.name }; C.classFeatures.push(f); }
      f.desc = 'Usi la proprietà di padronanza di: ' + tutte.join(', ') + '.';
    }
    if (nM) L.maestria.forEach(a => { if (C.sk[a]) C.sk[a].e = true; });
    if (vuoleNem && L.nemico) C.classFeatures.push({ name: 'Nemico prescelto: ' + L.nemico, desc: 'Vantaggio alle prove di Saggezza (Sopravvivenza) per seguirne le tracce e alle prove di Intelligenza per ricordare informazioni su di loro.', actionType: 'Passiva', tag: cl.name });
    if (vuoleTer && L.terreno) C.classFeatures.push({ name: 'Esploratore nato: ' + L.terreno, desc: 'Nel terreno prescelto viaggi meglio, non ti perdi e trovi il doppio del cibo.', actionType: 'Passiva', tag: cl.name });
    if (L.via) for (let k = 1; k <= 9; k++) { const arr = C.sl[k] || []; const i = arr.findIndex(s => s.n === L.via); if (i >= 0) { arr.splice(i, 1); break; } }
    L.privSub.filter(p => (p.n || '').trim()).forEach(p => C.classFeatures.push({ name: p.n.trim(), desc: (p.d || '').trim(), actionType: tipoAzione(p.d || ''), tag: cl.name, sub: true }));
    // Aumento o talento
    const conPrima = mod(C.con);
    if (L.asi === '2' || L.asi === '11') L.car.forEach(k => { C[k] = Math.min(20, (Number(C[k]) || 10) + (L.asi === '2' ? 2 : 1)); });
    // Se sale il modificatore di Costituzione, crescono i PF di tutti i livelli
    const dCon = mod(C.con) - conPrima;
    if (dCon) { C.maxHp += dCon * C.lv; C.hp += dCon * C.lv; }
    if (L.asi === 'talento') {
      const nome = L.talento === '__altro' ? (L.talentoAltro || '').trim() : L.talento;
      const f = (typeof FEATS_DB !== 'undefined' ? FEATS_DB : []).find(x => x.name === nome && x.ed === e);
      if (!C.selectedFeats) C.selectedFeats = [];
      C.selectedFeats.push({ name: nome, desc: f ? f.desc : '', ed: e, actionType: 'Passiva' });
    }
    // Slot
    if (sd) for (let l = 1; l <= 9; l++) {
      const m = sd[l - 1] || 0;
      if (!C.ss[l]) C.ss[l] = { m: 0, u: 0 };
      C.ss[l].m = m; if (C.ss[l].u > m) C.ss[l].u = m;
    }
    if (d.mag && !C.sca) C.sca = CARATT_INC[cl.name];
    // Incantesimi
    const db = e === '2024' ? SRD24 : SRD14;
    L.tr.forEach(k => { C.cn.push({ n: (db[k] || {}).it || k }); });
    L.inc.forEach(k => { const v = db[k] || {}; const l = v.lv || 1; (C.sl[l] = C.sl[l] || []).push({ n: v.it || k, pr: true }); });
    // Incantesimi sempre preparati della sottoclasse
    const subOra = C.classes[idx].sub;
    incantesimiSottoclasse(cl.name, subOra, e, lv).forEach(([n, l]) => {
      const nome = (typeof nomeIncantesimo === 'function' && nomeIncantesimo(n, e)) || n;
      const arr = (C.sl[l] = C.sl[l] || []);
      const gia = arr.find(x => (x.n || '').toLowerCase() === nome.toLowerCase());
      if (gia) { gia.pr = true; gia.sempre = true; } else arr.push({ n: nome, pr: true, sempre: true, fonte: 'Sottoclasse', da: subOra });
    });
    // I dadi vita nuovi sono disponibili
    if (typeof saveNow === 'function') saveNow(); else save();
    chiudi();
    render();
    if (typeof toast === 'function') toast((C.name || 'Il personaggio') + ' è al ' + C.lv + '° livello');
  }
  function tipoAzione(d) {
    if (/^Azione bonus|Azione bonus:/i.test(d)) return 'Azione Bonus';
    if (/^Reazione|Reazione:/i.test(d)) return 'Reazione';
    if (/^Azione[ :]/i.test(d)) return 'Azione';
    if (/riposo|usi|una volta/i.test(d)) return 'Risorsa';
    return 'Passiva';
  }

  function azzera() { L.pfModo = 'media'; L.pfTiro = 0; L.pfMano = 0; L.sub = ''; L.subAltra = ''; L.asi = ''; L.car = []; L.talento = ''; L.talentoAltro = ''; L.tr = []; L.inc = []; L.opz = []; L.padr = []; L.maestria = []; L.nemico = ''; L.terreno = ''; L.via = ''; L.privSub = [{ n: '', d: '' }]; }
  function tasti(ev) { if (ev.key === 'Escape' && radice) chiudi(); }
  function chiudi() {
    if (radice) { radice.remove(); radice = null; }
    document.documentElement.classList.remove('g-aperta');
    document.removeEventListener('keydown', tasti);
  }
  function apri() {
    if (totLiv() >= 20) { if (typeof toast === 'function') toast('Il personaggio è già al 20° livello'); return; }
    L = { ci: 0, nuova: classi().length ? '' : 'Guerriero' };
    azzera();
    radice = h('div', { class: 'g-velo' });
    document.body.appendChild(radice);
    document.documentElement.classList.add('g-aperta');
    document.addEventListener('keydown', tasti);
    disegna();
    radice.querySelector('.g-finestra')?.focus();
  }
  // Pulsante da mettere nella tessera della classe
  // I campi che salire di livello cambia (il resto della scheda non si tocca tornando indietro)
  const CAMPI_LIV = ['classes', 'cls', 'sub', 'lv', 'prof', 'maxHp', 'classFeatures', 'selectedFeats', 'sk', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'ss', 'sl', 'cn', 'sca', 'showWildshape'];
  function ultimo() { const u = (C._livelli || [])[(C._livelli || []).length - 1]; return u && u.daLv === (Number(C.lv) || 0) ? u : null; }
  function indietro() {
    const u = ultimo(); if (!u) return;
    radice = h('div', { class: 'g-velo' });
    const fine = () => {
      const guadagnati = (Number(C.maxHp) || 0) - (Number(u.maxHp) || 0);
      CAMPI_LIV.forEach(k => { if (u[k] === null) delete C[k]; else C[k] = u[k]; });
      C.hp = Math.max(0, Math.min(Number(C.maxHp) || 0, (Number(C.hp) || 0) - guadagnati));
      C._livelli = C._livelli.slice(0, -1);
      if (typeof saveNow === 'function') saveNow(); else save();
      chiudi(); render();
    };
    radice.appendChild(h('div', { class: 'g-finestra rp-finestra', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'lv-indietro' }, [
      h('header', { class: 'g-testa' }, [
        h('div', { class: 'g-testa-riga' }, [h('span', { class: 'g-passo', text: (C.name || 'Il personaggio') + ' · livello ' + C.lv + ' → ' + (C.lv - 1) }), h('button', { class: 'g-esci', type: 'button', onclick: chiudi }, ['Annulla'])]),
        h('h2', { id: 'lv-indietro', text: 'Torna al livello ' + (C.lv - 1) }),
      ]),
      h('div', { class: 'g-corpo' }, [sez('Cosa succede', [
        nota('La scheda torna com\'era prima di salire al ' + C.lv + '° livello da ' + String(u.classe).toLowerCase() + ': classi, punti ferita massimi, privilegi, caratteristiche, talenti, abilità, slot e incantesimi.'),
        nota('Il resto resta come adesso: oggetti, monete, note, condizioni e i danni che hai preso.'),
      ])]),
      h('footer', { class: 'g-piede' }, [h('span', { class: 'g-manca' }), h('button', { class: 'g-btn azione', type: 'button', onclick: fine }, ['Torna al livello ' + (C.lv - 1)])]),
    ]));
    document.body.appendChild(radice);
    document.documentElement.classList.add('g-aperta');
    document.addEventListener('keydown', tasti);
  }
  function pulsanteIndietro() {
    if (!ultimo()) return null;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sm ghost'; b.textContent = 'Torna al livello ' + (C.lv - 1);
    b.addEventListener('click', indietro);
    return b;
  }
  function pulsante() {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sm gold'; b.textContent = 'Sali di livello';
    b.addEventListener('click', apri);
    return b;
  }
  return { apri, pulsante, pulsanteIndietro, indietro };
})();
