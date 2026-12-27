/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// IL NEGOZIO — quando il master apre un negozio da Pocket GM Screen
// (pg_live/_gruppo/negozi/<id>), qui si vede cosa vende e si compra con
// le proprie monete o con quelle della borsa del gruppo: il resto si fa
// da solo e l'oggetto finisce nell'inventario. Le quantità sono comuni:
// se qualcuno prende l'ultimo pezzo, sparisce per tutti. Prezzi in rame.
// ══════════════════════════════════════════════════════════════

const Negozio = (() => {
  const VAL = [['pp', 1000], ['gp', 100], ['ep', 50], ['sp', 10], ['cp', 1]];
  const VISTI = 'ph_negozi_visti';
  let _id = '', _aperta = '', _qt = 1, _borsa = false, _detto = '', _firma = '', _lavora = false;
  const S = () => (typeof DmToolkitSync !== 'undefined' ? DmToolkitSync : null);
  const gr = () => { const s = S(); return (s && s.gruppo()) || {}; };
  const tutti = () => Object.entries(gr().negozi || {}).filter(([, n]) => n && n.nome != null).map(([id, n]) => ({ id, ...n })).sort((a, b) => (b.at || 0) - (a.at || 0));
  const totale = m => VAL.reduce((t, [k, v]) => t + (Number((m || {})[k]) || 0) * v, 0);
  const prezzo = r => { const p = []; [['mo', 100], ['ma', 10], ['mr', 1]].forEach(([s, v]) => { const q = Math.floor(r / v); if (q) p.push(q.toLocaleString('it-IT') + ' ' + s); r -= q * v; }); return p.join(' ') || 'Gratis'; };
  // Paga con le monete che ci sono, dalle più grandi; se serve ne cambia una e rende il resto. null se non bastano
  const paga = (m, mr) => {
    if (totale(m) < mr) return null;
    const n = { ...(m || {}) }; let r = mr;
    VAL.forEach(([k, v]) => { const q = Math.min(Number(n[k]) || 0, Math.floor(r / v)); if (q) { n[k] = Number(n[k]) - q; r -= q * v; } });
    if (r > 0) { const c = [...VAL].reverse().find(([k, v]) => v > r && Number(n[k]) > 0); n[c[0]] = Number(n[c[0]]) - 1; let resto = c[1] - r; [['gp', 100], ['sp', 10], ['cp', 1]].forEach(([k, v]) => { const q = Math.floor(resto / v); if (q) { n[k] = (Number(n[k]) || 0) + q; resto -= q * v; } }); }
    return n;
  };
  const dizionario = nome => { const k = String(nome || '').trim().toLowerCase(), db = C.baseEdition === '2024' && typeof EQUIP_DB_24 !== 'undefined' ? EQUIP_DB_24 : typeof EQUIP_DB_14 !== 'undefined' ? EQUIP_DB_14 : {}; return db[k] || null; };
  const spiega = o => o.nota || ((dizionario(o.nome) || {}).desc || '').replace(/[;,]?\s*costo [^;.]*/i, '');

  // ── Avviso in cima e tessera in Inventario ──
  const visti = () => { try { return JSON.parse(localStorage.getItem(VISTI)) || []; } catch (e) { return []; } };
  const chiave = n => n.id + ':' + (n.at || 0);
  const nuovi = () => { const v = visti(); return tutti().filter(n => !v.includes(chiave(n))); };
  function tessera() {
    const l = tutti(); if (!l.length) return null;
    return CARD([LBL('Negozi aperti'), ...l.map(n => mk('div', { cls: 'tv-ogg' }, [mk('div', { cls: 'tv-ogg-nome' }, [mk('b', {}, [n.nome || 'Negozio']), n.luogo ? mk('span', {}, [n.luogo]) : null]), BTN('Entra', () => apri(n.id), 'gold')]))]);
  }

  // ── Finestra ──
  function apri(id) {
    _id = id; _aperta = ''; _qt = 1; _detto = ''; _borsa = false;
    const n = tutti().find(x => x.id === id);
    if (n) try { localStorage.setItem(VISTI, JSON.stringify([...visti(), chiave(n)].slice(-60))); } catch (e) {}
    disegna(); render();
  }
  const chiudi = () => { _id = ''; closeModal(); render(); };
  const inVista = () => !!document.querySelector('#modal-root .ng');
  function aggiorna() { if (!_id || !inVista() || _lavora) return; const f = JSON.stringify([gr().negozi && gr().negozi[_id], (gr().borsa || {}).monete]); if (f !== _firma) disegna(); }
  function disegna() {
    const vecchio = document.querySelector('#modal-root .mbox-wrap'), ov = document.querySelector('#modal-root .ov'), giu = [vecchio, ov].map(x => x ? x.scrollTop : 0);
    const n = tutti().find(x => x.id === _id), box = mk('div', { cls: 'card ng' });
    _firma = JSON.stringify([gr().negozi && gr().negozi[_id], (gr().borsa || {}).monete]);
    box.appendChild(mk('div', { cls: 'sp-testa' }, [mk('div', {}, [mk('h2', { cls: 'sp-titolo' }, [n ? n.nome || 'Negozio' : 'Il negozio ha chiuso']), n && n.luogo ? mk('p', { cls: 'ng-dove' }, [n.luogo]) : null]), BTN('Esci', chiudi, 'ghost')]));
    if (!n) { box.appendChild(mk('p', { cls: 'sp-nota' }, [_detto || 'Quello che hai comprato è nel tuo inventario.'])); showModal(box); return; }
    if (n.nota) box.appendChild(mk('p', { cls: 'ng-voce' }, ['«' + n.nota + '»']));
    const mie = totale(C.coins), loro = totale((gr().borsa || {}).monete); if (!loro) _borsa = false;
    const ho = _borsa ? loro : mie;
    const tasto = (t, somma, b) => { const x = mk('button', { type: 'button', 'aria-pressed': String(_borsa === b) }, [mk('span', {}, [t]), mk('b', {}, [somma ? prezzo(somma) : 'Niente'])]); x.addEventListener('click', () => { _borsa = b; disegna(); }); return x; };
    box.appendChild(loro ? mk('div', { cls: 'ng-monete', role: 'group', 'aria-label': 'Con quali monete paghi' }, [tasto('Le tue monete', mie, false), tasto('Borsa del gruppo', loro, true)]) : mk('p', { cls: 'ng-ho' }, ['Hai addosso ', mk('b', {}, [mie ? prezzo(mie) : 'nessuna moneta'])]));
    box.appendChild(mk('p', { cls: 'ng-detto', role: 'status' }, [_detto]));
    const l = Object.entries(n.oggetti || {}).map(([id, o]) => ({ id, ...o })).sort((a, b) => (a.i || 0) - (b.i || 0));
    if (!l.length) box.appendChild(mk('p', { cls: 'sp-nota' }, ['Gli scaffali sono vuoti.']));
    l.forEach(o => {
      const finito = o.qt === 0, si = o.mr != null && !finito, su = _aperta === o.id, spi = spiega(o);
      const r = mk('div', { cls: 'ng-ogg' + (finito ? ' finito' : '') + (su ? ' su' : '') }, [
        mk('div', { cls: 'ng-chi' }, [mk('b', {}, [o.nome || 'Oggetto']), spi ? mk('span', {}, [spi]) : null, o.qt != null ? mk('small', {}, [finito ? 'Finito' : o.qt === 1 ? 'L\'ultimo rimasto' : 'Ne ha ' + o.qt]) : null]),
        mk('div', { cls: 'ng-costo' }, [o.mr != null ? prezzo(o.mr) : 'Chiedi il prezzo']),
      ]);
      if (si && !su) { const b = BTN('Compra', () => { _aperta = o.id; _qt = 1; _detto = ''; disegna(); }, 'ghost'); b.setAttribute('aria-label', 'Compra ' + o.nome); r.appendChild(b); }
      if (si && su) {
        const max = o.qt == null ? 99 : o.qt; _qt = Math.max(1, Math.min(_qt, max));
        const tot = o.mr * _qt, manca = tot - ho;
        const piu = (t, d, et) => { const b = BTN(t, () => { _qt += d; disegna(); }, 'ghost'); b.setAttribute('aria-label', et); b.disabled = _qt + d < 1 || _qt + d > max; return b; };
        const ok = BTN(manca > 0 ? 'Mancano ' + prezzo(manca) : (tot ? 'Paga ' + prezzo(tot) : 'Prendi'), () => compra(o), 'gold'); ok.disabled = manca > 0;
        r.appendChild(mk('div', { cls: 'ng-paga' }, [mk('div', { cls: 'ng-quanti' }, [piu('−', -1, 'Uno in meno'), mk('b', { 'aria-live': 'polite' }, [String(_qt)]), piu('+', 1, 'Uno in più')]), ok, BTN('Lascia stare', () => { _aperta = ''; disegna(); }, 'ghost')]));
      }
      box.appendChild(r);
    });
    showModal(box);
    const nv = document.querySelector('#modal-root .mbox-wrap'), no = document.querySelector('#modal-root .ov'); if (nv) nv.scrollTop = giu[0]; if (no) no.scrollTop = giu[1];
  }

  // Prima il pezzo (così due giocatori non prendono lo stesso), poi le monete; se le monete non vanno, il pezzo torna
  async function compra(o) {
    if (_lavora) return; const s = S(), rg = s && s.refGruppo(), q = _qt, tot = o.mr * q; if (!rg) return;
    const ref = rg.child('negozi/' + _id + '/oggetti/' + o.id), nome = o.nome || 'Oggetto', quanti = (q > 1 ? q + ' × ' : '') + nome;
    if (!_borsa && totale(C.coins) < tot) return;
    _lavora = true;
    const fine = t => { _lavora = false; _detto = t; _aperta = ''; disegna(); };
    let motivo = 'Non è andata: controlla la connessione.', ok = false;
    try {
      const r = await ref.transaction(c => { if (c === null) return c; if (c.mr !== o.mr) { motivo = 'Il prezzo è appena cambiato: riprova.'; return; } if (c.qt == null) return c; if (c.qt < q) { motivo = 'Troppo tardi: qualcuno ha appena comprato gli ultimi.'; return; } return { ...c, qt: c.qt - q }; });
      ok = r.committed && r.snapshot.exists(); if (r.committed && !ok) motivo = 'Questo oggetto non è più in vendita.';
    } catch (e) {}
    if (!ok) { fine(motivo); return; }
    if (_borsa) {
      let pagato = false;
      try { const r = await rg.child('borsa/monete').transaction(m => { if (m === null) return tot ? m : {}; const n = paga(m, tot); return n === null ? undefined : n; }); pagato = r.committed && (r.snapshot.exists() || !tot); } catch (e) {}
      if (!pagato) { try { await ref.child('qt').transaction(x => x == null ? x : x + q); } catch (e) {} fine('Nella borsa del gruppo non ci sono abbastanza monete.'); return; }
    } else C.coins = { ...C.coins, ...paga(C.coins, tot) };
    Tavolo.metti(nome, q, o.nota || (dizionario(nome) || {}).desc || '', { peso: (dizionario(nome) || {}).weight });
    save();
    try { rg.child('negozi/' + _id + '/acquisti').push({ chi: C.name || 'Qualcuno', nome, qt: q, mr: tot, at: Date.now(), ...(_borsa ? { borsa: true } : {}) }); if (_borsa) rg.child('borsa/registro').push({ chi: C.name || 'Qualcuno', cosa: 'ha comprato ' + quanti + ' (' + prezzo(tot) + ')', at: Date.now() }); } catch (e) {}
    fine('Comprato: ' + quanti + '. Lo trovi nell\'inventario.'); render();
  }
  return { tessera, apri, aggiorna, nuovi, _paga: paga };
})();
