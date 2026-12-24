/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// DA DOVE VIENE QUESTO NUMERO
// Toccando la CA, un senso passivo, un tiro salvezza, un'abilità, la CD
// o l'attacco degli incantesimi si apre una finestra con i conti fatti
// dalla scheda, riga per riga, con il totale in fondo. Serve a chi
// impara e a chi vuole controllare: niente si cambia da qui.
// ══════════════════════════════════════════════════════════════

const Spiega = (() => {
  const NOMI = { str: 'Forza', dex: 'Destrezza', con: 'Costituzione', int: 'Intelligenza', wis: 'Saggezza', cha: 'Carisma' };
  const PASS = { perc: ['percezione', 'Percezione passiva'], intu: ['intuizione', 'Intuizione passiva'], indag: ['indagare', 'Indagare passivo'] };
  const segno = n => (n >= 0 ? '+' : '−') + Math.abs(n);
  const pb = () => C.prof || profByLevel(C.lv || 1);
  const nomeAb = n => n.charAt(0).toUpperCase() + n.slice(1);

  // Le righe di un'abilità: caratteristica, competenza o maestria, bonus extra
  const righeAbilita = k => {
    const s = (C.sk || {})[k]; if (!s) return [];
    const r = [[NOMI[s.s] + ' (modificatore)', sm(C[s.s])]];
    if (s.e) r.push(['Maestria (due volte la competenza)', pb() * 2]);
    else if (s.p) r.push(['Competenza', pb()]);
    const x = Number((C.skBonus || {})[k]) || 0;
    if (x) r.push(['Bonus extra che hai segnato', x]);
    return r;
  };

  const conti = (tipo, k) => {
    if (tipo === 'ca') {
      const r = [];
      const arm = C.equip && C.equip.armor;
      const a = arm && typeof ARMOR_DB !== 'undefined' ? ARMOR_DB.find(x => x.name === (typeof nomeArmatura === 'function' ? nomeArmatura(arm) : arm)) : null;
      const des = sm(C.dex);
      if (a && a.type === 'light') r.push([a.name, a.ca], ['Destrezza (modificatore)', des]);
      else if (a && a.type === 'medium') r.push([a.name, a.ca], ['Destrezza (al massimo +2)', Math.min(2, des)]);
      else if (a && a.type === 'heavy') r.push([a.name + ' (la Destrezza non conta)', a.ca]);
      else if (a && a.type === 'mage') r.push([a.name, a.ca], ['Destrezza (modificatore)', des]);
      else if (/nessuna|senza armatura/i.test(arm || '')) r.push(['Senza armatura', 10], ['Destrezza (modificatore)', des]);
      else r.push(['CA base scritta a mano', C.bac || 10]);
      // Se la base calcolata non torna con quella salvata, vale quella salvata
      const somma = r.reduce((t, x) => t + x[1], 0);
      if (somma !== (C.bac || 10)) { r.length = 0; r.push(['CA base', C.bac || 10]); }
      (C.acm || []).filter(m => m.on).forEach(m => r.push([m.n || 'Modificatore', Number(m.v) || 0]));
      return { titolo: 'Classe armatura', partenza: null, righe: r, nota: 'I modificatori si accendono e spengono con Modifica, in Difesa e sensi.' };
    }
    if (tipo === 'passiva') {
      const [ab, et] = PASS[k];
      const r = righeAbilita(ab);
      const b = (C.passBonus || {})[k] || 0; if (b) r.push(['Bonus passivo che hai segnato', b]);
      const f = (C.featPassBonus || {})[k] || 0; if (f) r.push(['Talenti', f]);
      return { titolo: et, partenza: ['Si parte da', 10], righe: r, nota: 'Il master la usa quando non tiri: è come se avessi fatto 10 col dado.' };
    }
    if (tipo === 'abilita') {
      const s = (C.sk || {})[k];
      return { titolo: nomeAb(k), partenza: null, righe: righeAbilita(k), nota: s && !s.p && !s.e ? 'Non hai competenza in questa abilità: conta solo la caratteristica.' : 'Quando tiri, questo numero si aggiunge al d20.' };
    }
    if (tipo === 'ts') {
      const r = [[NOMI[k] + ' (modificatore)', sm(C[k])]];
      if ((C.sp || {})[k]) r.push(['Competenza', pb()]);
      const x = (C.spBonus || {})[k] || 0; if (x) r.push(['Bonus extra che hai segnato', x]);
      return { titolo: 'Tiro salvezza su ' + NOMI[k], partenza: null, righe: r, nota: (C.sp || {})[k] ? 'La tua classe ti dà competenza in questo tiro salvezza.' : 'Non hai competenza in questo tiro salvezza.' };
    }
    if (tipo === 'cd' || tipo === 'att') {
      const car = C.sca || 'int';
      const r = [['Competenza', C.prof || 2], [NOMI[car] + ' (la tua caratteristica da incantatore)', sm(C[car] || 10)]];
      (C[tipo === 'cd' ? 'dcMods' : 'attMods'] || []).filter(m => m.on).forEach(m => r.push([m.n || 'Modificatore', Number(m.v) || 0]));
      return tipo === 'cd'
        ? { titolo: 'CD degli incantesimi', partenza: ['Si parte da', 8], righe: r, nota: 'Chi subisce il tuo incantesimo deve fare almeno questo numero nel tiro salvezza.' }
        : { titolo: 'Attacco con incantesimi', partenza: null, righe: r, nota: 'Si aggiunge al d20 quando un incantesimo ti chiede un tiro per colpire.' };
    }
    return null;
  };

  const apri = (tipo, k) => {
    const c = conti(tipo, k); if (!c) return;
    const tot = (c.partenza ? c.partenza[1] : 0) + c.righe.reduce((t, x) => t + x[1], 0);
    const box = mk('div', { cls: 'card sp-box' });
    box.appendChild(mk('div', { cls: 'sp-testa' }, [mk('h2', { cls: 'sp-titolo' }, [c.titolo]), BTN('Chiudi', closeModal, 'ghost sm')]));
    box.appendChild(mk('p', { cls: 'sp-sotto' }, ['Da dove viene questo numero']));
    const lista = mk('div', { cls: 'sp-righe' });
    if (c.partenza) lista.appendChild(mk('div', { cls: 'sp-riga' }, [mk('span', {}, [c.partenza[0]]), mk('b', {}, [String(c.partenza[1])])]));
    c.righe.forEach(([et, v], i) => lista.appendChild(mk('div', { cls: 'sp-riga' }, [mk('span', {}, [et]), mk('b', {}, [(c.partenza || i > 0) ? segno(v) : (tipo === 'ca' ? String(v) : segno(v))])])));
    const totale = (tipo === 'abilita' || tipo === 'ts' || tipo === 'att') ? segno(tot) : String(tot);
    lista.appendChild(mk('div', { cls: 'sp-riga sp-tot' }, [mk('span', {}, ['Totale']), mk('b', {}, [totale])]));
    box.appendChild(lista);
    if (c.nota) box.appendChild(mk('p', { cls: 'sp-nota' }, [c.nota]));
    showModal(box);
  };

  return { apri };
})();
