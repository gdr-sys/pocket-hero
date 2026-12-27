/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// MONDO — gli appunti del giocatore fatti come la Wiki di Pocket GM
// Screen: linguette per sezione, locandine 2:3 con l'iniziale grande,
// e la scheda di ogni voce con il nome grande, le etichette a pillola
// e i testi da leggere. PNG e luoghi restano dove la scheda li teneva
// (C.npcs, C.locs); fazioni e lore sono nuovi (C.fazioni, C.lore).
// ══════════════════════════════════════════════════════════════

const Mondo = (() => {
  const SEZIONI = [
    { id: 'png', nome: 'PNG', uno: 'PNG', chiave: 'npcs', tinta: 155, sotto: 'race',
      vuoto: { n: '', rel: '', race: '', city: '', app: '', info: '' },
      fatti: [['rel', 'Relazione', 'Alleato, nemico, sconosciuto…'], ['race', 'Specie', 'Umano, elfo…'], ['city', 'Dove si trova', 'Città o luogo']],
      testi: [['app', 'Aspetto'], ['info', 'Cosa sappiamo']] },
    { id: 'luoghi', nome: 'Luoghi', uno: 'Luogo', chiave: 'locs', tinta: 85, sotto: 'type',
      vuoto: { n: '', type: '', not: '', info: '' },
      fatti: [['type', 'Tipo', 'Città, dungeon, locanda…']],
      testi: [['info', 'Com\'è'], ['not', 'Persone di rilievo']] },
    { id: 'fazioni', nome: 'Fazioni', uno: 'Fazione', chiave: 'fazioni', tinta: 300, sotto: 'scopo',
      vuoto: { n: '', rel: '', sede: '', scopo: '', info: '' },
      fatti: [['rel', 'Rapporto con noi', 'Alleati, rivali…'], ['sede', 'Sede', 'Dove si riuniscono']],
      testi: [['scopo', 'Cosa vogliono'], ['info', 'Cosa sappiamo']] },
    { id: 'lore', nome: 'Lore', uno: 'Voce di lore', chiave: 'lore', tinta: 230, sotto: 'tipo',
      vuoto: { n: '', tipo: '', info: '' },
      fatti: [['tipo', 'Argomento', 'Storia, religione, leggenda…']],
      testi: [['info', 'Cosa sappiamo']] },
  ];
  let sez = 'note', aperto = null, modifica = false, cerca = '';

  const h = (tag, attr, figli) => {
    const e = document.createElement(tag);
    if (attr) for (const [k, v] of Object.entries(attr)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    (figli || []).forEach(f => { if (f != null && f !== false) e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
    return e;
  };
  const S = () => SEZIONI.find(s => s.id === sez);
  const lista = s => { if (!Array.isArray(C[s.chiave])) C[s.chiave] = []; return C[s.chiave]; };
  const iniziale = n => ((n || '').trim().charAt(0) || '?').toUpperCase();
  const ridisegna = () => render();

  function nuova() {
    const s = S();
    lista(s).unshift({ ...s.vuoto });
    aperto = 0; modifica = true; save(); ridisegna();
    setTimeout(() => document.querySelector('.mw-campo-nome')?.focus(), 30);
  }

  function linguette() {
    const note = h('button', { type: 'button', role: 'tab', 'aria-selected': sez === 'note' ? 'true' : 'false', class: sez === 'note' ? 'on' : '',
      onclick: () => { sez = 'note'; aperto = null; modifica = false; Diario.chiudi(); ridisegna(); } }, ['Note', Diario.quante() ? h('span', { class: 'mw-conta', text: String(Diario.quante()) }) : null]);
    const collegato = !!(C.dmCampaignCode || '').trim() && typeof DmToolkitSync !== 'undefined';
    const nM = collegato ? Object.keys(DmToolkitSync.condivisi() || {}).length + (typeof Tavolo !== 'undefined' && sez !== 'master' ? Tavolo.nuoviMessaggi() : 0) : 0;
    const master = collegato ? h('button', { type: 'button', role: 'tab', 'aria-selected': sez === 'master' ? 'true' : 'false', class: sez === 'master' ? 'on' : '',
      onclick: () => { sez = 'master'; aperto = null; modifica = false; Diario.chiudi(); ridisegna(); } }, ['Dal master', nM ? h('span', { class: 'mw-conta', text: String(nM) }) : null]) : null;
    return h('div', { class: 'mw-linguette', role: 'tablist', 'aria-label': 'Sezioni del diario' }, [note, master, ...SEZIONI.map(s => {
      const n = lista(s).length;
      return h('button', { type: 'button', role: 'tab', 'aria-selected': s.id === sez ? 'true' : 'false', class: s.id === sez ? 'on' : '',
        onclick: () => { sez = s.id; aperto = null; modifica = false; cerca = ''; ridisegna(); } }, [s.nome, n ? h('span', { class: 'mw-conta', text: String(n) }) : null]);
    })]);
  }

  // ── Elenco: il mazzo di locandine ──
  function elenco(p) {
    const s = S();
    const voci = lista(s).map((v, i) => ({ v, i })).filter(({ v }) => !cerca || JSON.stringify(v).toLowerCase().includes(cerca.toLowerCase()));
    const barra = h('div', { class: 'mw-barra' });
    const inp = h('input', { type: 'search', class: 'mw-cerca', placeholder: 'Cerca in ' + s.nome, value: cerca, 'aria-label': 'Cerca in ' + s.nome });
    inp.addEventListener('input', () => { cerca = inp.value; const pos = inp.selectionStart; ridisegna(); const n = document.querySelector('.mw-cerca'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
    barra.appendChild(inp);
    barra.appendChild(h('button', { type: 'button', class: 'gold', onclick: nuova }, ['+ ' + s.uno]));
    p.appendChild(barra);

    const mazzo = h('div', { class: 'mw-mazzo' });
    if (!lista(s).length) {
      mazzo.appendChild(h('div', { class: 'mw-vuoto' }, [
        h('p', { text: s.id === 'png' ? 'Qui finiscono le persone che incontrate: chi sono, dove stanno, cosa vi hanno detto.' : s.id === 'luoghi' ? 'Qui finiscono i posti che visitate o di cui sentite parlare.' : s.id === 'fazioni' ? 'Gilde, culti, casate: chi sono e cosa vogliono.' : 'Leggende, storia e segreti del mondo che scoprite giocando.' }),
        h('button', { type: 'button', class: 'gold', onclick: nuova }, ['Aggiungi il primo']),
      ]));
    } else if (!voci.length) mazzo.appendChild(h('p', { class: 'mw-nessuno', text: 'Nessuna voce trovata.' }));
    voci.forEach(({ v, i }) => {
      const tag = s.fatti.map(([k]) => v[k]).filter(Boolean).slice(0, 2);
      mazzo.appendChild(h('button', { type: 'button', class: 'mw-carta', style: '--th:' + s.tinta, onclick: () => { aperto = i; modifica = false; ridisegna(); window.scrollTo(0, 0); } }, [
        h('span', { class: 'mw-mono', 'aria-hidden': 'true', text: iniziale(v.n) }),
        h('span', { class: 'mw-indice', text: s.uno }),
        h('span', { class: 'mw-nome', text: v.n || 'Senza nome' }),
        (v[s.testi[0][0]] || v.info) ? h('span', { class: 'mw-sotto', text: v[s.testi[0][0]] || v.info }) : null,
        tag.length ? h('span', { class: 'mw-tag' }, tag.map(t => h('span', { text: t }))) : null,
      ]));
    });
    p.appendChild(mazzo);
  }

  // ── Scheda di una voce ──
  function dettaglio(p) {
    const s = S(), arr = lista(s), v = arr[aperto];
    if (!v) { aperto = null; return elenco(p); }
    const torna = h('button', { type: 'button', class: 'mw-torna', onclick: () => { aperto = null; modifica = false; ridisegna(); } }, [
      h('span', { 'aria-hidden': 'true', text: '‹' }), ' ' + s.nome]);
    const faccia = h('div', { class: 'mw-faccia', style: '--th:' + s.tinta, 'aria-hidden': 'true' }, [h('span', { class: 'mw-iniz', text: iniziale(v.n) })]);
    const testa = h('div', { class: 'mw-testa' }, [torna, h('span', { class: 'mw-tipo', text: s.uno })]);
    const campo = (k, ph, cls, area) => {
      const e = h(area ? 'textarea' : 'input', { class: 'mw-campo ' + (cls || ''), placeholder: ph, rows: area ? '4' : null, 'aria-label': ph });
      e.value = v[k] || '';
      e.addEventListener('input', () => { v[k] = e.value; save(); });
      return e;
    };
    if (modifica) {
      testa.appendChild(campo('n', 'Nome', 'mw-campo-nome'));
      s.fatti.forEach(([k, et, ph]) => testa.appendChild(h('label', { class: 'mw-et' }, [h('span', { text: et }), campo(k, ph)])));
    } else {
      testa.appendChild(h('h2', { text: v.n || 'Senza nome' }));
      const fatti = s.fatti.filter(([k]) => v[k]);
      if (fatti.length) testa.appendChild(h('ul', { class: 'mw-fatti' }, fatti.map(([k, et]) => h('li', { title: et, text: v[k] }))));
    }
    testa.appendChild(h('div', { class: 'mw-azioni' }, [
      h('button', { type: 'button', class: 'gold', onclick: () => { modifica = !modifica; ridisegna(); } }, [modifica ? 'Fatto' : 'Modifica']),
      h('button', { type: 'button', class: 'ghost', onclick: () => {
        if (!confirm('Eliminare "' + (v.n || 'senza nome') + '"? Si può recuperare con Annulla ultima modifica nelle Impostazioni.')) return;
        arr.splice(aperto, 1); aperto = null; modifica = false; save(); ridisegna();
      } }, ['Elimina']),
    ]));
    p.appendChild(h('div', { class: 'mw-corte' }, [faccia, testa]));

    const testi = h('div', { class: 'mw-testi' });
    s.testi.forEach(([k, et]) => {
      if (modifica) testi.appendChild(h('label', { class: 'mw-sez' }, [h('h3', { text: et }), campo(k, et, '', true)]));
      else if (v[k]) testi.appendChild(h('section', { class: 'mw-sez' }, [h('h3', { text: et }), h('div', { text: v[k] })]));
    });
    if (!modifica && !s.testi.some(([k]) => v[k])) testi.appendChild(h('p', { class: 'mw-nessuno', text: 'Ancora niente da leggere: tocca Modifica per scrivere.' }));
    p.appendChild(testi);
  }

  // ── Dal master: quello che il master mostra da Pocket GM Screen ──
  // Si legge dal vivo e non si salva: senza internet non c'è, e se il master smette di mostrarlo sparisce.
  function dalMaster(p) {
    const tutto = typeof DmToolkitSync !== 'undefined' ? DmToolkitSync.condivisi() : null;
    if (tutto === null) {
      p.appendChild(h('div', { class: 'mw-vuoto' }, [h('p', { text: navigator.onLine ? 'Collegamento con la campagna in corso…' : 'Quello che il master ti mostra si vede solo con internet. Ora sei senza connessione.' })]));
      return;
    }
    const voci = Object.entries(tutto).map(([k, v]) => ({ k, v })).sort((a, b) => (b.v.at || 0) - (a.v.at || 0));
    const v = aperto != null && tutto[aperto];
    if (!v) {
      aperto = null;
      // Messaggi solo per te e riassunti delle sessioni, sopra le voci
      const altri = typeof Tavolo !== 'undefined' ? Tavolo.blocchiMaster(p) : 0;
      if (!voci.length) { if (!altri) p.appendChild(h('div', { class: 'mw-vuoto' }, [h('p', { text: 'Il master non ti ha ancora mostrato niente. Quando ti fa vedere un personaggio, un luogo o una fazione, ti scrive o ti manda il riassunto di una sessione, lo trovi qui.' })])); return; }
      if (altri) p.appendChild(h('h3', { class: 'tv-sez-titolo', text: 'Quello che ti ha mostrato' }));
      p.appendChild(h('p', { class: 'mw-dm-spiega', text: 'Te li mostra il master da Pocket GM Screen. Si vedono solo con internet e non restano nella scheda.' }));
      const docs = voci.filter(x => x.v.tipo === 'Documento'), altre = voci.filter(x => x.v.tipo !== 'Documento');
      if (typeof Tavolo !== 'undefined') Tavolo.segnaVisti(docs.map(x => 'doc:' + x.k + ':' + x.v.at));
      [[docs, 'Documenti'], [altre, docs.length ? 'Persone, luoghi e cose' : '']].filter(([l]) => l.length).forEach(([lista, titolo]) => {
      if (titolo) p.appendChild(h('h3', { class: 'tv-sez-titolo', text: titolo }));
      const mazzo = h('div', { class: 'mw-mazzo' });
      lista.forEach(({ k, v }) => mazzo.appendChild(h('button', { type: 'button', class: 'mw-carta' + (v.immagine ? ' mw-carta-img' : ''), style: '--th:20', onclick: () => { aperto = k; ridisegna(); window.scrollTo(0, 0); } }, [
        v.immagine ? h('img', { class: 'mw-dm-img', src: v.immagine, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }) : h('span', { class: 'mw-mono', 'aria-hidden': 'true', text: iniziale(v.nome) }),
        h('span', { class: 'mw-indice', text: v.tipo || 'Dal master' }),
        h('span', { class: 'mw-nome', text: v.nome || 'Senza nome' }),
        (v.campi && v.campi[0]) ? h('span', { class: 'mw-sotto', text: v.campi[0].testo }) : (v.nota ? h('span', { class: 'mw-sotto', text: v.nota }) : null),
      ])));
      p.appendChild(mazzo);
      });
      return;
    }
    const torna = h('button', { type: 'button', class: 'mw-torna', onclick: () => { aperto = null; ridisegna(); } }, [h('span', { 'aria-hidden': 'true', text: '‹' }), ' Dal master']);
    if (v.tipo === 'Documento') { documento(p, v, torna); return; }
    const faccia = v.immagine
      ? h('div', { class: 'mw-faccia mw-faccia-img' }, [h('img', { src: v.immagine, alt: 'Immagine di ' + (v.nome || ''), referrerpolicy: 'no-referrer' })])
      : h('div', { class: 'mw-faccia', style: '--th:20', 'aria-hidden': 'true' }, [h('span', { class: 'mw-iniz', text: iniziale(v.nome) })]);
    p.appendChild(h('div', { class: 'mw-corte' }, [faccia, h('div', { class: 'mw-testa' }, [torna, h('span', { class: 'mw-tipo', text: v.tipo || '' }), h('h2', { text: v.nome || 'Senza nome' })])]));
    const testi = h('div', { class: 'mw-testi' });
    if (v.nota) testi.appendChild(h('section', { class: 'mw-sez mw-dm-nota' }, [h('h3', { text: 'Dal master' }), h('div', { text: v.nota })]));
    (v.campi || []).forEach(c => testi.appendChild(h('section', { class: 'mw-sez' }, [h('h3', { text: c.et }), h('div', { text: c.testo })])));
    if (!v.nota && !(v.campi || []).length) testi.appendChild(h('p', { class: 'mw-nessuno', text: 'Il master ti ha mostrato solo il nome.' }));
    p.appendChild(testi);
  }

  // Una lettera, una taglia, un avviso: il foglio intero, che si ingrandisce con un tocco
  function documento(p, v, torna) {
    const d = h('div', { class: 'dm-doc' }, [torna, h('h2', { text: v.nome || 'Documento' })]);
    if (v.immagine) {
      const b = h('button', { type: 'button', class: 'dm-foglio', 'aria-label': 'Ingrandisci ' + (v.nome || 'il documento'), onclick: () => {
        const chiudi = () => { g.remove(); document.removeEventListener('keydown', esc); b.focus(); }, esc = e => { if (e.key === 'Escape') chiudi(); };
        const x = h('button', { type: 'button', class: 'gold', onclick: chiudi }, ['Chiudi']);
        const g = h('div', { class: 'dm-grande', role: 'dialog', 'aria-label': v.nome || 'Documento' }, [h('img', { src: v.immagine, alt: v.nome || '', referrerpolicy: 'no-referrer' }), x]);
        document.body.appendChild(g); document.addEventListener('keydown', esc); x.focus();
      } }, [h('img', { src: v.immagine, alt: v.nome || '', referrerpolicy: 'no-referrer' })]);
      d.appendChild(b);
    }
    const testi = h('div', { class: 'mw-testi' });
    if (v.nota) testi.appendChild(h('section', { class: 'mw-sez mw-dm-nota' }, [h('h3', { text: 'Dal master' }), h('div', { text: v.nota })]));
    (v.campi || []).forEach(c => testi.appendChild(h('section', { class: 'mw-sez' }, [h('h3', { text: c.et }), h('div', { text: c.testo })])));
    d.appendChild(testi); p.appendChild(d);
  }

  function pagina() {
    const p = document.createElement('div');
    p.className = 'page mw';
    p.appendChild(linguette());
    if (sez === 'master') dalMaster(p);
    else if (sez === 'note') Diario.contenuto(p);
    else if (aperto != null) dettaglio(p); else elenco(p);
    return p;
  }
  const vai = s => { sez = s; aperto = null; modifica = false; try { Diario.chiudi(); } catch (e) {} };
  return { pagina, vai, apriVoce: k => { aperto = k; }, sezione: () => sez };
})();

// La scheda chiama pgWorld() per la pagina Mondo
pgWorld = function () { return Mondo.pagina(); };

// Primo disegno con tutte le parti caricate (menu, guida, Mondo)
try { render(); } catch (e) { console.error(e); }
