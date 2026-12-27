/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// AL TAVOLO CON IL MASTER — quello che arriva da Pocket GM Screen
// quando la scheda è collegata al codice della campagna:
//   - doni: PE, monete e oggetti che il master ti dà (pg_live/<pg>/doni);
//     li prendi con un tocco e finiscono nella scheda
//   - messaggi segreti solo per te, anche con un'immagine (pg_live/<pg>/messaggi)
//   - riassunti delle sessioni per tutto il gruppo (pg_live/_gruppo/riassunti)
//   - regole del tavolo scelte dal master (pg_live/_gruppo/regole)
//   - la borsa del gruppo: monete e oggetti comuni (pg_live/_gruppo/borsa)
// Tutto passa solo con internet. Nella scheda resta solo quello che prendi
// tu (PE, monete, oggetti) o che copi nel diario.
// ══════════════════════════════════════════════════════════════

const Tavolo = (() => {
  const MONETE = [['pp', 'Platino', 'mp'], ['gp', 'Oro', 'mo'], ['ep', 'Electrum', 'me'], ['sp', 'Argento', 'ma'], ['cp', 'Rame', 'mr']];
  const SIGLA = Object.fromEntries(MONETE.map(([k, , s]) => [k, s]));
  const XP_TABLE = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
  const SEZ_INV = [['gen', 'Inventario'], ['con_', 'Consumabili'], ['val', 'Oggetti di valore'], ['wea', 'Armi'], ['arm', 'Armature'], ['mi', 'Oggetti magici']];
  const VISTI = 'ph_msg_visti';

  const S = () => (typeof DmToolkitSync !== 'undefined' ? DmToolkitSync : null);
  const quando = at => at ? new Date(at).toLocaleString('it-IT', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '';
  const elenco = o => Object.entries(o || {}).map(([id, v]) => ({ id, ...(v || {}) })).sort((a, b) => (b.at || 0) - (a.at || 0));
  const visti = () => { try { return new Set(JSON.parse(localStorage.getItem(VISTI)) || []); } catch (e) { return new Set(); } };
  const segnaVisti = ids => { const v = visti(); ids.forEach(i => v.add(i)); try { localStorage.setItem(VISTI, JSON.stringify([...v].slice(-200))); } catch (e) {} };
  const moneteTesto = m => MONETE.filter(([k]) => (Number((m || {})[k]) || 0) > 0).map(([k]) => Number(m[k]) + ' ' + SIGLA[k]).join(', ');

  // ── Avvisi in cima a ogni pagina ──
  function avvisi() {
    const s = S(); if (!s) return null;
    const p = s.posta(); if (!p) return null;
    const doni = elenco(p.doni);
    const nuovi = elenco(p.messaggi).filter(m => !visti().has(m.id));
    const sulMaster = PG === 'world' && typeof Mondo !== 'undefined' && Mondo.sezione && Mondo.sezione() === 'master';
    const righe = [];
    if (doni.length) righe.push(riga('Il master ti ha dato qualcosa', doni.length > 1 ? doni.length + ' doni da prendere' : (descrDono(doni[0]) || 'Un dono da prendere'), 'Vedi', apriDoni));
    if (nuovi.length && !sulMaster) righe.push(riga(nuovi.length > 1 ? 'Hai ' + nuovi.length + ' messaggi dal master' : 'Hai un messaggio dal master', 'Solo tu puoi leggerlo', 'Leggi', () => { PG = 'world'; if (Mondo.vai) Mondo.vai('master'); render(); window.scrollTo(0, 0); }));
    if (typeof Negozio !== 'undefined') Negozio.nuovi().forEach(n => righe.push(riga('È aperto un negozio', [n.nome, n.luogo].filter(Boolean).join(', '), 'Entra', () => Negozio.apri(n.id))));
    const docs = sulMaster ? [] : documentiNuovi();
    if (docs.length) righe.push(riga(docs.length > 1 ? 'Il master ti mostra ' + docs.length + ' documenti' : 'Il master ti mostra un documento', docs.map(d => d.nome).filter(Boolean).join(', '), 'Leggi', () => { PG = 'world'; Mondo.vai('master'); if (docs.length === 1 && Mondo.apriVoce) Mondo.apriVoce(docs[0].id); segnaVisti(docs.map(d => 'doc:' + d.id + ':' + d.at)); render(); window.scrollTo(0, 0); }));
    if (!righe.length) return null;
    return mk('div', { cls: 'tv-avvisi' }, righe);
  }
  const documentiNuovi = () => { const s = S(), c = s && s.condivisi(), v = visti(); return elenco(c || {}).filter(d => d.tipo === 'Documento' && !v.has('doc:' + d.id + ':' + d.at)); };
  function riga(titolo, sotto, azione, fn) {
    const b = mk('button', { cls: 'gold tv-avviso-btn' }, [azione]);
    b.addEventListener('click', fn);
    return mk('div', { cls: 'tv-avviso', role: 'status' }, [mk('span', { cls: 'tv-punto', 'aria-hidden': 'true' }), mk('div', { cls: 'tv-avviso-testo' }, [mk('b', {}, [titolo]), mk('span', {}, [sotto])]), b]);
  }
  function descrDono(d) {
    const parti = [];
    if (d.livello) parti.push('un livello in più');
    if (Number(d.pe) > 0) parti.push(Number(d.pe).toLocaleString('it-IT') + ' PE');
    const m = moneteTesto(d.monete); if (m) parti.push(m);
    (d.oggetti || []).forEach(o => parti.push((Number(o.qt) > 1 ? o.qt + ' × ' : '') + o.nome));
    return parti.join(', ');
  }

  // ── Doni del master ──
  function apriDoni() {
    const s = S(), p = s && s.posta();
    const box = mk('div', { cls: 'card tv-box' });
    box.appendChild(mk('div', { cls: 'sp-testa' }, [mk('h2', { cls: 'sp-titolo' }, ['Dal master']), BTN('Chiudi', () => { closeModal(); render(); }, 'ghost sm')]));
    const doni = p ? elenco(p.doni) : [];
    if (!doni.length) { box.appendChild(mk('p', { cls: 'sp-nota' }, ['Hai già preso tutto.'])); showModal(box); return; }
    doni.forEach(d => {
      const c = mk('div', { cls: 'tv-dono' });
      if (d.at) c.appendChild(mk('div', { cls: 'tv-quando' }, [quando(d.at)]));
      const lista = mk('ul', { cls: 'tv-lista' });
      if (d.livello) lista.appendChild(mk('li', {}, [mk('b', {}, ['Sali di livello']), (C.lv || 1) < 20 ? ' (al ' + ((C.lv || 1) + 1) + '°)' : '']));
      if (Number(d.pe) > 0) lista.appendChild(mk('li', {}, [mk('b', {}, [Number(d.pe).toLocaleString('it-IT') + ' PE']), ' (punti esperienza)']));
      const m = moneteTesto(d.monete); if (m) lista.appendChild(mk('li', {}, [mk('b', {}, [m])]));
      (d.oggetti || []).forEach(o => lista.appendChild(mk('li', {}, [(Number(o.qt) > 1 ? o.qt + ' × ' : ''), mk('b', {}, [o.nome || 'Oggetto']), o.nota ? ' · ' + o.nota : ''])));
      c.appendChild(lista);
      if (d.nota) c.appendChild(mk('p', { cls: 'tv-nota' }, [d.nota]));
      const b = BTN('Prendi', () => prendi(d, c), 'gold');
      c.appendChild(b);
      box.appendChild(c);
    });
    showModal(box);
  }
  async function prendi(d, el) {
    const s = S(); const ref = s && s.refPg(); if (!ref) return;
    // Prima si toglie dal canale (così non si prende due volte da due dispositivi), poi si mette nella scheda
    let preso = false;
    try { const r = await ref.child('doni/' + d.id).transaction(cur => cur ? null : undefined); preso = r.committed; } catch (e) {}
    if (!preso) { el.replaceWith(mk('p', { cls: 'sp-nota' }, ['Questo dono è già stato preso, forse da un altro dispositivo.'])); return; }
    const lvPrima = C.lv || 1;
    if (Number(d.pe) > 0) C.xp = (Number(C.xp) || 0) + Number(d.pe);
    if (!C.coins) C.coins = {};
    MONETE.forEach(([k]) => { const n = Number((d.monete || {})[k]) || 0; if (n > 0) C.coins[k] = (Number(C.coins[k]) || 0) + n; });
    (d.oggetti || []).forEach(o => metti(o.nome, Number(o.qt) || 1, o.nota || ''));
    save();
    const dove = [Number(d.pe) > 0 ? 'i PE sono in Scheda' : '', moneteTesto(d.monete) ? 'le monete in Inventario' : '', (d.oggetti || []).length ? 'gli oggetti nello Zaino' : ''].filter(Boolean);
    const fatto = mk('div', { cls: 'tv-dono tv-fatto' }, [mk('b', {}, ['Preso: ' + descrDono(d)]),
      dove.length ? mk('span', { cls: 'tv-quando' }, [dove.join(', ').replace(/^./, x => x.toUpperCase()) + '.']) : null]);
    const prossimo = XP_TABLE[lvPrima];
    if (d.livello && lvPrima < 20) {
      fatto.appendChild(mk('p', { cls: 'tv-nota' }, ['Il master ti fa salire al livello ' + (lvPrima + 1) + '.']));
      if (typeof Livello !== 'undefined') fatto.appendChild(BTN('Sali di livello', () => { closeModal(); PG = 'main'; render(); Livello.apri(); }, 'gold'));
    } else if (Number(d.pe) > 0 && lvPrima < 20 && (C.xp || 0) >= prossimo) {
      fatto.appendChild(mk('p', { cls: 'tv-nota' }, ['Ora hai ' + Number(C.xp).toLocaleString('it-IT') + ' PE: abbastanza per il livello ' + (lvPrima + 1) + '.']));
      if (typeof Livello !== 'undefined') fatto.appendChild(BTN('Sali di livello', () => { closeModal(); PG = 'main'; render(); Livello.apri(); }, 'gold'));
    }
    el.replaceWith(fatto);
  }
  // Un oggetto nell'inventario: se c'è già con lo stesso nome, aumenta la quantità
  // Pozioni, pergamene e simili vanno tra i Consumabili, il resto nell'Equipaggiamento
  const RE_CONSUMABILE = /pozion|pergamen|elisir|filtro|antidoto|unguento|razion|freccia|frecce|dardo|dardi|potion|scroll/i;
  function metti(nome, qt, desc, extra) {
    nome = String(nome || '').trim(); if (!nome) return;
    nome = nome.charAt(0).toUpperCase() + nome.slice(1);
    const sez = RE_CONSUMABILE.test(nome) ? 'con_' : 'gen';
    if (!Array.isArray(C[sez])) C[sez] = [];
    const c = ['gen', 'con_'].flatMap(k => C[k] || []).find(o => (o.name || '').trim().toLowerCase() === nome.toLowerCase());
    if (c) c.qty = (Number(c.qty) || 1) + qt;
    else C[sez].push(sez === 'con_' ? { name: nome, qty: qt, desc: desc || '' } : { name: nome, qty: qt, weight: (extra && extra.peso) || '', desc: desc || '' });
  }
  const daChi = da => da === 'il master' ? 'messo dal master' : 'messo da ' + da;

  // L'immagine mandata solo a te: un tocco e si vede intera
  function figura(src) {
    const foto = alt => mk('img', { src, alt, referrerpolicy: 'no-referrer' });
    const b = mk('button', { type: 'button', cls: 'tv-figura', 'aria-label': 'Ingrandisci l\'immagine' }, [foto('Immagine mandata dal master')]);
    b.addEventListener('click', () => {
      const chiudi = () => { g.remove(); document.removeEventListener('keydown', esc); b.focus(); }, esc = e => { if (e.key === 'Escape') chiudi(); };
      const x = BTN('Chiudi', chiudi, 'gold');
      const g = mk('div', { cls: 'dm-grande tv-intera', role: 'dialog', 'aria-label': 'Immagine' }, [foto('Immagine mandata dal master'), x]);
      document.body.appendChild(g); document.addEventListener('keydown', esc); x.focus();
    });
    return b;
  }

  // ── Dal master (nel Diario): messaggi e riassunti, sopra le voci mostrate ──
  function blocchiMaster(p) {
    const s = S(); if (!s) return 0;
    const posta = s.posta(), gr = s.gruppo();
    let n = 0;
    const msg = posta ? elenco(posta.messaggi) : [];
    if (msg.length) {
      n += msg.length;
      const v = visti();
      const sez = mk('section', { cls: 'tv-sez' }, [mk('h3', { cls: 'tv-sez-titolo' }, ['Messaggi solo per te'])]);
      msg.forEach(m => {
        const card = mk('div', { cls: 'tv-msg' + (v.has(m.id) ? '' : ' nuovo') }, [
          mk('div', { cls: 'tv-quando' }, [(v.has(m.id) ? '' : 'Nuovo · ') + quando(m.at)]),
          m.testo ? mk('div', { cls: 'tv-msg-testo' }, [m.testo]) : null,
          /^https?:\/\//.test(m.immagine || '') ? figura(m.immagine) : null,
        ]);
        const del = BTN('Elimina', async () => {
          if (!confirm('Eliminare questo messaggio? Non si potrà più leggere, né qui né sugli altri tuoi dispositivi.')) return;
          try { await s.refPg().child('messaggi/' + m.id).remove(); } catch (e) {}
        }, 'ghost sm');
        card.appendChild(del);
        sez.appendChild(card);
      });
      p.appendChild(sez);
      segnaVisti(msg.map(m => m.id));
    }
    // Regole della casa, aspettative, linee e veli: quello che il master ha scelto di far leggere
    const reg = gr && gr.regole;
    if (reg) {
      n++;
      const det = mk('details', { cls: 'tv-ria tv-regole' }, [mk('summary', {}, [mk('b', {}, ['Regole del tavolo']), reg.at ? mk('span', { cls: 'tv-quando' }, [quando(reg.at)]) : null])]);
      const riga = (t, v) => det.appendChild(mk('p', { cls: 'tv-ria-testo' }, [mk('b', {}, [t + ' ']), v]));
      if (reg.note) det.appendChild(mk('div', { cls: 'tv-ria-testo' }, [reg.note]));
      Object.values(reg.aspettative || {}).forEach(x => riga(x.nome + ':', x.valore));
      if (reg.linee) riga('Linee, non compaiono mai:', Object.values(reg.linee).join(', '));
      if (reg.veli) riga('Veli, solo fuori scena:', Object.values(reg.veli).join(', '));
      Object.values(reg.strumenti || {}).forEach(x => riga(x.nome + '.', x.testo));
      p.appendChild(mk('section', { cls: 'tv-sez' }, [mk('h3', { cls: 'tv-sez-titolo' }, ['Al tavolo']), det]));
    }
    const ria = gr ? elenco(gr.riassunti) : [];
    if (ria.length) {
      n += ria.length;
      const sez = mk('section', { cls: 'tv-sez' }, [mk('h3', { cls: 'tv-sez-titolo' }, ['Le sessioni'])]);
      ria.sort((a, b) => (b.numero || 0) - (a.numero || 0) || (b.at || 0) - (a.at || 0)).forEach(r => {
        const det = mk('details', { cls: 'tv-ria' });
        det.appendChild(mk('summary', {}, [mk('b', {}, ['Sessione ' + (r.numero || '') + (r.titolo ? ': ' + r.titolo : '')]), r.data ? mk('span', { cls: 'tv-quando' }, [r.data]) : null]));
        det.appendChild(mk('div', { cls: 'tv-ria-testo' }, [r.testo || '']));
        const gia = (C.notes || []).some(x => x && x._riassunto === r.id);
        det.appendChild(gia ? mk('p', { cls: 'tv-quando' }, ['Già copiato nelle tue note.'])
          : BTN('Copia nelle mie note', () => {
            if (!Array.isArray(C.notes)) C.notes = [];
            C.notes.unshift({ title: 'Sessione ' + (r.numero || '') + (r.titolo ? ': ' + r.titolo : ''), body: r.testo || '', tag: 'Sessione', date: r.data || new Date().toLocaleDateString('it-IT'), _riassunto: r.id });
            save(); render();
          }, 'ghost sm'));
        sez.appendChild(det);
      });
      p.appendChild(sez);
    }
    return n;
  }
  const nuoviMessaggi = () => { const s = S(), p = s && s.posta(); if (!p) return 0; const v = visti(); return elenco(p.messaggi).filter(m => !v.has(m.id)).length; };
  const quantiRiassunti = () => { const s = S(), g = s && s.gruppo(); return g ? Object.keys(g.riassunti || {}).length + (g.regole ? 1 : 0) : 0; };

  // ── Borsa del gruppo (in Inventario) ──
  function borsa() {
    const s = S(); if (!s || !(C.dmCampaignCode || '').trim()) return null;
    const gr = s.gruppo();
    const card = CARD([LBL('Borsa del gruppo')]);
    if (!gr) { card.appendChild(mk('p', { cls: 'tv-spiega' }, [navigator.onLine ? 'Collegamento con la campagna in corso…' : 'La borsa del gruppo si vede solo con internet.'])); return card; }
    const b = gr.borsa || {};
    card.appendChild(mk('p', { cls: 'tv-spiega' }, ['Monete e oggetti di tutto il gruppo. La vede anche il master; quello che c\'è dentro non pesa su nessuno.']));

    // Monete
    const mon = b.monete || {};
    const totale = moneteTesto(mon);
    card.appendChild(mk('div', { cls: 'tv-borsa-monete' }, [mk('span', { cls: 'tv-et' }, ['Monete']), mk('b', {}, [totale || 'nessuna'])]));
    const nIn = mk('input', { type: 'number', min: '1', inputmode: 'numeric', placeholder: 'Quante', 'aria-label': 'Quante monete', cls: 'tv-num' });
    const kSel = mk('select', { 'aria-label': 'Quale moneta', cls: 'tv-sel' });
    MONETE.forEach(([k, nome]) => { const o = mk('option', { value: k }, [nome]); if (k === 'gp') o.selected = true; kSel.appendChild(o); });
    const esito = mk('p', { cls: 'tv-esito', role: 'status' });
    const muovi = async verso => {
      const n = Math.floor(Number(nIn.value) || 0), k = kSel.value; if (n < 1) { nIn.focus(); return; }
      if (verso === 'dentro' && (Number((C.coins || {})[k]) || 0) < n) { esito.textContent = 'Addosso hai solo ' + (Number((C.coins || {})[k]) || 0) + ' ' + SIGLA[k] + '.'; return; }
      let ok = false;
      try { const r = await s.refGruppo().child('borsa/monete/' + k).transaction(cur => { cur = Number(cur) || 0; if (verso === 'fuori' && cur < n) return; return verso === 'dentro' ? cur + n : cur - n; }); ok = r.committed; } catch (e) {}
      if (!ok) { esito.textContent = verso === 'fuori' ? 'Nella borsa non ce ne sono abbastanza.' : 'Non è andata: controlla la connessione.'; return; }
      if (!C.coins) C.coins = {};
      C.coins[k] = (Number(C.coins[k]) || 0) + (verso === 'dentro' ? -n : n);
      registro((verso === 'dentro' ? 'ha messo ' : 'ha preso ') + n + ' ' + SIGLA[k]);
      save(); render();
    };
    card.appendChild(mk('div', { cls: 'tv-riga-azioni' }, [nIn, kSel, BTN('Metti', () => muovi('dentro'), 'sm'), BTN('Prendi', () => muovi('fuori'), 'sm')]));
    card.appendChild(esito);

    // Oggetti
    const ogg = elenco(b.oggetti).sort((x, y) => (x.nome || '').localeCompare(y.nome || '', 'it'));
    card.appendChild(mk('div', { cls: 'tv-et tv-et-su' }, ['Oggetti']));
    if (!ogg.length) card.appendChild(mk('p', { cls: 'tv-spiega' }, ['Ancora vuota.']));
    ogg.forEach(o => {
      const prendiN = async tutti => {
        let q = 0;
        try {
          const r = await s.refGruppo().child('borsa/oggetti/' + o.id).transaction(cur => { if (!cur) return; const qt = Number(cur.qt) || 1; q = tutti ? qt : 1; return qt - q > 0 ? { ...cur, qt: qt - q } : null; });
          if (!r.committed) q = 0;
        } catch (e) { q = 0; }
        if (!q) { esito.textContent = 'Qualcuno l\'ha già preso.'; return; }
        metti(o.nome, q, o.desc || '', { peso: o.peso });
        registro('ha preso ' + (q > 1 ? q + ' × ' : '') + o.nome);
        save(); render();
      };
      card.appendChild(mk('div', { cls: 'tv-ogg' }, [
        mk('div', { cls: 'tv-ogg-nome' }, [mk('b', {}, [(Number(o.qt) > 1 ? o.qt + ' × ' : '') + (o.nome || 'Oggetto')]), o.da ? mk('span', {}, [daChi(o.da)]) : null]),
        BTN(Number(o.qt) > 1 ? 'Prendo 1' : 'Prendo', () => prendiN(false), 'sm'),
        Number(o.qt) > 1 ? BTN('Tutti', () => prendiN(true), 'ghost sm') : null,
      ]));
    });

    // Mettere un oggetto: dal proprio inventario o scritto a mano
    const mio = mk('select', { 'aria-label': 'Un oggetto del tuo inventario', cls: 'tv-sel tv-largo' });
    mio.appendChild(mk('option', { value: '' }, ['Dal tuo inventario…']));
    SEZ_INV.forEach(([k, et]) => {
      const voci = (C[k] || []).map((o, i) => ({ o, i })).filter(({ o }) => o && (o.name || o.n));
      if (!voci.length) return;
      const g = mk('optgroup', { label: et });
      voci.forEach(({ o, i }) => g.appendChild(mk('option', { value: k + ':' + i }, [(o.name || o.n) + (Number(o.qty) > 1 ? ' (' + o.qty + ')' : '')])));
      mio.appendChild(g);
    });
    const nomeIn = mk('input', { type: 'text', placeholder: 'Oppure scrivi: corda di canapa', 'aria-label': 'Nome dell\'oggetto da mettere nella borsa', cls: 'tv-largo' });
    const mettiB = BTN('Metti nella borsa', async () => {
      let nome = nomeIn.value.trim(), dati = {}, da = null;
      if (mio.value) {
        const [k, i] = mio.value.split(':'); const o = (C[k] || [])[Number(i)];
        if (o) { nome = o.name || o.n; dati = { desc: o.desc || '', peso: o.weight || '' }; da = { k, i: Number(i), o }; }
      }
      if (!nome) { nomeIn.focus(); return; }
      try { await s.refGruppo().child('borsa/oggetti').push({ nome, qt: 1, da: C.name || '', at: Date.now(), ...dati }); }
      catch (e) { esito.textContent = 'Non è andata: controlla la connessione.'; return; }
      if (da) { if (Number(da.o.qty) > 1) da.o.qty = Number(da.o.qty) - 1; else C[da.k].splice(da.i, 1); }
      registro('ha messo ' + nome);
      save(); render();
    }, 'gold sm');
    card.appendChild(mk('div', { cls: 'tv-metti' }, [mio, nomeIn, mettiB]));

    // Chi ha fatto cosa
    const reg = elenco(b.registro).slice(0, 6);
    if (reg.length) {
      const det = mk('details', { cls: 'tv-registro' }, [mk('summary', {}, ['Chi ha preso o messo cosa'])]);
      reg.forEach(r => det.appendChild(mk('div', {}, [mk('b', {}, [r.chi || 'Qualcuno']), ' ' + (r.cosa || ''), mk('span', { cls: 'tv-quando' }, [' · ' + quando(r.at)])])));
      card.appendChild(det);
    }
    return card;
  }
  // Le ultime mosse nella borsa (si tengono le 30 più recenti)
  async function registro(cosa) {
    const s = S(); const r = s && s.refGruppo(); if (!r) return;
    try {
      await r.child('borsa/registro').push({ chi: C.name || 'Qualcuno', cosa, at: Date.now() });
      const snap = await r.child('borsa/registro').once('value');
      const tutte = elenco(snap.val());
      if (tutte.length > 30) await Promise.all(tutte.slice(30).map(x => r.child('borsa/registro/' + x.id).remove()));
    } catch (e) {}
  }

  return { avvisi, metti, segnaVisti, apriDoni, blocchiMaster, nuoviMessaggi, quantiRiassunti, borsa };
})();
