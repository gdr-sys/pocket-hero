/* Pocket Hero — © 2026 Noemi Marcolini. Tutti i diritti riservati. */
// ══════════════════════════════════════════════════════════════
// COSA POSSO FARE — in Combattimento, tutto quello che il personaggio può fare diviso in
// Azione, Azione bonus, Reazione e Movimento: attacchi, incantesimi pronti (dal tempo di
// lancio), privilegi, tratti e talenti (dal loro tipo), e le azioni che hanno tutti.
// Il tipo di un privilegio si cambia nella pagina Privilegi; se è rimasto "Sempre attivo"
// ma il testo dice "azione bonus" o "reazione", qui si capisce da solo.
// ══════════════════════════════════════════════════════════════
const Azioni = (() => {
  const SCHEDE = [['a', 'Azione', 'Azione'], ['ab', 'Azione Bonus', 'Azione bonus'], ['r', 'Reazione', 'Reazione'], ['m', 'Movimento', 'Movimento']];
  const LANCIO = { A: 'a', AB: 'ab', R: 'r' };
  let scheda = 'a', aperta = '', comuni = false;

  const COMUNI = {
    a: {
      2014: [['Scatto', 'Ti muovi di nuovo: in questo turno hai movimento extra pari alla tua velocità.'], ['Disimpegno', 'Per questo turno il tuo movimento non provoca attacchi di opportunità.'], ['Schivata', 'Fino al tuo prossimo turno chi ti attacca ha svantaggio, se lo vedi, e tu hai vantaggio ai tiri salvezza su Destrezza.'], ['Aiuto', 'Un alleato ha vantaggio alla prossima prova, o al prossimo attacco contro un nemico entro 1,5 m da te.'], ['Nascondersi', 'Fai una prova di Destrezza (Furtività) per nasconderti.'], ['Preparare', 'Scegli cosa farai e quando: succede con la tua reazione, prima del tuo prossimo turno.'], ['Cercare', 'Fai una prova di Saggezza (Percezione) o Intelligenza (Indagare) per trovare qualcosa.'], ['Usare un oggetto', 'Usi un oggetto che richiede un\'azione, come una pozione. Il primo oggetto semplice del turno, come aprire una porta, non costa azioni.']],
      2024: [['Scatto', 'Ti muovi di nuovo: in questo turno hai movimento extra pari alla tua velocità.'], ['Disimpegno', 'Per questo turno il tuo movimento non provoca attacchi di opportunità.'], ['Schivata', 'Fino al tuo prossimo turno chi ti attacca ha svantaggio, se lo vedi, e tu hai vantaggio ai tiri salvezza su Destrezza.'], ['Aiuto', 'Dai vantaggio a un alleato in una prova, o al prossimo attacco contro un nemico entro 1,5 m da te.'], ['Nascondersi', 'Fai una prova di Destrezza (Furtività) con CD 15, se sei fuori vista o ben coperto.'], ['Influenzare', 'Provi a cambiare l\'atteggiamento di una creatura, con una prova di Carisma o di Saggezza (Addestrare animali).'], ['Preparare', 'Scegli cosa farai e quando: succede con la tua reazione, prima del tuo prossimo turno.'], ['Cercare', 'Fai una prova di Saggezza: Percezione, Intuizione, Medicina o Sopravvivenza.'], ['Studiare', 'Fai una prova di Intelligenza per ricordare o capire qualcosa.'], ['Utilizzare', 'Usi un oggetto non magico che richiede un\'azione.']],
    },
    ab: {
      2014: [['Combattere con due armi', 'Se attacchi con un\'arma leggera in mischia, puoi attaccare con un\'altra arma leggera che hai nell\'altra mano. Al danno non aggiungi il modificatore, a meno che sia negativo.']],
      2024: [['Attacco extra con arma leggera', 'Se con l\'azione di Attacco usi un\'arma leggera, puoi attaccare con un\'altra arma leggera. Al danno non aggiungi il modificatore, a meno che sia negativo.'], ['Bere una pozione', 'Bevi una pozione, o la dai a una creatura entro 1,5 m.']],
    },
    r: { comune: [['Attacco di opportunità', 'Quando un nemico che vedi esce dalla tua portata, lo colpisci con un attacco in mischia.'], ['Azione preparata', 'Se nel tuo turno hai usato Preparare e succede quello che aspettavi, agisci adesso.']] },
  };

  const ed = () => (C.baseEdition === '2024' ? '2024' : '2014');
  const chiaveDi = (tipo) => (SCHEDE.find((s) => s[1] === tipo) || [])[0];
  // Tipo scelto a mano; altrimenti lo dice il testo
  const tipoDi = (f) => {
    const k = chiaveDi(f.actionType);
    if (k) return k;
    if (f.actionType && f.actionType !== 'Passiva' && f.actionType !== 'Risorsa') return null;
    const d = String(f.desc || '');
    if (/^azione bonus\b|\b(con|come|usando|usare|spendere) (un['’]|una |la tua )?azione bonus/i.test(d)) return 'ab';
    if (/^reazione\b|\b(con|come|usando|usare) (una |la tua |la )?reazione/i.test(d)) return 'r';
    if (/^azione\b(?! bonus)|\b(con|come|usando) (un['’]|la tua )?azione(?! bonus)/i.test(d)) return 'a';
    return null;
  };

  const risorsaDi = (nome) => (C.res || []).find((r) => (r.max || 0) > 0 && (r.n || '').trim().toLowerCase() === String(nome || '').trim().toLowerCase());
  const livello = () => (C.classes || []).reduce((t, c) => t + (Number(c.lv) || 0), 0) || C.lv || 1;

  const raccogli = () => {
    const per = { a: [], ab: [], r: [], m: [] };
    (C.wa || []).forEach((w) => { if (w.n) per.a.push({ gruppo: 'Attacchi', nome: w.n, sotto: 'tocca per tirare', fai: () => showAttackRoll(w, false) }); });
    [[C.classFeatures, 'Privilegi'], [C.raceFeatures, 'Tratti e talenti'], [C.selectedFeats, 'Tratti e talenti']].forEach(([lista, gruppo]) => (lista || []).forEach((f) => {
      const k = f.name && tipoDi(f);
      if (!k) return;
      const r = risorsaDi(f.name);
      per[k].push({ gruppo, nome: f.name, sotto: r ? (r.cur ?? r.max) + ' di ' + r.max + ' usi' : (f.tag || ''), desc: f.desc || 'Nessuna descrizione: la puoi scrivere nella pagina Privilegi.', risorsa: r });
    }));
    const visti = new Set(), lv = livello();
    [[0, C.cn || []], ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((l) => [l, ((C.sl || {})[l] || []).filter((s) => s.pr || (s.usi && s.usi.max > 0))])].forEach(([l, lista]) => lista.forEach((s) => {
      if (!s.n || (s.dalLiv && lv < s.dalLiv)) return;
      const d = (C.csp || {})[s.n.toLowerCase()] || lkS(s.n) || {}, k = LANCIO[d.ca];
      const nome = d.it || s.n;
      if (!k || visti.has(nome)) return;
      visti.add(nome);
      per[k].push({ gruppo: 'Incantesimi', nome, sotto: l === 0 ? 'trucchetto' : l + '° livello', fai: () => showSpellModal(s.n, true) });
    }));
    const c = COMUNI, e = ed();
    ['a', 'ab', 'r'].forEach((k) => (c[k][e] || c[k].comune || []).forEach(([nome, desc]) => per[k].push({ gruppo: 'Per tutti', nome, sotto: '', desc })));
    const vel = (C.spd || C.speed || 30) + (C.featSpeedBonus || 0), forza = C.str || 10, modF = Math.floor((forza - 10) / 2);
    [['Muoverti', metri(vel), 'Puoi dividere il movimento prima e dopo le altre azioni. Il terreno difficile costa il doppio.'],
      ['Alzarti da terra', metri(vel / 2), 'Se sei prono, rialzarti costa metà della tua velocità. Muoverti strisciando costa il doppio.'],
      ['Salto in lungo', metri(forza), 'Con almeno 3 m di rincorsa. Da fermo salti la metà.'],
      ['Salto in alto', metri(Math.max(0, 3 + modF)), 'Con almeno 3 m di rincorsa. Da fermo salti la metà.'],
      ['Scalare o nuotare', '', 'Ogni metro costa il doppio, se non hai una velocità apposta.']].forEach(([nome, sotto, desc]) => per.m.push({ gruppo: 'Per tutti', nome, sotto, desc }));
    return per;
  };

  const el = (tag, cls, testo) => { const e = document.createElement(tag); if (cls) e.className = cls; if (testo != null) e.textContent = testo; return e; };

  const segna = (k, v) => { if (!C.turnActions) C.turnActions = { a: false, ab: false, r: false, m: false }; C.turnActions[k] = v; save(); updateHdr(); };

  const tessera = () => {
    const card = el('div', 'card az-card');
    const disegna = () => {
      const per = raccogli();
      card.replaceChildren(el('div', 'lbl', 'Cosa posso fare'));
      const barra = el('div', 'az-schede');
      barra.setAttribute('role', 'tablist');
      SCHEDE.forEach(([k, , nome]) => {
        const b = el('button', 'az-scheda az-' + k + (scheda === k ? ' attiva' : ''), nome);
        b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', scheda === k ? 'true' : 'false');
        const miei = per[k].filter((x) => x.gruppo !== 'Per tutti').length;
        if (miei) b.appendChild(el('span', 'az-conta', String(miei)));
        b.addEventListener('click', () => { scheda = k; aperta = ''; disegna(); });
        barra.appendChild(b);
      });
      card.appendChild(barra);
      const corpo = el('div', 'az-corpo az-' + scheda);
      corpo.setAttribute('role', 'tabpanel');
      ['Attacchi', 'Privilegi', 'Tratti e talenti', 'Incantesimi', 'Per tutti'].forEach((g) => {
        const voci = per[scheda].filter((x) => x.gruppo === g);
        if (!voci.length) return;
        // Le azioni di tutti stanno chiuse sotto quelle del personaggio
        const chiudibile = g === 'Per tutti' && per[scheda].length > voci.length;
        if (chiudibile) {
          const t = el('button', 'az-altre', comuni ? 'Nascondi quelle che hanno tutti' : 'Mostra quelle che hanno tutti (' + voci.length + ')');
          t.setAttribute('aria-expanded', comuni ? 'true' : 'false');
          t.addEventListener('click', () => { comuni = !comuni; disegna(); });
          corpo.appendChild(t);
          if (!comuni) return;
        } else corpo.appendChild(el('h4', 'az-gruppo', g));
        voci.forEach((x, i) => {
          const id = scheda + g + i + x.nome, su = aperta === id;
          const riga = el('button', 'az-riga');
          riga.append(el('span', 'az-nome', x.nome), el('span', 'az-sotto', x.sotto));
          if (x.fai) riga.addEventListener('click', x.fai);
          else { riga.setAttribute('aria-expanded', su ? 'true' : 'false'); riga.addEventListener('click', () => { aperta = su ? '' : id; disegna(); }); }
          corpo.appendChild(riga);
          if (!su) return;
          const det = el('div', 'az-det');
          det.appendChild(el('p', '', x.desc));
          const finita = x.risorsa && (x.risorsa.cur ?? x.risorsa.max) <= 0;
          const usata = !!(C.turnActions || {})[scheda];
          const u = el('button', 'sm', finita ? 'Usi finiti' : usata ? 'Già usata in questo turno' : x.risorsa ? 'Usa (resta ' + ((x.risorsa.cur ?? x.risorsa.max) - 1) + ')' : 'Segna come usata');
          u.disabled = finita || usata;
          const k = scheda;
          u.addEventListener('click', () => {
            if (x.risorsa) x.risorsa.cur = (x.risorsa.cur ?? x.risorsa.max) - 1;
            aperta = '';
            segna(k, true);
            render();
          });
          det.appendChild(u);
          corpo.appendChild(det);
        });
      });
      card.appendChild(corpo);
    };
    disegna();
    return card;
  };

  return { tessera, raccogli, tipoDi };
})();
