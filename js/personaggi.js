/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// PERSONAGGI — l'elenco dei personaggi, come "Le tue campagne" di
// Pocket GM Screen.
// · Con l'accesso: le schede dell'account (Supabase, lo stesso progetto
//   della Scheda personaggio D&D interattiva, quindi chi aveva un account
//   lì ritrova qui tutti i suoi personaggi).
// · Senza accesso: più personaggi su questo dispositivo, in localStorage
//   ('ph-personaggi' = { id: { data, agg } }, 'ph-attuale' = id aperto).
//   La copia di lavoro resta in 'dnd5', come nella scheda originale.
// ══════════════════════════════════════════════════════════════

const Personaggi = (() => {
  const ARCHIVIO = 'ph-personaggi', ATTUALE = 'ph-attuale';
  let cloud = null;          // ultime schede lette dall'account
  let caricando = false;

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
  const leggi = () => { try { return JSON.parse(localStorage.getItem(ARCHIVIO)) || {}; } catch (e) { return {}; } };
  const scrivi = a => { try { localStorage.setItem(ARCHIVIO, JSON.stringify(a)); } catch (e) { console.warn('Archivio pieno', e); } };
  const nuovoId = () => 'pg' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const inCloud = () => typeof sbUser !== 'undefined' && !!sbUser;
  const vuoto = d => !d || (!d.name && !(d.classes || []).some(c => c.name));
  const unisci = d => {
    const N = { ...JSON.parse(JSON.stringify(DEF)), ...d };
    if (!N.sk || !N.sk.acrobazia) N.sk = JSON.parse(JSON.stringify(DEF.sk));
    return N;
  };

  // La scheda aperta finisce sempre anche nell'archivio del dispositivo
  function archiviaAttuale() {
    if (inCloud() || typeof C === 'undefined') return;
    const a = leggi();
    let id = localStorage.getItem(ATTUALE);
    if (!id) { id = nuovoId(); localStorage.setItem(ATTUALE, id); }
    a[id] = { data: C, agg: Date.now() };
    scrivi(a);
  }
  let _t = null;
  const prima = save;
  save = function () { prima.apply(this, arguments); clearTimeout(_t); _t = setTimeout(archiviaAttuale, 900); };

  function apriLocale(id) {
    archiviaAttuale();
    const a = leggi();
    if (!a[id]) return;
    C = unisci(a[id].data);
    localStorage.setItem(ATTUALE, id);
    try { localStorage.setItem('dnd5', JSON.stringify(C)); } catch (e) {}
    PG = 'main'; render(); window.scrollTo(0, 0);
  }
  function nuovoLocale() {
    archiviaAttuale();
    localStorage.setItem(ATTUALE, nuovoId());
    C = JSON.parse(JSON.stringify(DEF));
    saveNow(); archiviaAttuale();
  }
  function duplicaLocale(id) {
    const a = leggi(); if (!a[id]) return;
    const copia = JSON.parse(JSON.stringify(a[id].data));
    copia.name = (copia.name || 'Personaggio') + ' (copia)';
    a[nuovoId()] = { data: copia, agg: Date.now() };
    scrivi(a); render();
  }
  function eliminaLocale(id) {
    const a = leggi(); const d = a[id]; if (!d) return;
    if (!confirm('Eliminare "' + (d.data.name || 'Senza nome') + '" da questo dispositivo? Non si può annullare.')) return;
    delete a[id]; scrivi(a);
    if (localStorage.getItem(ATTUALE) === id) {
      const altro = Object.keys(a)[0];
      if (altro) { localStorage.setItem(ATTUALE, altro); C = unisci(a[altro].data); }
      else { localStorage.removeItem(ATTUALE); C = JSON.parse(JSON.stringify(DEF)); }
      saveNow();
    }
    render();
  }

  // ── Con l'account ──
  async function leggiCloud() {
    if (!inCloud() || caricando) return;
    caricando = true;
    try {
      const res = await sb.from('schede').select('id,nome_scheda,data,updated_at').eq('user_id', sbUser.id).order('updated_at', { ascending: false });
      cloud = res.error ? [] : (res.data || []);
    } catch (e) { cloud = []; }
    caricando = false;
    if (PG === 'personaggi') render();
  }
  async function nuovoCloud() {
    if (sbSchedaId) await sbSaveToCloud();
    if ((cloud || []).length >= SB_MAX_SCHEDE) { alert('Hai già ' + SB_MAX_SCHEDE + ' personaggi: eliminane uno per crearne un altro.'); return false; }
    C = JSON.parse(JSON.stringify(DEF));
    const { data, error } = await sb.from('schede').insert({ user_id: sbUser.id, nome_scheda: 'Nuovo personaggio', data: C }).select().single();
    if (error) { alert('Non riesco a creare la scheda: ' + error.message); return false; }
    sbSchedaId = data.id;
    localStorage.setItem('dnd5_last_scheda_' + sbUser.id, data.id);
    cloud = null;
    return true;
  }

  // ── Per la guida: il personaggio guidato va in una scheda nuova, non sopra quella aperta ──
  async function primaDellaGuida() {
    if (vuoto(C)) return; // la scheda aperta è vuota: la riempie la guida
    if (inCloud()) await nuovoCloud(); else nuovoLocale();
  }

  async function crea(guidato) {
    // Con la guida il personaggio nasce solo alla fine (Guida.crea → primaDellaGuida): se si esce prima, non resta una scheda vuota
    if (guidato) { if (typeof Guida !== 'undefined') Guida.apri(true); return; }
    if (inCloud()) { if (!(await nuovoCloud())) return; } else nuovoLocale();
    PG = 'main'; render(); window.scrollTo(0, 0);
    if (guidato) Guida.apri(true);
  }

  const descr = d => {
    const ed = d.baseEdition || '2014';
    const cls = (d.classes || []).filter(c => c.name).map(c => c.name + ' ' + (c.lv || 1)).join(' / ') || d.cls || '';
    return [d.race, cls].filter(Boolean).join(' · ') + (cls || d.race ? ' · ' : '') + 'regole ' + ed;
  };

  function carta(d, attuale, azioni) {
    return h('div', { class: 'pg-carta' + (attuale ? ' attuale' : '') }, [
      h('span', { class: 'pg-mono', 'aria-hidden': 'true', text: ((d.name || '?').trim().charAt(0) || '?').toUpperCase() }),
      attuale ? h('span', { class: 'pg-qui', text: 'Aperto ora' }) : null,
      h('span', { class: 'pg-nome', text: d.name || 'Senza nome' }),
      h('span', { class: 'pg-sotto', text: descr(d) }),
      h('div', { class: 'pg-azioni' }, azioni),
    ]);
  }

  function pagina() {
    const p = h('div', { class: 'page mw pg-pagina' });
    const barra = h('div', { class: 'pg-barra' }, [
      h('button', { type: 'button', class: 'gold', onclick: () => crea(true) }, ['Nuovo personaggio passo passo']),
      h('button', { type: 'button', onclick: () => crea(false) }, ['Scheda vuota']),
    ]);
    p.appendChild(barra);
    const mazzo = h('div', { class: 'pg-mazzo' });
    if (inCloud()) {
      if (cloud === null) { leggiCloud(); mazzo.appendChild(h('p', { class: 'mw-nessuno', text: 'Leggo i personaggi del tuo account…' })); }
      else {
        if (!cloud.length) mazzo.appendChild(h('p', { class: 'mw-nessuno', text: 'Nel tuo account non ci sono ancora personaggi.' }));
        cloud.forEach(s => {
          const d = s.data || {};
          const qui = s.id === sbSchedaId;
          mazzo.appendChild(carta(qui ? C : d, qui, [
            qui ? h('button', { type: 'button', class: 'gold sm', onclick: () => { PG = 'main'; render(); } }, ['Torna alla scheda'])
              : h('button', { type: 'button', class: 'gold sm', onclick: async () => { if (sbSchedaId) await sbSaveToCloud(); PG = 'main'; cloud = null; sbOpenScheda(s.id); } }, ['Apri']),
            h('button', { type: 'button', class: 'ghost sm', onclick: ev => { cloud = null; sbDuplicaScheda(s.id, ev.currentTarget).then(() => { PG = 'personaggi'; render(); }); } }, ['Duplica']),
            !qui ? h('button', { type: 'button', class: 'ghost sm pg-via', onclick: async () => {
              if (!confirm('Eliminare "' + (d.name || 'Senza nome') + '" dal tuo account? Non si può annullare.')) return;
              await sb.from('schede').delete().eq('id', s.id).eq('user_id', sbUser.id); cloud = null; render();
            } }, ['Elimina']) : null,
          ]));
        });
      }
      p.appendChild(mazzo);
      p.appendChild(h('p', { class: 'pg-nota' }, ['Sei collegata come ' + (sbUser.email || '') + '. I personaggi stanno nel tuo account: li ritrovi su ogni dispositivo, anche nella Scheda personaggio D&D interattiva. ',
        h('button', { type: 'button', class: 'ghost sm', onclick: () => sbSignOut() }, ['Esci dall\'account'])]));
    } else {
      archiviaAttuale();
      const a = leggi(), att = localStorage.getItem(ATTUALE);
      Object.entries(a).sort((x, y) => (y[1].agg || 0) - (x[1].agg || 0)).forEach(([id, v]) => {
        const qui = id === att;
        mazzo.appendChild(carta(qui ? C : v.data, qui, [
          qui ? h('button', { type: 'button', class: 'gold sm', onclick: () => { PG = 'main'; render(); } }, ['Torna alla scheda'])
            : h('button', { type: 'button', class: 'gold sm', onclick: () => apriLocale(id) }, ['Apri']),
          h('button', { type: 'button', class: 'ghost sm', onclick: () => duplicaLocale(id) }, ['Duplica']),
          h('button', { type: 'button', class: 'ghost sm pg-via', onclick: () => eliminaLocale(id) }, ['Elimina']),
        ]));
      });
      p.appendChild(mazzo);
      p.appendChild(h('p', { class: 'pg-nota' }, ['Questi personaggi stanno solo su questo dispositivo. Accedi con Google per averli ovunque; se avevi un account nella Scheda personaggio D&D interattiva, ritrovi qui i tuoi personaggi. ',
        h('button', { type: 'button', class: 'gold sm', onclick: () => sbSignIn() }, ['Accedi con Google'])]));
    }
    return p;
  }

  // La vecchia schermata a tutta pagina dell'elenco diventa questa pagina
  sbShowCharSelect = function (schede) {
    cloud = schede || [];
    document.getElementById('nav').style.display = '';
    document.getElementById('content').innerHTML = '';
    PG = 'personaggi'; render();
  };

  return { pagina, primaDellaGuida, archiviaAttuale, aggiorna: () => { cloud = null; } };
})();
