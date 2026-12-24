/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// CREAZIONE GUIDATA DEL PERSONAGGIO (livello 1)
// Una finestra a passi sopra la scheda. I passi compaiono solo se
// servono (una classe che sceglie la sottoclasse al 1° livello, una
// specie con lignaggi, un talento che dà abilità o incantesimi…).
// Lo stato resta in localStorage ('ph-guida'): si può uscire e
// riprendere. Alla fine scrive tutto nella scheda (C), attrezzatura
// compresa: armi, armature, oggetti e monete ognuno al suo posto.
// ══════════════════════════════════════════════════════════════

const Guida = (() => {
  const CHIAVE = 'ph-guida';
  let G = null;          // le scelte
  let radice = null;     // l'elemento della finestra

  const nuovo = () => ({
    // L'edizione dell'ultimo personaggio fatto con la guida (la prima volta 2024)
    ed: localStorage.getItem('ph-ultima-edizione') || '2024', passo: 0, nome: '',
    classe: '', sotto: '', stile: '', ordine: '', supplica: '', padr: [], nemico: '', terreno: '', drago: '',
    specie: '', sottoSp: '', gigante: '',
    bg: '', talento: '', talentoBg: '', listaIniz: 'Mago',
    metodo: 'pb', base: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }, serie: {}, tiri: [], tiriAss: {}, mano: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    bonusScelti: {},
    abClasse: [], abSpecie: [], abBg: [], abTalento: [], maestria: [],
    trucchetti: [], inc1: [], trSpecie: [], trIniz: [], incIniz: [],
    kit: 'A', oroTirato: 0, kitBg: 'A', lingue: [],
    allin: '', aspetto: '', storia: '', tratti: '', ideali: '', legami: '', difetti: '',
  });
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(G)); } catch (e) {} };
  const carica = () => { try { const s = localStorage.getItem(CHIAVE); if (s) return { ...nuovo(), ...JSON.parse(s) }; } catch (e) {} return null; };

  // ── Letture ──
  const perEd = x => (x && typeof x === 'object' && !Array.isArray(x) && ('2014' in x || '2024' in x)) ? x[G.ed] : x;
  const cls = () => G_CLASSI[G.classe] || null;
  // Incantesimi innati per specie o lignaggio: [nome, livello dell'incantesimo, dal livello del personaggio]
  const INC_SPECIE = {
    2014: {
      'Tiefling': [['Taumaturgia', 0, 1], ['Intimorire infernale', 1, 3], ['Oscurità', 2, 5]],
    },
    2024: {
      'Aasimar': [['Luce', 0, 1]],
      'Alto elfo': [['Prestidigitazione', 0, 1], ['Individuazione del magico', 1, 3], ['Passo velato', 2, 5]],
      'Drow': [['Luci danzanti', 0, 1], ['Luminescenza', 1, 3], ['Oscurità', 2, 5]],
      'Elfo silvano': [['Artificio druidico', 0, 1], ['Passo veloce', 1, 3], ['Passare senza tracce', 2, 5]],
      'Gnomo delle foreste': [['Illusione minore', 0, 1], ['Parlare con gli animali', 1, 1]],
      'Gnomo delle rocce': [['Riparare', 0, 1], ['Prestidigitazione', 0, 1]],
      'Abissale': [['Taumaturgia', 0, 1], ['Spruzzo velenoso', 0, 1], ['Raggio di infermità', 1, 3], ['Blocca persone', 2, 5]],
      'Ctonio': [['Taumaturgia', 0, 1], ['Tocco gelido', 0, 1], ['Vita falsata', 1, 3], ['Raggio di indebolimento', 2, 5]],
      'Infernale': [['Taumaturgia', 0, 1], ['Dardo di fuoco', 0, 1], ['Intimorire infernale', 1, 3], ['Oscurità', 2, 5]],
    },
  };
  const specie = () => (G_SPECIE[G.ed] || []).find(s => s.n === G.specie) || null;
  const sottoSp = () => { const s = specie(); return s && s.sotto ? s.sotto.find(x => x.n === G.sottoSp) || null : null; };
  const bg = () => (G_BACKGROUND[G.ed] || []).find(b => b.n === G.bg) || null;
  const inc = () => { const c = cls(); return c && c.inc ? (c.inc[G.ed] ? { car: c.inc.car, ...c.inc[G.ed] } : null) : null; };
  const mod = v => Math.floor((v - 10) / 2);
  const metri = ft => (Math.round(ft * 0.3 * 10) / 10).toLocaleString('it-IT') + ' m';
  const segno = n => (n >= 0 ? '+' : '') + n;

  function talenti() {        // talenti delle origini/variante presi
    const t = [];
    const b = bg();
    if (G.ed === '2024' && b) { if (b.tal) t.push(b.tal); else if (G.talentoBg) t.push(G.talentoBg); }
    const s = specie();
    if (s && s.talento && G.talento) t.push(G.talento);
    return t;
  }
  const haIniziato = () => G.ed === '2024' && talenti().includes('Iniziato alla Magia');
  const listaIniziato = () => { const b = bg(); return (b && b.tal === 'Iniziato alla Magia' && b.lista) ? b.lista : G.listaIniz; };

  function baseCar(k) {
    if (G.metodo === 'pb') return G.base[k];
    if (G.metodo === 'serie') return G.serie[k] || 0;
    if (G.metodo === 'tiri') { const i = G.tiriAss[k]; return i != null && G.tiri[i] != null ? G.tiri[i] : 0; }
    return Number(G.mano[k]) || 0;
  }
  function bonusFisso(k) {
    if (G.ed !== '2014') return 0;
    const s = specie(), so = sottoSp();
    return ((s && s.bonus && s.bonus[k]) || 0) + ((so && so.bonus && so.bonus[k]) || 0);
  }
  const bonus = k => bonusFisso(k) + (Number(G.bonusScelti[k]) || 0);
  const totale = k => baseCar(k) + bonus(k);

  // Le caratteristiche dove si può mettere un bonus a scelta, e quanti
  function regoleBonus() {
    if (G.ed === '2014') {
      const s = specie();
      if (s && s.scegliBonus) return { tipo: '2014', n: s.scegliBonus.n, val: s.scegliBonus.val, ammesse: G_CAR.map(c => c.k).filter(k => !(s.scegliBonus.escludi || []).includes(k)) };
      return null;
    }
    const b = bg();
    if (!b) return null;
    return { tipo: '2024', ammesse: b.car || G_CAR.map(c => c.k), libero: !b.car };
  }
  function bonusValido() {
    const r = regoleBonus();
    if (!r) return true;
    const v = Object.entries(G.bonusScelti).filter(([, x]) => Number(x) > 0);
    if (v.some(([k]) => !r.ammesse.includes(k))) return false;
    if (r.tipo === '2014') return v.length === r.n && v.every(([, x]) => Number(x) === r.val);
    const val = v.map(([, x]) => Number(x)).sort().join(',');
    if (r.libero) return val === '1,2' || val === '1,1,1';
    return val === '1,2' || val === '1,1,1';
  }

  // ── Abilità ──
  function abFisse() {
    const out = {};
    const b = bg(); if (b) b.ab.forEach(a => out[a] = 'Background');
    const s = specie(); if (s && s.abFisse) s.abFisse.forEach(a => out[a] = s.n);
    return out;
  }
  function abTutte() {
    const s = new Set(Object.keys(abFisse()));
    [...G.abClasse, ...G.abSpecie, ...G.abBg, ...G.abTalento].forEach(a => s.add(a));
    return s;
  }
  const nAbTalento = () => G.ed === '2024' && talenti().includes('Competente') ? 3 : 0;

  // ── Incantesimi ──
  function elencoIncantesimi(classe, livello) {
    const db = G.ed === '2024' ? SRD24 : SRD14;
    const mappa = (typeof SPELL_CLASSI !== 'undefined' && SPELL_CLASSI) || {};
    const altra = G.ed === '2024' ? '2014' : '2024';
    return Object.entries(db)
      .filter(([k, v]) => v.lv === livello && ((mappa[G.ed] && mappa[G.ed][k]) || (mappa[altra] && mappa[altra][k]) || []).includes(classe))
      .map(([k, v]) => ({ k, ...v }))
      .sort((a, b) => a.it.localeCompare(b.it, 'it'));
  }
  function contiIncantesimi() {
    const i = inc();
    if (!i) return null;
    const c = cls();
    let tr = i.tr || 0;
    const ord = c.ordine && c.ordine[G.ed] ? c.ordine[G.ed].opz.find(o => o.n === G.ordine) : null;
    if (ord && ord.trExtra) tr += ord.trExtra;
    let lv1 = i.lv1;
    if (lv1 === 'mod+1') lv1 = Math.max(1, mod(totale(i.car)) + 1);
    return { tr, lv1 };
  }
  const serveTrSpecie = () => { const so = sottoSp(); return G.ed === '2014' && so && so.trMago ? so.trMago : 0; };

  // ── I passi: solo quelli che servono ──
  function passi() {
    const c = cls(), s = specie();
    const P = [{ id: 'inizio', t: 'Iniziamo' }, { id: 'classe', t: 'Classe' }];
    if (c && (perEd(c.sottoclasse) || c.stile || (c.ordine && c.ordine[G.ed]) || (c.suppliche && c.suppliche[G.ed]) || (c.padr && c.padr[G.ed]) || (c.ranger2014 && G.ed === '2014')))
      P.push({ id: 'sceltaClasse', t: 'Scelte di ' + G.classe });
    P.push({ id: 'specie', t: G.ed === '2014' ? 'Razza' : 'Specie' });
    if (s && (s.sotto || s.drago || s.gigante)) P.push({ id: 'sceltaSpecie', t: 'Scelte di ' + s.n });
    P.push({ id: 'background', t: 'Background' });
    if ((G.ed === '2024' && bg()) || (s && s.talento)) P.push({ id: 'talento', t: 'Talento' });
    P.push({ id: 'caratteristiche', t: 'Caratteristiche' });
    P.push({ id: 'abilita', t: 'Abilità' });
    if (c && c.maestria) P.push({ id: 'maestria', t: 'Maestria' });
    if (inc() || serveTrSpecie() || haIniziato()) P.push({ id: 'incantesimi', t: 'Incantesimi' });
    P.push({ id: 'attrezzatura', t: 'Attrezzatura' });
    P.push({ id: 'dettagli', t: 'Dettagli' });
    P.push({ id: 'riepilogo', t: 'Riepilogo' });
    return P;
  }

  // Cosa manca per andare avanti (testo vuoto = tutto a posto)
  function manca(id) {
    const c = cls(), s = specie();
    switch (id) {
      case 'classe': return G.classe ? '' : 'Scegli una classe.';
      case 'sceltaClasse': {
        const sc = perEd(c.sottoclasse); if (sc && !G.sotto) return 'Scegli: ' + sc.nome.toLowerCase() + '.';
        if (sc && G.sotto === 'Discendenza draconica' && !G.drago) return 'Scegli l\'antenato draconico.';
        if (c.stile && !G.stile) return 'Scegli uno stile di combattimento.';
        if (c.ordine && c.ordine[G.ed] && !G.ordine) return 'Scegli: ' + c.ordine[G.ed].nome.toLowerCase() + '.';
        if (c.suppliche && c.suppliche[G.ed] && !G.supplica) return 'Scegli una supplica occulta.';
        const n = c.padr && c.padr[G.ed]; if (n && G.padr.length !== n) return 'Scegli ' + n + ' armi per la padronanza (' + G.padr.length + '/' + n + ').';
        return '';
      }
      case 'specie': return G.specie ? '' : 'Scegli ' + (G.ed === '2014' ? 'una razza.' : 'una specie.');
      case 'sceltaSpecie':
        if (s.sotto && !G.sottoSp) return 'Scegli ' + (G.ed === '2014' ? 'la sottorazza.' : 'il lignaggio.');
        if (s.drago && !G.drago) return 'Scegli l\'antenato draconico.';
        if (s.gigante && !G.gigante) return 'Scegli l\'antenato gigante.';
        return '';
      case 'background': return G.bg ? '' : 'Scegli un background.';
      case 'talento': {
        const b = bg();
        if (G.ed === '2024' && b && !b.tal && !G.talentoBg) return 'Scegli il talento del background.';
        if (s && s.talento && !G.talento) return 'Scegli il talento della specie.';
        return '';
      }
      case 'caratteristiche': {
        if (G.metodo === 'pb') { const sp = Object.values(G.base).reduce((a, v) => a + G_COSTO_PB[v], 0); if (sp > 27) return 'Hai speso più di 27 punti.'; }
        if (G.metodo === 'serie' && G_CAR.some(c2 => !G.serie[c2.k])) return 'Assegna tutti i valori della serie.';
        if (G.metodo === 'tiri' && G_CAR.some(c2 => G.tiriAss[c2.k] == null)) return G.tiri.length < 6 ? 'Tira i dadi.' : 'Assegna tutti i risultati.';
        if (!bonusValido()) return G.ed === '2014' ? 'Completa i bonus a scelta della tua razza.' : 'Distribuisci i bonus del background: +2 e +1, oppure +1 a tre caratteristiche.';
        return '';
      }
      case 'abilita': {
        if (G.abClasse.length !== perEd(c.nAb)) return 'Scegli ' + perEd(c.nAb) + ' abilità della classe.';
        if (s && s.abScelte && G.abSpecie.length !== s.abScelte.n) return 'Scegli le abilità della specie.';
        const b = bg(); if (b && b.scegli && G.abBg.length !== b.scegli) return 'Scegli le abilità del background.';
        if (nAbTalento() && G.abTalento.length !== nAbTalento()) return 'Scegli le abilità del talento Competente.';
        return '';
      }
      case 'maestria': return G.maestria.length === c.maestria ? '' : 'Scegli ' + c.maestria + ' abilità per la maestria.';
      case 'incantesimi': {
        const n = contiIncantesimi();
        if (n && G.trucchetti.length !== n.tr) return 'Scegli ' + n.tr + ' trucchetti.';
        if (n && G.inc1.length !== n.lv1) return 'Scegli ' + n.lv1 + ' incantesimi di 1° livello.';
        if (serveTrSpecie() && G.trSpecie.length !== 1) return 'Scegli il trucchetto da mago della tua razza.';
        if (haIniziato() && (G.trIniz.length !== 2 || G.incIniz.length !== 1)) return 'Completa gli incantesimi di Iniziato alla magia.';
        return '';
      }
      default: return '';
    }
  }

  // ── Disegno ──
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
  const ridisegna = () => { salva(); disegna(); };
  function scheda(sel, titolo, sotto, onclick, extra) {
    return h('button', { class: 'g-scelta' + (sel ? ' on' : ''), type: 'button', 'aria-pressed': sel ? 'true' : 'false', onclick }, [
      h('span', { class: 'g-scelta-t', text: titolo }), sotto ? h('span', { class: 'g-scelta-s', text: sotto }) : null, extra || null]);
  }
  const chip = (sel, testo, onclick, dis, titolo) => h('button', { class: 'g-chip' + (sel ? ' on' : ''), type: 'button', 'aria-pressed': sel ? 'true' : 'false', disabled: dis, title: titolo, onclick }, [testo]);
  const nota = t => h('p', { class: 'g-nota', text: t });
  const sez = (t, figli) => h('section', { class: 'g-sez' }, [h('h3', { text: t }), ...figli]);
  function alterna(arr, v, max) {
    const i = arr.indexOf(v);
    if (i >= 0) arr.splice(i, 1); else { if (max === 1) arr.length = 0; if (arr.length < max) arr.push(v); }
  }

  function riassunto() {
    const c = cls(), s = specie(), so = sottoSp();
    const pezzi = [];
    if (G.classe) pezzi.push(G.classe + ' 1');
    if (s) pezzi.push(so ? so.n : s.n);
    if (G.bg) pezzi.push(G.bg);
    if (c) {
      const pf = c.dv + mod(totale('con')) + ((s && s.pfLiv) || 0) + ((so && so.pfLiv) || 0);
      pezzi.push('PF ' + Math.max(1, pf));
      pezzi.push('CA ' + caStimata());
    }
    return pezzi.join(' · ') || 'Edizione ' + G.ed;
  }
  function caStimata() {
    const c = cls(); if (!c) return 10;
    const d = mod(totale('dex'));
    if (c.ca) return 10 + d + mod(totale(c.ca));
    const k = perEd(c.kit);
    if (G.kit === 'A' && k && k.armatura) {
      const a = (typeof ARMOR_DB !== 'undefined' ? ARMOR_DB : []).find(x => x.name === k.armatura);
      let v = a ? (a.type === 'heavy' ? a.ca : a.type === 'medium' ? a.ca + Math.min(d, 2) : a.ca + d) : 10 + d;
      if (k.scudo) v += 2;
      if (G.stile === 'Difesa') v += 1;
      return v;
    }
    return 10 + d;
  }

  function disegna() {
    if (!radice) return;
    const P = passi();
    if (G.passo >= P.length) G.passo = P.length - 1;
    const p = P[G.passo];
    radice.innerHTML = '';
    const corpo = h('div', { class: 'g-corpo' });
    const disegnatori = { inizio: pInizio, classe: pClasse, sceltaClasse: pSceltaClasse, specie: pSpecie, sceltaSpecie: pSceltaSpecie, background: pBackground, talento: pTalento, caratteristiche: pCaratteristiche, abilita: pAbilita, maestria: pMaestria, incantesimi: pIncantesimi, attrezzatura: pAttrezzatura, dettagli: pDettagli, riepilogo: pRiepilogo };
    disegnatori[p.id](corpo);
    const m = manca(p.id);
    const ultimo = G.passo === P.length - 1;
    radice.appendChild(h('div', { class: 'g-finestra', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'g-titolo' }, [
      h('header', { class: 'g-testa' }, [
        h('div', { class: 'g-testa-riga' }, [
          h('span', { class: 'g-passo', text: 'Passo ' + (G.passo + 1) + ' di ' + P.length }),
          h('button', { class: 'g-esci', type: 'button', onclick: chiediUscita }, ['Esci']),
        ]),
        h('h2', { id: 'g-titolo', text: p.t }),
        h('div', { class: 'g-punti', 'aria-hidden': 'true' }, P.map((x, i) => h('span', { class: i < G.passo ? 'fatto' : i === G.passo ? 'qui' : '' }))),
        h('p', { class: 'g-riassunto', text: riassunto() }),
      ]),
      corpo,
      h('footer', { class: 'g-piede' }, [
        h('button', { class: 'g-btn quieto', type: 'button', disabled: G.passo === 0, onclick: () => { G.passo--; ridisegna(); corpoSu(); } }, ['Indietro']),
        h('span', { class: 'g-manca', role: 'status', text: m }),
        ultimo
          ? h('button', { class: 'g-btn azione', type: 'button', onclick: crea }, ['Crea la scheda'])
          : h('button', { class: 'g-btn azione', type: 'button', disabled: !!m, onclick: () => { G.passo++; ridisegna(); corpoSu(); } }, ['Avanti']),
      ]),
    ]));
  }
  const corpoSu = () => { const c = radice && radice.querySelector('.g-corpo'); if (c) c.scrollTop = 0; };

  // ── Passo: inizio ──
  function pInizio(el) {
    el.appendChild(nota('La guida ti porta passo passo dal nome alla scheda pronta. Puoi uscire quando vuoi: quello che hai scelto resta, e alla fine tutto si può ancora cambiare a mano sulla scheda.'));
    el.appendChild(sez('Regole', [h('div', { class: 'g-righe2' }, [
      scheda(G.ed === '2024', 'D&D 2024', 'Il manuale nuovo: i bonus alle caratteristiche vengono dal background.', () => { if (G.ed !== '2024') { const n = G.nome; G = nuovo(); G.ed = '2024'; G.nome = n; } ridisegna(); }),
      scheda(G.ed === '2014', 'D&D 2014', 'Il manuale classico: i bonus alle caratteristiche vengono dalla razza.', () => { if (G.ed !== '2014') { const n = G.nome; G = nuovo(); G.ed = '2014'; G.nome = n; } ridisegna(); }),
    ])]));
    const inp = h('input', { class: 'g-campo', type: 'text', value: G.nome, placeholder: 'Puoi deciderlo anche dopo', autocomplete: 'off' });
    inp.addEventListener('input', () => { G.nome = inp.value; salva(); });
    el.appendChild(sez('Nome del personaggio', [inp]));
    const pieno = typeof C !== 'undefined' && (C.name || (C.classes && C.classes.length) || C.race);
    if (pieno) el.appendChild(nota('Alla fine il personaggio nuovo si aggiunge ai tuoi personaggi: ' + (C.name || 'quello aperto ora') + ' resta com\'è. Se esci prima, non si crea niente.'));
  }

  // ── Passo: classe ──
  function pClasse(el) {
    const griglia = h('div', { class: 'g-griglia' });
    Object.entries(G_CLASSI).forEach(([n, c]) => {
      const i = c.inc && c.inc[G.ed];
      const sotto = 'd' + c.dv + ' · ' + c.prim + (i ? ' · incantesimi' : '');
      griglia.appendChild(scheda(G.classe === n, n, sotto, () => {
        if (G.classe !== n) { G.classe = n; G.sotto = ''; G.stile = ''; G.ordine = ''; G.supplica = ''; G.padr = []; G.abClasse = []; G.maestria = []; G.trucchetti = []; G.inc1 = []; }
        ridisegna();
      }));
    });
    el.appendChild(griglia);
    const c = cls();
    if (c) {
      const pr = perEd(c.priv) || [];
      el.appendChild(h('div', { class: 'g-dettaglio' }, [
        h('h3', { text: G.classe }), h('p', { text: c.intro }),
        h('dl', null, [
          h('dt', { text: 'Dado vita' }), h('dd', { text: 'd' + c.dv + ' (al 1° livello ' + c.dv + ' PF + Costituzione)' }),
          h('dt', { text: 'Tiri salvezza' }), h('dd', { text: c.ts.map(k => G_CAR_IT[k]).join(', ') }),
          h('dt', { text: 'Armi' }), h('dd', { text: perEd(c.armi) }),
          h('dt', { text: 'Armature' }), h('dd', { text: perEd(c.armature) }),
          h('dt', { text: 'Abilità' }), h('dd', { text: perEd(c.nAb) + ' tra ' + (perEd(c.ab).length === 18 ? 'tutte' : perEd(c.ab).map(G_NOME_ABILITA).join(', ')) }),
        ]),
        pr.length ? h('ul', { class: 'g-tratti' }, pr.map(([t, d]) => h('li', null, [h('strong', { text: t + '. ' }), d]))) : null,
      ]));
    }
  }

  // ── Passo: scelte della classe (solo se servono) ──
  function pSceltaClasse(el) {
    const c = cls();
    const sc = perEd(c.sottoclasse);
    if (sc) {
      el.appendChild(sez(sc.nome, [h('div', { class: 'g-chips' }, sc.opz.map(o => chip(G.sotto === o, o, () => { G.sotto = o; if (o !== 'Discendenza draconica') G.drago = ''; ridisegna(); })))]));
      if (G.sotto === 'Discendenza draconica') el.appendChild(sceltaDrago());
    }
    if (c.stile) el.appendChild(sez('Stile di combattimento', [h('div', { class: 'g-righe2' }, G_STILI.map(s => scheda(G.stile === s.n, s.n, s.d, () => { G.stile = s.n; ridisegna(); })))]));
    const ord = c.ordine && c.ordine[G.ed];
    if (ord) el.appendChild(sez(ord.nome, [h('div', { class: 'g-righe2' }, ord.opz.map(o => scheda(G.ordine === o.n, o.n, o.d, () => { G.ordine = o.n; G.trucchetti = []; ridisegna(); })))]));
    if (c.suppliche && c.suppliche[G.ed]) el.appendChild(sez('Supplica occulta', [h('div', { class: 'g-righe2' }, G_SUPPLICHE.map(s => scheda(G.supplica === s.n, s.n, s.d, () => { G.supplica = s.n; ridisegna(); })))]));
    if (c.ranger2014 && G.ed === '2014') {
      el.appendChild(sez('Nemico prescelto', [h('div', { class: 'g-chips' }, ['Aberrazioni', 'Bestie', 'Celestiali', 'Costrutti', 'Draghi', 'Elementali', 'Folletti', 'Giganti', 'Immondi', 'Melme', 'Mostruosità', 'Non morti', 'Vegetali', 'Due razze umanoidi'].map(o => chip(G.nemico === o, o, () => { G.nemico = o; ridisegna(); })))]));
      el.appendChild(sez('Esploratore nato: terreno prescelto', [h('div', { class: 'g-chips' }, ['Artico', 'Costa', 'Deserto', 'Foresta', 'Montagna', 'Palude', 'Pianura', 'Sottosuolo'].map(o => chip(G.terreno === o, o, () => { G.terreno = o; ridisegna(); })))]));
    }
    const n = c.padr && c.padr[G.ed];
    if (n) el.appendChild(sez('Padronanza delle armi: ' + G.padr.length + ' di ' + n, [
      nota('Con queste armi usi anche la loro proprietà di padronanza. Puoi cambiarle dopo un riposo lungo.'),
      G_ARMI_PADR[G.classe] ? nota(G.classe === 'Ladro' ? 'Il ladro sceglie tra armi semplici e armi da guerra leggere o accurate.' : 'Il barbaro sceglie tra armi semplici e armi da guerra da mischia.') : null,
      h('div', { class: 'g-chips' }, G_ARMI.filter(a => !G_ARMI_PADR[G.classe] || G_ARMI_PADR[G.classe](a)).map(a => chip(G.padr.includes(a), a, () => { alterna(G.padr, a, n); ridisegna(); }, !G.padr.includes(a) && G.padr.length >= n))),
    ]));
  }
  function sceltaDrago() {
    return sez('Antenato draconico', [h('div', { class: 'g-chips' }, G_DRAGHI.map(d => chip(G.drago === d.n, d.n + ' · ' + d.t, () => { G.drago = d.n; ridisegna(); })))]);
  }

  // ── Passo: specie ──
  function pSpecie(el) {
    if (G.ed === '2024') el.appendChild(nota('Nel 2024 la specie non dà bonus alle caratteristiche: arrivano dal background.'));
    const griglia = h('div', { class: 'g-griglia' });
    (G_SPECIE[G.ed] || []).forEach(s => {
      const b = s.bonus ? Object.entries(s.bonus).map(([k, v]) => G_CAR_BR[k] + ' +' + v).join(', ') : '';
      const sotto = [b || (s.scegliBonus ? '+1 a ' + s.scegliBonus.n + ' a scelta' : ''), metri(s.vel)].filter(Boolean).join(' · ');
      const cosa = (s.tratti || []).map(t => t[0]).join(', '); // cosa dà, già sulla carta
      griglia.appendChild(scheda(G.specie === s.n, s.n, (G.ed === '2014' ? sotto : 'Velocità ' + metri(s.vel)) + (cosa ? ' · ' + cosa : ''), () => {
        if (G.specie !== s.n) { G.specie = s.n; G.sottoSp = ''; G.drago = (cls() && G.sotto === 'Discendenza draconica') ? G.drago : ''; G.gigante = ''; G.abSpecie = []; G.trSpecie = []; G.talento = ''; G.bonusScelti = G.ed === '2014' ? {} : G.bonusScelti; }
        ridisegna();
      }));
    });
    el.appendChild(griglia);
    const s = specie();
    if (s) el.appendChild(h('div', { class: 'g-dettaglio' }, [
      h('h3', { text: s.n }),
      s.lingue ? h('p', { text: 'Lingue: ' + s.lingue + '.' }) : null,
      s.tratti.length ? h('ul', { class: 'g-tratti' }, s.tratti.map(([t, d]) => h('li', null, [h('strong', { text: t + '. ' }), d]))) : null,
    ]));
  }
  function pSceltaSpecie(el) {
    const s = specie();
    if (s.sotto) el.appendChild(sez(G.ed === '2014' ? 'Sottorazza' : 'Lignaggio', [h('div', { class: 'g-righe2' }, s.sotto.map(o => {
      const b = o.bonus ? Object.entries(o.bonus).map(([k, v]) => G_CAR_BR[k] + ' +' + v).join(', ') : '';
      // Lignaggi e retaggi del 2024 hanno un solo tratto col loro nome: si mostra cosa danno
      const tr = o.tratti.length === 1 && /^(Lignaggio|Retaggio|Antenato)/.test(o.tratti[0][0]) ? o.tratti[0][1] : o.tratti.map(t => t[0]).join(', ');
      return scheda(G.sottoSp === o.n, o.n, [b, tr].filter(Boolean).join(' · '), () => { G.sottoSp = o.n; G.trSpecie = []; ridisegna(); });
    }))]));
    if (s.drago) el.appendChild(sceltaDrago());
    if (s.gigante) el.appendChild(sez('Antenato gigante', [h('div', { class: 'g-righe2' }, G_GIGANTI.map(o => scheda(G.gigante === o.n, o.n, o.d, () => { G.gigante = o.n; ridisegna(); })))]));
  }

  // ── Passo: background ──
  function pBackground(el) {
    if (G.ed === '2024') el.appendChild(nota('Il background ti dà due abilità, uno strumento, un talento delle origini e i bonus alle caratteristiche (+2 e +1, oppure +1 a tre).'));
    const griglia = h('div', { class: 'g-griglia' });
    (G_BACKGROUND[G.ed] || []).forEach(b => {
      const sotto = b.scegli ? 'Due abilità a scelta' : b.ab.map(G_NOME_ABILITA).join(', ');
      griglia.appendChild(scheda(G.bg === b.n, b.n, sotto + (b.tal ? ' · ' + b.tal : ''), () => {
        if (G.bg !== b.n) { G.bg = b.n; G.abBg = []; G.talentoBg = ''; if (G.ed === '2024') G.bonusScelti = {}; G.abClasse = G.abClasse.filter(a => !b.ab.includes(a)); }
        ridisegna();
      }));
    });
    el.appendChild(griglia);
    const b = bg();
    if (b) el.appendChild(h('div', { class: 'g-dettaglio' }, [
      h('h3', { text: b.n }),
      h('dl', null, [
        h('dt', { text: 'Abilità' }), h('dd', { text: b.scegli ? 'Due a scelta' : b.ab.map(G_NOME_ABILITA).join(', ') }),
        b.car ? h('dt', { text: 'Caratteristiche' }) : null, b.car ? h('dd', { text: b.car.map(k => G_CAR_IT[k]).join(', ') }) : null,
        b.tal ? h('dt', { text: 'Talento' }) : null, b.tal ? h('dd', { text: b.tal + (b.lista ? ' (' + b.lista + ')' : '') }) : null,
        h('dt', { text: 'Altro' }), h('dd', { text: b.altro }),
      ]),
    ]));
    if (b) el.appendChild(sezLingue());
  }

  // Lingue: quelle fisse (Comune, quelle della razza nel 2014) e quante se ne scelgono
  function infoLingue() {
    const s = specie(), so = sottoSp(), b = bg();
    if (G.ed === '2024') return { fisse: ['Comune'], n: 2 };
    const testo = (s && s.lingue) || 'Comune';
    let n = /una lingua a scelta/.test(testo) ? 1 : 0;
    if (so && so.linguaExtra) n += 1;
    if (b) n += /[Dd]ue lingue/.test(b.altro) ? 2 : /una lingua|lingue e strumenti/.test(b.altro) ? 1 : 0;
    const fisse = testo.replace(/ e una lingua a scelta/, '').split(/,\s*/).filter(Boolean);
    return { fisse, n };
  }
  function sezLingue() {
    if (!G.lingue) G.lingue = [];
    const { fisse, n } = infoLingue();
    if (!n) return sez('Lingue', [nota('Parli ' + fisse.join(', ') + '.')]);
    const L = G_LINGUE[G.ed] || G_LINGUE[2024];
    G.lingue = G.lingue.filter(x => !fisse.includes(x)).slice(0, n);
    const chips = lista => h('div', { class: 'g-chips' }, lista.filter(x => !fisse.includes(x)).map(x => chip(G.lingue.includes(x), x, () => { alterna(G.lingue, x, n); ridisegna(); }, !G.lingue.includes(x) && G.lingue.length >= n)));
    return sez('Lingue: ' + G.lingue.length + ' di ' + n, [
      nota('Parli già ' + fisse.join(', ') + '. Scegline ' + (n === 1 ? 'un\'altra' : 'altre ' + n) + ' (puoi anche farlo dopo sulla scheda).'),
      chips(L.comuni), h('p', { class: 'g-etichetta', text: G.ed === '2024' ? 'Lingue rare (chiedi al master)' : 'Lingue esotiche (chiedi al master)' }), chips(L.esotiche),
    ]);
  }

  // ── Passo: talento ──
  function descTalento(n, ed) {
    const f = (typeof FEATS_DB !== 'undefined' ? FEATS_DB : []).find(x => x.name.toLowerCase() === n.toLowerCase() && x.ed === ed);
    return f ? f.desc : (G_TALENTI_EXTRA[n] || '');
  }
  function pTalento(el) {
    const b = bg(), s = specie();
    if (G.ed === '2024' && b) {
      if (b.tal) el.appendChild(sez('Dal background', [h('div', { class: 'g-dettaglio' }, [h('h3', { text: b.tal + (b.lista ? ' (' + b.lista + ')' : '') }), h('p', { text: descTalento(b.tal, '2024') })])]));
      else el.appendChild(sez('Dal background: scegli un talento delle origini', [h('div', { class: 'g-righe2' }, G_TALENTI_ORIGINE.map(t => scheda(G.talentoBg === t, t, descTalento(t, '2024'), () => { G.talentoBg = t; G.abTalento = []; ridisegna(); })))]));
    }
    if (s && s.talento) {
      const elenco = G.ed === '2024' ? G_TALENTI_ORIGINE : (typeof FEATS_DB !== 'undefined' ? FEATS_DB.filter(f => f.ed === '2014').map(f => f.name) : []);
      el.appendChild(sez('Dalla specie: scegli un talento' + (G.ed === '2024' ? ' delle origini' : ''), [h('div', { class: 'g-righe2' }, elenco.map(t => scheda(G.talento === t, t, descTalento(t, G.ed), () => { G.talento = t; G.abTalento = []; ridisegna(); })))]));
    }
    if (haIniziato() && !(b && b.tal === 'Iniziato alla Magia' && b.lista)) {
      el.appendChild(sez('Iniziato alla magia: da quale lista?', [h('div', { class: 'g-chips' }, ['Chierico', 'Druido', 'Mago'].map(l => chip(G.listaIniz === l, l, () => { G.listaIniz = l; G.trIniz = []; G.incIniz = []; ridisegna(); })))]));
    }
  }

  // ── Passo: caratteristiche ──
  function pCaratteristiche(el) {
    const metodi = [['pb', 'Point buy'], ['serie', 'Serie standard'], ['tiri', 'Tira i dadi'], ['mano', 'A mano']];
    el.appendChild(h('div', { class: 'g-schede', role: 'tablist' }, metodi.map(([k, t]) => h('button', { type: 'button', role: 'tab', 'aria-selected': G.metodo === k ? 'true' : 'false', class: G.metodo === k ? 'on' : '', onclick: () => { G.metodo = k; ridisegna(); } }, [t]))));
    if (G.metodo === 'pb') {
      const speso = Object.values(G.base).reduce((a, v) => a + G_COSTO_PB[v], 0);
      el.appendChild(h('div', { class: 'g-pb-testa' + (speso > 27 ? ' oltre' : '') }, [
        h('strong', { text: (27 - speso) + '' }), h('span', { text: ' punti rimasti su 27' }),
        h('span', { class: 'g-pb-costi', text: 'Costi: 8=0 · 9=1 · 10=2 · 11=3 · 12=4 · 13=5 · 14=7 · 15=9' }),
      ]));
    }
    if (G.metodo === 'serie') el.appendChild(nota('Assegna i valori 15, 14, 13, 12, 10 e 8: ognuno una volta sola.'));
    if (G.metodo === 'tiri') el.appendChild(h('div', { class: 'g-riga' }, [
      h('button', { class: 'g-btn azione', type: 'button', onclick: () => { G.tiri = Array.from({ length: 6 }, () => { const d = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6)).sort((a, b) => a - b); return d[1] + d[2] + d[3]; }); G.tiriAss = {}; ridisegna(); } }, [G.tiri.length ? 'Tira di nuovo' : 'Tira 4d6 sei volte']),
      G.tiri.length ? h('span', { class: 'g-tiri', text: 'Risultati: ' + G.tiri.join(', ') }) : nota('Per ogni valore si tirano 4d6 e si tiene la somma dei tre più alti.'),
    ]));

    const r = regoleBonus();
    const tab = h('table', { class: 'g-tab' }, [h('thead', null, [h('tr', null, ['Caratteristica', 'Base', G.ed === '2014' ? 'Razza' : 'Background', 'Totale', 'Mod'].map(t => h('th', { text: t })))])]);
    const corpo = h('tbody');
    G_CAR.forEach(c => {
      const k = c.k;
      let cellaBase;
      if (G.metodo === 'pb') {
        cellaBase = h('div', { class: 'g-passi' }, [
          h('button', { type: 'button', 'aria-label': 'Togli 1 a ' + c.it, disabled: G.base[k] <= 8, onclick: () => { G.base[k]--; ridisegna(); } }, ['−']),
          h('span', { class: 'g-num', text: String(G.base[k]) }),
          h('button', { type: 'button', 'aria-label': 'Aggiungi 1 a ' + c.it, disabled: G.base[k] >= 15, onclick: () => { G.base[k]++; ridisegna(); } }, ['+']),
        ]);
      } else if (G.metodo === 'serie') {
        const usati = Object.entries(G.serie).filter(([kk, v]) => kk !== k && v).map(([, v]) => v);
        const sel = h('select', { class: 'g-campo stretto', 'aria-label': c.it }, [h('option', { value: '', text: '—' }), ...G_SERIE.filter(v => !usati.includes(v) || v === G.serie[k]).map(v => h('option', { value: String(v), text: String(v), selected: G.serie[k] === v }))]);
        sel.addEventListener('change', () => { G.serie[k] = Number(sel.value) || 0; ridisegna(); });
        cellaBase = sel;
      } else if (G.metodo === 'tiri') {
        const usati = Object.entries(G.tiriAss).filter(([kk, v]) => kk !== k && v != null).map(([, v]) => v);
        const sel = h('select', { class: 'g-campo stretto', 'aria-label': c.it, disabled: !G.tiri.length }, [h('option', { value: '', text: '—' }), ...G.tiri.map((v, i) => usati.includes(i) && G.tiriAss[k] !== i ? null : h('option', { value: String(i), text: String(v), selected: G.tiriAss[k] === i }))]);
        sel.addEventListener('change', () => { G.tiriAss[k] = sel.value === '' ? null : Number(sel.value); ridisegna(); });
        cellaBase = sel;
      } else {
        const inp = h('input', { class: 'g-campo stretto', type: 'number', min: '1', max: '20', value: String(G.mano[k]), 'aria-label': c.it, inputmode: 'numeric' });
        inp.addEventListener('change', () => { G.mano[k] = Math.max(1, Math.min(20, Number(inp.value) || 10)); ridisegna(); });
        cellaBase = inp;
      }
      // Bonus: fisso, o a scelta dove la regola lo permette
      let cellaBonus;
      const fisso = bonusFisso(k);
      if (r && r.ammesse.includes(k)) {
        const vals = r.tipo === '2014' ? [0, r.val] : [0, 1, 2];
        cellaBonus = h('div', { class: 'g-bonus' }, [
          fisso ? h('span', { class: 'g-fisso', text: '+' + fisso }) : null,
          ...vals.map(v => h('button', { type: 'button', class: (Number(G.bonusScelti[k]) || 0) === v ? 'on' : '', 'aria-pressed': (Number(G.bonusScelti[k]) || 0) === v ? 'true' : 'false', 'aria-label': 'Bonus ' + v + ' a ' + c.it, onclick: () => { G.bonusScelti[k] = v; ridisegna(); } }, [v ? '+' + v : '0'])),
        ]);
      } else cellaBonus = h('span', { class: fisso ? 'g-fisso' : 'g-zero', text: fisso ? '+' + fisso : '—' });
      const tot = totale(k);
      corpo.appendChild(h('tr', null, [
        h('th', { scope: 'row' }, [h('span', { class: 'g-car-nome', text: c.it }), h('span', { class: 'g-car-br', text: c.br })]),
        h('td', { 'data-et': 'Base' }, [cellaBase]), h('td', { 'data-et': G.ed === '2014' ? 'Razza' : 'Background' }, [cellaBonus]),
        h('td', { class: 'g-tot', 'aria-label': 'Totale', text: tot ? String(tot) : '—' }), h('td', { class: 'g-mod', 'aria-label': 'Modificatore', text: tot ? segno(mod(tot)) : '—' }),
      ]));
    });
    tab.appendChild(corpo);
    el.appendChild(h('div', { class: 'g-tab-scorri' }, [tab]));
    if (r) el.appendChild(nota(r.tipo === '2014'
      ? 'La tua razza ti dà anche +' + r.val + ' a ' + r.n + ' caratteristiche a scelta: usa i pulsanti nella colonna Razza.'
      : (r.libero ? 'Background personalizzato: scegli tre caratteristiche.' : 'Il background ' + G.bg + ' può aumentare ' + r.ammesse.map(k => G_CAR_IT[k]).join(', ') + '.') + ' Dai +2 a una e +1 a un\'altra, oppure +1 a tutte e tre. Nessun punteggio può superare 20.'));
    const c = cls();
    if (c) el.appendChild(nota('Consiglio per ' + G.classe + ': il punteggio più alto in ' + c.prim + ', poi Costituzione.'));
  }

  // ── Passo: abilità ──
  function pAbilita(el) {
    const c = cls(), s = specie(), b = bg();
    const fisse = abFisse();
    const prese = abTutte();
    if (Object.keys(fisse).length) el.appendChild(sez('Le hai già', [h('div', { class: 'g-chips' }, Object.entries(fisse).map(([a, da]) => chip(true, G_NOME_ABILITA(a) + ' · ' + da, null, true)))]));
    const gruppo = (titolo, arr, max, elenco) => {
      el.appendChild(sez(titolo + ': ' + arr.length + ' di ' + max, [h('div', { class: 'g-chips' }, elenco.map(a => {
        const mia = arr.includes(a);
        const altrove = !mia && prese.has(a);
        return chip(mia, G_NOME_ABILITA(a) + ' (' + G_CAR_BR[G_ABILITA[a]] + ')', () => { alterna(arr, a, max); ridisegna(); }, altrove || (!mia && arr.length >= max), altrove ? 'Ce l\'hai già' : null);
      }))]));
    };
    if (b && b.scegli) gruppo('Dal background', G.abBg, b.scegli, G_TUTTE_ABILITA);
    gruppo('Dalla classe', G.abClasse, perEd(c.nAb), perEd(c.ab));
    if (s && s.abScelte) gruppo('Dalla specie', G.abSpecie, s.abScelte.n, s.abScelte.tra || G_TUTTE_ABILITA);
    if (nAbTalento()) gruppo('Dal talento Competente', G.abTalento, nAbTalento(), G_TUTTE_ABILITA);
  }
  function pMaestria(el) {
    const c = cls();
    el.appendChild(nota('Raddoppi il bonus di competenza in ' + c.maestria + ' abilità in cui sei competente.'));
    el.appendChild(h('div', { class: 'g-chips' }, [...abTutte()].sort().map(a => chip(G.maestria.includes(a), G_NOME_ABILITA(a), () => { alterna(G.maestria, a, c.maestria); ridisegna(); }, !G.maestria.includes(a) && G.maestria.length >= c.maestria))));
  }

  // ── Passo: incantesimi ──
  function elencoScelte(titolo, arr, max, lista) {
    const box = h('div', { class: 'g-inc' });
    lista.forEach(sp => {
      const sel = arr.includes(sp.k);
      const det = h('details', { class: 'g-inc-voce' + (sel ? ' on' : '') }, [
        h('summary', null, [
          h('button', { type: 'button', class: 'g-inc-scegli', 'aria-pressed': sel ? 'true' : 'false', disabled: !sel && arr.length >= max, onclick: ev => { ev.preventDefault(); alterna(arr, sp.k, max); ridisegna(); } }, [sel ? 'Scelto' : 'Scegli']),
          h('span', { class: 'g-inc-nome', text: sp.it }),
          h('span', { class: 'g-inc-info', text: [sp.sc, sp.ra, (sp.du || '').startsWith('Concentrazione') ? 'concentrazione' : '', sp.rituale ? 'rituale' : ''].filter(Boolean).join(' · ') }),
        ]),
        h('p', { text: sp.de }),
      ]);
      box.appendChild(det);
    });
    return sez(titolo + ': ' + arr.length + ' di ' + max, [lista.length ? box : nota('Nessun incantesimo in elenco: aggiungilo poi a mano sulla scheda.')]);
  }
  function pIncantesimi(el) {
    const n = contiIncantesimi(), i = inc();
    if (n) {
      el.appendChild(nota('Caratteristica da incantatore: ' + G_CAR_IT[i.car] + '. Slot di 1° livello: ' + (i.patto ? '1 del patto' : i.slot) + '. ' + (i.nota ? i.nota.charAt(0).toUpperCase() + i.nota.slice(1) + '.' : '') + ' Tocca un nome per leggere cosa fa.'));
      if (n.tr) el.appendChild(elencoScelte('Trucchetti', G.trucchetti, n.tr, elencoIncantesimi(G.classe, 0)));
      if (n.lv1) el.appendChild(elencoScelte('Incantesimi di 1° livello', G.inc1, n.lv1, elencoIncantesimi(G.classe, 1)));
    }
    if (serveTrSpecie()) el.appendChild(elencoScelte('Trucchetto da mago della razza', G.trSpecie, 1, elencoIncantesimi('Mago', 0)));
    if (haIniziato()) {
      const l = listaIniziato();
      el.appendChild(elencoScelte('Iniziato alla magia (' + l + '): trucchetti', G.trIniz, 2, elencoIncantesimi(l, 0)));
      el.appendChild(elencoScelte('Iniziato alla magia (' + l + '): 1° livello, una volta al giorno', G.incIniz, 1, elencoIncantesimi(l, 1)));
    }
  }

  // ── Attrezzatura: dove va ogni oggetto ──
  const PLURALI = { 'asce': 'ascia', 'pugnali': 'pugnale', 'giavellotti': 'giavellotto', 'dardi': 'dardo', 'spade corte': 'spada corta', 'frecce': 'frecce (20)', 'quadrelli': 'quadrelli da balestra (20)' };
  function analizzaOggetto(testo) {
    let qta = 1, nome = testo;
    const m = testo.match(/^(\d+)\s+(.+)$/);
    if (m) { qta = Number(m[1]); nome = m[2]; }
    let chiave = nome.toLowerCase().replace(/\s*\(.*\)$/, '');
    if (PLURALI[chiave]) chiave = PLURALI[chiave];
    const munizioni = /^(frecce|quadrelli)/.test(chiave); // si contano una per una: il + e − dell'inventario segnano quelle tirate
    const db = G.ed === '2024' ? EQUIP_DB_24 : EQUIP_DB_14;
    const it = db[chiave] || EQUIP_DB_24[chiave] || EQUIP_DB_14[chiave] || null;
    let cat = it ? it.cat : 'gen';
    if (/^scudo/.test(chiave) || /armatura|cotta|giaco|corazza/.test(chiave)) cat = 'arm';
    const nomeBello = it ? it.name : nome.charAt(0).toUpperCase() + nome.slice(1);
    let peso = it ? it.weight || '' : '';
    if (munizioni && peso) { const p = parseFloat(String(peso).replace(',', '.')); if (p) peso = String(Math.round(p / 20 * 1000) / 1000); }
    return { testo, qta, nome: munizioni ? nome.charAt(0).toUpperCase() + nome.slice(1) : nomeBello, chiave, cat, it, peso };
  }
  const DOVE = { wea: 'Armi', arm: 'Armature', gen: 'Inventario' };
  function pAttrezzatura(el) {
    const c = cls(), k = perEd(c.kit);
    const lista = k.oggetti.map(analizzaOggetto);
    el.appendChild(nota('Quello che scegli finisce da solo nell\'inventario, ognuno al suo posto: armi, armature e oggetti. L\'armatura viene indossata e la CA si calcola; le armi diventano anche attacchi in Combattimento.'));
    const opzA = h('div', { class: 'g-kit' }, [
      h('ul', null, lista.map(o => h('li', null, [h('span', { text: o.testo }), h('span', { class: 'g-dove', text: DOVE[o.cat] })]))),
      k.mo ? h('p', { class: 'g-oro', text: '+ ' + k.mo + ' mo' }) : null,
    ]);
    el.appendChild(h('div', { class: 'g-righe2' }, [
      scheda(G.kit === 'A', 'Attrezzatura della classe', G.classe, () => { G.kit = 'A'; ridisegna(); }, opzA),
      scheda(G.kit === 'B', 'Solo monete', k.alt ? k.alt + ' mo da spendere come vuoi' : 'Tira ' + k.oro + ' e compra quello che vuoi', () => { G.kit = 'B'; ridisegna(); }),
    ]));
    if (G.kit === 'B' && !k.alt) {
      el.appendChild(h('div', { class: 'g-riga' }, [
        h('button', { class: 'g-btn azione', type: 'button', onclick: () => { G.oroTirato = tiraOro(k.oro); ridisegna(); } }, [G.oroTirato ? 'Tira di nuovo' : 'Tira ' + k.oro]),
        G.oroTirato ? h('strong', { class: 'g-tiri', text: G.oroTirato + ' mo' }) : null,
      ]));
    }
    const b = bg(), kb = b && (G_KIT_BG[G.ed] || {})[b.n];
    if (kb) {
      const listaB = h('div', { class: 'g-kit' }, [h('ul', null, kb.ogg.map(o => { const a = analizzaOggetto(o); return h('li', null, [h('span', { text: o }), h('span', { class: 'g-dove', text: DOVE[a.cat] })]); })), h('p', { class: 'g-oro', text: '+ ' + kb.mo + ' mo' })]);
      if (G.ed === '2024') el.appendChild(sez('Dal background ' + b.n, [h('div', { class: 'g-righe2' }, [
        scheda((G.kitBg || 'A') === 'A', 'Attrezzatura del background', b.n, () => { G.kitBg = 'A'; ridisegna(); }, listaB),
        scheda(G.kitBg === 'B', 'Solo monete', '50 mo da spendere come vuoi', () => { G.kitBg = 'B'; ridisegna(); }),
      ])]));
      else el.appendChild(sez('Dal background ' + b.n, [listaB, nota('Nel 2014 l\'attrezzatura del background si riceve sempre, insieme a quella della classe.')]));
    } else if (b) el.appendChild(nota('Il background personalizzato non ha attrezzatura fissa: ' + (G.ed === '2024' ? 'ricevi 50 mo.' : 'chiedi al master.')));
  }
  function tiraOro(formula) {
    const m = formula.match(/(\d+)d(\d+)(?:\s*×\s*(\d+))?/);
    if (!m) return 0;
    let t = 0; for (let i = 0; i < Number(m[1]); i++) t += 1 + Math.floor(Math.random() * Number(m[2]));
    return t * (Number(m[3]) || 1);
  }

  // ── Passo: dettagli ──
  function pDettagli(el) {
    const campo = (et, chiave, ph, area) => {
      const inp = h(area ? 'textarea' : 'input', { class: 'g-campo', placeholder: ph, rows: area ? '3' : null });
      inp.value = G[chiave] || '';
      inp.addEventListener('input', () => { G[chiave] = inp.value; salva(); });
      // Un'idea: un spunto a caso dagli elenchi (si può tenere, cambiare o cancellare)
      const idee = typeof G_IDEE !== 'undefined' && G_IDEE[chiave];
      const idea = idee ? h('button', { class: 'g-chip g-idea', type: 'button', onclick: ev => { ev.preventDefault(); const altre = idee.filter(x => x !== inp.value); inp.value = altre[Math.floor(Math.random() * altre.length)]; G[chiave] = inp.value; salva(); } }, ['Un\'idea']) : null;
      return h('label', { class: 'g-etichetta' }, [h('span', { class: 'g-etichetta-riga' }, [h('span', { text: et }), idea]), inp]);
    };
    el.appendChild(nota('Tutto facoltativo: puoi scriverlo adesso o più avanti nella pagina Personalità.'));
    if (!G.nome) el.appendChild(campo('Nome', 'nome', 'Il nome del personaggio'));
    const sel = h('select', { class: 'g-campo' }, ['', 'Legale buono', 'Neutrale buono', 'Caotico buono', 'Legale neutrale', 'Neutrale', 'Caotico neutrale', 'Legale malvagio', 'Neutrale malvagio', 'Caotico malvagio'].map(a => h('option', { value: a, text: a || '—', selected: G.allin === a })));
    sel.addEventListener('change', () => { G.allin = sel.value; salva(); });
    el.appendChild(h('label', { class: 'g-etichetta' }, [h('span', { text: 'Allineamento' }), sel]));
    el.appendChild(campo('Aspetto', 'aspetto', 'Età, altezza, occhi, segni particolari…', true));
    el.appendChild(campo('Tratti caratteriali', 'tratti', 'Come si comporta?', true));
    el.appendChild(campo('Ideali', 'ideali', 'In cosa crede?', true));
    el.appendChild(campo('Legami', 'legami', 'A chi o a cosa tiene?', true));
    el.appendChild(campo('Difetti', 'difetti', 'Qual è il suo punto debole?', true));
    el.appendChild(campo('Storia', 'storia', 'Da dove viene, cosa cerca…', true));
  }

  // ── Passo: riepilogo ──
  function pRiepilogo(el) {
    const c = cls(), s = specie(), so = sottoSp(), b = bg();
    const righe = [
      ['Nome', G.nome || '(senza nome)'], ['Regole', 'D&D ' + G.ed],
      ['Classe', G.classe + ' 1' + (G.sotto ? ' · ' + G.sotto : '')], [G.ed === '2014' ? 'Razza' : 'Specie', s ? s.n + (so ? ' · ' + so.n : '') : ''],
      ['Background', G.bg], ['Talenti', talenti().join(', ') || '—'],
      ['Caratteristiche', G_CAR.map(x => x.br + ' ' + totale(x.k) + ' (' + segno(mod(totale(x.k))) + ')').join(' · ')],
      ['Abilità', [...abTutte()].map(a => G_NOME_ABILITA(a) + (G.maestria.includes(a) ? ' (maestria)' : '')).join(', ')],
      ['Punti ferita', String(Math.max(1, c.dv + mod(totale('con')) + ((s && s.pfLiv) || 0) + ((so && so.pfLiv) || 0)))],
      ['Classe armatura', String(caStimata())],
    ];
    const tutti = [...G.trucchetti, ...G.inc1, ...G.trSpecie, ...G.trIniz, ...G.incIniz];
    if (tutti.length) { const db = G.ed === '2024' ? SRD24 : SRD14; righe.push(['Incantesimi', tutti.map(k => (db[k] || {}).it || k).join(', ')]); }
    righe.push(['Attrezzatura', G.kit === 'A' ? perEd(c.kit).oggetti.join(', ') : (perEd(c.kit).alt || G.oroTirato || 0) + ' mo']);
    { const kb = b && (G_KIT_BG[G.ed] || {})[b.n]; if (kb && (G.ed === '2014' || (G.kitBg || 'A') === 'A')) righe.push(['Dal background', kb.ogg.join(', ') + ', ' + kb.mo + ' mo']); else if (G.ed === '2024') righe.push(['Dal background', '50 mo']); }
    { const { fisse, n } = infoLingue(); const sc = (G.lingue || []).slice(0, n); righe.push(['Lingue', [...fisse, ...sc].join(', ') + (n > sc.length ? ' + ' + (n - sc.length) + ' da scegliere' : '')]); }
    el.appendChild(h('dl', { class: 'g-riep' }, righe.flatMap(([t, d]) => [h('dt', { text: t }), h('dd', { text: d })])));
    el.appendChild(nota('Con "Crea la scheda" tutto questo va nella scheda: poi puoi cambiare ogni cosa a mano.'));
  }

  // ══ Scrittura nella scheda ══
  function attaccoDaArma(o, S) {
    const d14 = (EQUIP_DB_14[o.chiave] || {}).desc || '', d24 = (EQUIP_DB_24[o.chiave] || {}).desc || '';
    const desc = d14 || d24;
    const m = (d24 || d14).match(/(\d+d\d+|\b\d+\b)\s+(\w+)/);
    const distanza = /^Distanza/.test(desc) && !/Lancio/.test(desc);
    const accurata = /Accurata/i.test(desc);
    const monaco = G.classe === 'Monaco';
    let stat = distanza ? 'dex' : 'str';
    if ((accurata || monaco) && S.dex > S.str) stat = 'dex';
    const pad = (d24.match(/padronanza ([^.;]+)/) || [])[1];
    const gitt = (desc.match(/gittata ([\d/,]+)/) || [])[1];
    const dado = m ? m[1] : '1d4';
    return {
      n: o.nome, stat, dmgStat: stat, pr: true, dmg: dado, dt: m ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : '', ex: 0,
      cd: /d/.test(dado) ? dado.replace(/^(\d+)d/, (x, n) => (Number(n) * 2) + 'd') : dado,
      nt: (desc.split('proprietà:')[1] || '').trim().replace(/\.$/, '').replace(/^[—-]$/, ''), range: gitt ? gitt + ' m' : '1,5 m',
      mastery: G.ed === '2024' && pad && G.padr.some(a => a.toLowerCase() === o.chiave) ? pad.trim() : undefined,
    };
  }

  async function crea() {
    try { localStorage.setItem('ph-ultima-edizione', G.ed); } catch (e) {}
    // Il personaggio guidato va in una scheda nuova (account o dispositivo), non sopra quella aperta
    if (typeof Personaggi !== "undefined") await Personaggi.primaDellaGuida();
    const c = cls(), s = specie(), so = sottoSp(), b = bg(), i = inc();
    const N = JSON.parse(JSON.stringify(DEF));
    N.name = G.nome.trim();
    N.baseEdition = N.spellEdition = N.itemEdition = N.conditionEdition = N.exhaustionEdition = G.ed;
    N.cls = G.classe; N.sub = G.sotto; N.lv = 1; N.hdType = '1d' + c.dv;
    N.classes = [{ name: G.classe, sub: G.sotto, lv: 1, hdType: '1d' + c.dv, hdUsed: 0 }];
    N.race = s ? (so ? so.n : s.n) : '';
    N.bg = G.bg; N.align = G.allin;
    G_CAR.forEach(x => { N[x.k] = totale(x.k); });
    const S = Object.fromEntries(G_CAR.map(x => [x.k, mod(totale(x.k))]));
    N.prof = 2;
    c.ts.forEach(k => { N.sp[k] = true; });
    abTutte().forEach(a => { if (N.sk[a]) N.sk[a].p = true; });
    G.maestria.forEach(a => { if (N.sk[a]) N.sk[a].e = true; });
    const pfLiv = ((s && s.pfLiv) || 0) + ((so && so.pfLiv) || 0);
    N.maxHp = N.hp = Math.max(1, c.dv + S.con + pfLiv);
    N.spd = (so && so.vel) || (s && s.vel) || 30;
    // Scurovisione dai tratti della specie (in metri nel testo, in piedi nella scheda come la velocità)
    { const sv = [...((s && s.tratti) || []), ...((so && so.tratti) || [])].filter(([t]) => /Scurovisione/i.test(t)).map(([, d]) => { const m = String(d).match(/(\d+(?:[.,]\d+)?)\s*m\b/); return m ? Math.round(parseFloat(m[1].replace(',', '.')) / 0.3) : 0; });
      if (sv.length) N.dkv = Math.max(...sv); }
    // Competenze
    // Nel 2024 le lingue non vengono dalla specie: Comune più due lingue standard a scelta
    { const { fisse, n } = infoLingue(); const scelte = (G.lingue || []).slice(0, n); const mancano = n - scelte.length;
      N.lang = [...fisse, ...scelte, c.lingue, mancano ? (mancano === 1 ? 'una lingua a scelta' : mancano + ' lingue a scelta') : ''].filter(Boolean).join(', '); }
    const armiRazza = []; [...((s && s.tratti) || []), ...((so && so.tratti) || [])].forEach(([t, d]) => { if (/Addestramento/.test(t) && /Competenza con/.test(d) && !/armatur/i.test(d)) armiRazza.push(d.replace('Competenza con ', '').replace(/\.$/, '')); });
    const ord = c.ordine && c.ordine[G.ed] ? c.ordine[G.ed].opz.find(o => o.n === G.ordine) : null;
    N.wprof = [perEd(c.armi), ...armiRazza, ord && /armi da guerra/.test(ord.d) ? 'Armi da guerra' : ''].filter(Boolean).join('; ');
    N.aprof = [perEd(c.armature), so && so.armature && !/^Tutte/.test(perEd(c.armature) || '') ? so.armature : '', ord && /pesanti/.test(ord.d) ? 'Armature pesanti' : ''].filter(Boolean).join('; ');
    N.tprof = [c.strumenti, b && b.altro].filter(Boolean).join('; ');
    // Privilegi di classe e scelte
    const tag = G.classe;
    N.classFeatures = (perEd(c.priv) || []).map(([n, d, t]) => ({ name: n, desc: d, actionType: t || 'Passiva', tag }));
    const aggiungiPriv = (n, d, t) => N.classFeatures.push({ name: n, desc: d, actionType: t || 'Passiva', tag });
    if (G.sotto) aggiungiPriv((perEd(c.sottoclasse) || {}).nome + ': ' + G.sotto, 'Scelto al 1° livello. Aggiungi qui i privilegi della sottoclasse.');
    if (G.drago && G.sotto === 'Discendenza draconica') { const d = G_DRAGHI.find(x => x.n === G.drago); aggiungiPriv('Antenato draconico: ' + d.n, 'Tipo di danno: ' + d.t.toLowerCase() + '. Resilienza draconica: +1 PF per livello e, senza armatura, CA 13 + Destrezza.'); N.maxHp += 1; N.hp += 1; }
    if (G.stile) { const st = G_STILI.find(x => x.n === G.stile); aggiungiPriv('Stile di combattimento: ' + st.n, st.d); }
    if (ord) aggiungiPriv(c.ordine[G.ed].nome + ': ' + ord.n, ord.d);
    if (G.supplica) { const sp = G_SUPPLICHE.find(x => x.n === G.supplica); aggiungiPriv('Supplica: ' + sp.n, sp.d); }
    if (G.nemico) aggiungiPriv('Nemico prescelto: ' + G.nemico, 'Vantaggio alle prove di Saggezza (Sopravvivenza) per seguirne le tracce e alle prove di Intelligenza per ricordare informazioni su di loro.');
    if (G.terreno) aggiungiPriv('Esploratore nato: ' + G.terreno, 'Nel terreno prescelto viaggi meglio, non ti perdi e trovi il doppio del cibo.');
    if (G.padr.length) aggiungiPriv('Padronanza delle armi', 'Usi la proprietà di padronanza di: ' + G.padr.join(', ') + '.');
    if (G.ed === '2024' && i) aggiungiPriv('Incantesimi', 'Caratteristica: ' + G_CAR_IT[i.car] + '. ' + (i.nota || ''));
    // Tratti di specie
    const tagS = s ? s.n : '';
    N.raceFeatures = [...((s && s.tratti) || []), ...((so && so.tratti) || [])].map(([n, d]) => ({ name: n, desc: d, actionType: /Azione bonus/i.test(d) ? 'Azione Bonus' : /^Azione/i.test(d) ? 'Azione' : 'Passiva', tag: tagS }));
    if (s && s.drago && G.drago) { const d = G_DRAGHI.find(x => x.n === G.drago); N.raceFeatures.push({ name: 'Antenato draconico: ' + d.n, desc: 'Arma a soffio e resistenza: ' + d.t.toLowerCase() + '.', actionType: 'Passiva', tag: tagS }); N.resistances = [d.t]; }
    if (G.gigante) { const gg = G_GIGANTI.find(x => x.n === G.gigante); N.raceFeatures.push({ name: 'Antenato gigante: ' + gg.n, desc: gg.d + ' Usi pari al bonus di competenza per riposo lungo.', actionType: 'Passiva', tag: tagS }); }
    // Talenti
    N.selectedFeats = talenti().map(t => ({ name: t, desc: descTalento(t, G.ed) + (t === 'Iniziato alla Magia' ? ' Lista: ' + listaIniziato() + '.' : ''), ed: G.ed, actionType: 'Passiva' }));
    // Incantesimi
    const db = G.ed === '2024' ? SRD24 : SRD14;
    const nomeInc = k => (db[k] || {}).it || k;
    const nomeSp = !s ? 'Specie' : !so ? s.n : so.n.toLowerCase().includes(s.n.toLowerCase().slice(0, 4)) ? so.n : s.n + ' ' + so.n.toLowerCase();
    N.cn = [
      ...G.trucchetti.map(k => ({ n: nomeInc(k) })),
      ...G.trSpecie.map(k => ({ n: nomeInc(k), fonte: 'Specie', da: nomeSp })),
      ...G.trIniz.map(k => ({ n: nomeInc(k), fonte: 'Talento', da: 'Iniziato alla magia' })),
    ];
    N.sl[1] = [
      ...G.inc1.map(k => ({ n: nomeInc(k), pr: G.classe !== 'Mago' || G.inc1.indexOf(k) < 4 })),
      ...G.incIniz.map(k => ({ n: nomeInc(k), pr: true, fonte: 'Talento', da: 'Iniziato alla magia', usi: { max: 1, u: 0, ric: 'lungo' } })),
    ];
    // Incantesimi innati della specie (lignaggi elfici e gnomeschi, retaggi tiefling, luce dell'aasimar):
    // quelli dei livelli più alti si segnano già, con "dal 3° livello" finché non ci arrivi
    const innati = (INC_SPECIE[G.ed] || {})[(so && so.n) || ''] || (INC_SPECIE[G.ed] || {})[(s && s.n) || ''] || [];
    innati.forEach(([n, lv, dal]) => {
      const v = { n: (typeof nomeIncantesimo === 'function' && nomeIncantesimo(n, G.ed)) || n, fonte: 'Specie', da: nomeSp };
      if (dal > 1) v.dalLiv = dal;
      if (lv === 0) { if (!N.cn.some(x => x.n.toLowerCase() === v.n.toLowerCase())) N.cn.push(v); }
      else (N.sl[lv] = N.sl[lv] || []).push({ ...v, pr: true, usi: { max: 1, u: 0, ric: 'lungo' } });
    });
    // Sottoclasse scelta al 1° livello (chierico 2014): i suoi incantesimi sempre preparati
    if (G.sotto && typeof incantesimiSottoclasse === 'function') incantesimiSottoclasse(G.classe, G.sotto, G.ed, 1).forEach(([n, l]) => { const nome = (typeof nomeIncantesimo === 'function' && nomeIncantesimo(n, G.ed)) || n; const arr = (N.sl[l] = N.sl[l] || []); if (!arr.some(x => (x.n || '').toLowerCase() === nome.toLowerCase())) arr.push({ n: nome, pr: true, sempre: true, fonte: 'Sottoclasse', da: G.sotto }); });
    if (i) {
      N.sca = i.car;
      if (i.patto) { N.pactMagic = { lv: 1, m: i.patto, u: 0 }; N.showPactMagic = true; }
      else N.ss[1] = { m: i.slot || 0, u: 0 };
    } else if (serveTrSpecie()) N.sca = 'int';
    else if (innati.length) N.sca = (s && /Tiefling|Aasimar/.test(s.n)) ? 'cha' : 'int';
    else if (haIniziato()) N.sca = listaIniziato() === 'Mago' ? 'int' : 'wis';
    if (G.classe === 'Druido') N.showWildshape = true;
    // Attrezzatura: ognuno al suo posto
    const k = perEd(c.kit);
    N.wea = []; N.arm = []; N.gen = []; N.wa = [];
    let mo = 0;
    if (G.kit === 'A') {
      const armiFatte = new Set();
      k.oggetti.map(analizzaOggetto).forEach(o => {
        const voce = { name: o.nome, qty: o.qta, weight: o.peso, desc: o.it ? o.it.desc || '' : '' };
        if (o.cat === 'wea') {
          N.wea.push(voce);
          if (!armiFatte.has(o.chiave)) { armiFatte.add(o.chiave); N.wa.push(attaccoDaArma(o, S)); }
        } else if (o.cat === 'arm') N.arm.push(voce);
        else N.gen.push(voce);
      });
      if (k.armatura) N.equip = { armor: k.armatura, shield: !!k.scudo };
      else N.equip = { armor: 'Nessuna (senza armatura)', shield: !!k.scudo };
      mo += k.mo || 0;
    } else {
      mo += k.alt || G.oroTirato || 0;
    }
    // Background: la sua attrezzatura (sempre nel 2014; nel 2024 se non si prendono le 50 mo)
    const kb = b && (G_KIT_BG[G.ed] || {})[b.n];
    if (kb && (G.ed === '2014' || (G.kitBg || 'A') === 'A')) {
      kb.ogg.map(analizzaOggetto).forEach(o => {
        const voce = { name: o.nome, qty: o.qta, weight: o.peso, desc: o.it ? o.it.desc || '' : '' };
        if (o.cat === 'wea') { N.wea.push(voce); if (!N.wa.some(a => a.n === o.nome)) N.wa.push(attaccoDaArma(o, S)); }
        else if (o.cat === 'arm') N.arm.push(voce);
        else { const gia = N.gen.find(x => x.name === voce.name); if (gia) gia.qty = (gia.qty || 1) + (voce.qty || 1); else N.gen.push(voce); }
      });
      mo += kb.mo;
    } else if (G.ed === '2024') mo += 50;
    N.coins.gp = mo;
    // Difesa senza armatura (Barbaro, Monaco, Stregone draconico)
    if (c.ca && !(G.kit === 'A' && k.armatura)) { N.equip = { armor: '', shield: G.classe === 'Barbaro' && G.kit === 'A' && !!k.scudo }; N.bac = 10 + S.dex + S[c.ca]; }
    else if (G.drago && G.sotto === 'Discendenza draconica' && !(G.kit === 'A' && k.armatura)) { N.equip = { armor: '', shield: false }; N.bac = 13 + S.dex; }
    else { const ca = calcArmorAc(N.equip.armor, S.dex); if (ca !== null) N.bac = ca; }
    // Modificatori della CA: scudo e stile Difesa (solo con un'armatura indossata)
    N.acm = [];
    if (N.equip.shield) N.acm.push({ n: 'Scudo', v: 2, on: true, _shieldAuto: true });
    if (G.stile === 'Difesa') N.acm.push({ n: 'Stile Difesa', v: 1, on: !!(N.equip.armor && N.equip.armor !== 'Nessuna (senza armatura)') });
    // Personalità
    N.pt = G.tratti; N.id = G.ideali; N.bo = G.legami; N.fl = G.difetti; N.app = G.aspetto; N.bs = G.storia;

    C = N;
    save();
    try { localStorage.removeItem(CHIAVE); } catch (e) {}
    chiudi();
    PG = 'main';
    render();
    window.scrollTo(0, 0);
  }

  // ── Apertura e chiusura ──
  function chiediUscita() {
    const scelte = G.classe || G.specie || G.bg;
    const fin = h('div', { class: 'g-uscita', role: 'alertdialog', 'aria-labelledby': 'g-uscita-t' }, [
      h('h3', { id: 'g-uscita-t', text: 'Vuoi uscire dalla guida?' }),
      h('p', { text: 'Le tue scelte restano salvate: puoi riprendere da qui quando vuoi.' }),
      h('div', { class: 'g-uscita-btn' }, [
        h('button', { class: 'g-btn quieto', type: 'button', onclick: () => fin.remove() }, ['Resta']),
        h('button', { class: 'g-btn quieto', type: 'button', onclick: () => { salva(); chiudi(); } }, ['Esci, riprendo dopo']),
        scelte && cls() ? h('button', { class: 'g-btn azione', type: 'button', onclick: () => { fin.remove(); completaMinimo(); crea(); } }, ['Metti nella scheda e continuo a mano']) : null,
      ]),
    ]);
    radice.querySelector('.g-finestra').appendChild(fin);
  }
  // Per "continuo a mano": riempie con valori neutri quello che manca, così crea() non si blocca
  function completaMinimo() {
    if (!G.specie) G.specie = '';
    if (G.metodo === 'serie' && G_CAR.some(c => !G.serie[c.k])) G.metodo = 'pb';
    if (G.metodo === 'tiri' && G_CAR.some(c => G.tiriAss[c.k] == null)) G.metodo = 'pb';
  }
  function chiudi() {
    if (radice) { radice.remove(); radice = null; }
    document.documentElement.classList.remove('g-aperta');
    document.removeEventListener('keydown', tasti);
  }
  function tasti(ev) { if (ev.key === 'Escape' && radice && !radice.querySelector('.g-uscita')) chiediUscita(); }
  function apri(riparti) {
    G = (!riparti && carica()) || nuovo();
    if (riparti) { try { localStorage.removeItem(CHIAVE); } catch (e) {} }
    if (!radice) { radice = h('div', { class: 'g-velo' }); document.body.appendChild(radice); }
    document.documentElement.classList.add('g-aperta');
    document.addEventListener('keydown', tasti);
    disegna();
    const f = radice.querySelector('.g-finestra'); if (f) f.focus();
  }
  const inCorso = () => !!carica();

  // ── Benvenuto sulla pagina Principale quando la scheda è vuota ──
  function vuota() { return typeof C !== 'undefined' && !C.name && !(C.classes && C.classes.length) && !C.cls && !C.race; }
  function benvenuto() {
    const ripresa = inCorso();
    return h('div', { class: 'g-benvenuto card' }, [
      h('h2', { text: ripresa ? 'Hai un personaggio a metà' : 'Un nuovo personaggio' }),
      h('p', { text: ripresa ? 'Riprendi la creazione guidata da dove eri rimasta, o compila la scheda a mano.' : 'Creane uno passo passo, con la guida che ti spiega ogni scelta, oppure compila la scheda a mano qui sotto.' }),
      h('div', { class: 'g-benvenuto-btn' }, [
        h('button', { class: 'gold', type: 'button', onclick: () => apri(false) }, [ripresa ? 'Riprendi la guida' : 'Crea passo passo']),
        ripresa ? h('button', { type: 'button', onclick: () => apri(true) }, ['Ricomincia da capo']) : null,
        h('button', { class: 'ghost', type: 'button', onclick: ev => { ev.target.closest('.g-benvenuto').remove(); } }, ['Compila a mano']),
      ]),
    ]);
  }
  function dopoRender() {
    if (PG !== 'main' || !vuota()) return;
    const pg = document.querySelector('#content .page');
    if (pg && !pg.querySelector('.g-benvenuto')) pg.insertBefore(benvenuto(), pg.firstChild);
  }

  return { apri, dopoRender, inCorso };
})();

// Aggancio a render(): dopo ogni disegno della scheda, il benvenuto se serve
(function () {
  const r0 = render;
  render = function () { const x = r0.apply(this, arguments); try { Guida.dopoRender(); } catch (e) { console.error(e); } return x; };
  try { Guida.dopoRender(); } catch (e) {}
})();
