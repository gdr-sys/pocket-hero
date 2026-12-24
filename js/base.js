/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// LA MIA BASE — una pagina che si accende dalle Impostazioni (Pagine in
// più), per chi ha un posto suo: una torre, una locanda, una nave, un
// covo. Tutta libera, senza regole ufficiali: nome e luogo, stanze,
// chi ci lavora, progetti in corso, tesoro e note. Spenta, non c'è.
// Dati in C.base.
// ══════════════════════════════════════════════════════════════

const Base = (() => {
  const vuota = () => ({ nome: '', tipo: '', luogo: '', descr: '', stanze: [], aiutanti: [], progetti: [], tesoro: '', note: '' });
  const B = () => { if (!C.base || typeof C.base !== 'object') C.base = vuota(); const b = C.base; ['stanze', 'aiutanti', 'progetti'].forEach(k => { if (!Array.isArray(b[k])) b[k] = []; }); return b; };
  const campo = (et, el) => mk('label', { cls: 'bs-campo' }, [mk('span', {}, [et]), el]);
  const testo = (v, cb, ph) => { const t = TA(v || '', cb, ph); t.classList.add('bs-testo'); return t; };

  // Un elenco di voci con nome e note (stanze, aiutanti)
  function lista(titolo, chiave, aiuto, campi, nuovo, vuotoTesto) {
    const b = B(), arr = b[chiave];
    const card = CARD([ROW([LBL(titolo), BTN('+ ' + nuovo, () => { arr.push(Object.fromEntries(campi.map(c => [c[0], '']))); save(); render(); }, 'sm')], { justifyContent: 'space-between', alignItems: 'center' })]);
    if (aiuto) card.appendChild(mk('p', { cls: 'bs-aiuto' }, [aiuto]));
    if (!arr.length) card.appendChild(mk('p', { cls: 'bs-vuoto' }, [vuotoTesto]));
    arr.forEach((v, i) => {
      const riga = mk('div', { cls: 'bs-voce' });
      const testa = mk('div', { cls: 'bs-voce-testa' });
      campi.filter(c => !c[2]).forEach(([k, ph]) => testa.appendChild(TI(v[k] || '', x => { v[k] = x; save(); }, ph)));
      testa.appendChild(BTN('Togli', () => { if (!confirm('Togliere "' + (v[campi[0][0]] || nuovo.toLowerCase()) + '"?')) return; arr.splice(i, 1); save(); render(); }, 'ghost sm'));
      riga.appendChild(testa);
      campi.filter(c => c[2]).forEach(([k, ph]) => riga.appendChild(testo(v[k], x => { v[k] = x; save(); }, ph)));
      card.appendChild(riga);
    });
    return card;
  }

  function pagina() {
    const b = B();
    const p = mk('div', { cls: 'page bs' });

    p.appendChild(CARD([
      LBL('La base'),
      mk('p', { cls: 'bs-aiuto' }, ['Il posto del tuo personaggio: una torre, una locanda, una nave, un covo. Scrivi quello che serve, niente è obbligatorio.']),
      campo('Nome', TI(b.nome, v => { b.nome = v; save(); }, 'La Torre del Corvo')),
      mk('div', { cls: 'bs-due' }, [
        campo('Che cos\'è', TI(b.tipo, v => { b.tipo = v; save(); }, 'Torre, locanda, nave…')),
        campo('Dove si trova', TI(b.luogo, v => { b.luogo = v; save(); }, 'Sulla collina sopra Valfredda')),
      ]),
      campo('Com\'è', testo(b.descr, v => { b.descr = v; save(); }, 'Pietra scura, tre piani, un giardino incolto…')),
    ]));

    p.appendChild(lista('Stanze e spazi', 'stanze', 'Le parti della base e a cosa servono.',
      [['nome', 'Biblioteca'], ['note', 'Cosa c\'è, a cosa serve', true]], 'Stanza', 'Ancora nessuna stanza.'));

    p.appendChild(lista('Chi ci vive o lavora', 'aiutanti', 'Aiutanti, servitori, guardie, animali.',
      [['nome', 'Nome'], ['ruolo', 'Ruolo'], ['note', 'Note', true]], 'Persona', 'Per ora ci sei solo tu.'));

    // Progetti con la spunta
    const pr = b.progetti;
    const prCard = CARD([ROW([LBL('Progetti in corso'), BTN('+ Progetto', () => { pr.push({ testo: '', fatto: false }); save(); render(); }, 'sm')], { justifyContent: 'space-between', alignItems: 'center' }),
      mk('p', { cls: 'bs-aiuto' }, ['Lavori, acquisti, cose da sistemare. Spunta quando sono fatti.'])]);
    if (!pr.length) prCard.appendChild(mk('p', { cls: 'bs-vuoto' }, ['Nessun progetto.']));
    pr.forEach((x, i) => prCard.appendChild(mk('div', { cls: 'bs-progetto' + (x.fatto ? ' fatto' : '') }, [
      CHK(!!x.fatto, v => { x.fatto = v; save(); render(); }),
      TI(x.testo || '', v => { x.testo = v; save(); }, 'Riparare il tetto'),
      BTN('Togli', () => { pr.splice(i, 1); save(); render(); }, 'ghost sm'),
    ])));
    p.appendChild(prCard);

    p.appendChild(CARD([LBL('Tesoro e note'),
      campo('Cosa c\'è in cassaforte', testo(b.tesoro, v => { b.tesoro = v; save(); }, '300 mo, la spada del nonno, una mappa…')),
      campo('Note', testo(b.note, v => { b.note = v; save(); }, 'Affitti, debiti, segreti, visite attese…')),
    ]));
    return p;
  }
  return { pagina };
})();
