/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// MENU — Come in Pocket GM Screen: su schermi larghi (da 900px) le
// voci stanno in alto nella barra, con le principali in vista e le
// altre nel menu "Altro"; su telefono e tablet stretto c'è la barra
// in basso con quattro voci e "Menu", che apre tutte le pagine.
// Sostituisce renderNav() della scheda, con le stesse regole su
// quali pagine si vedono (pagine nascoste, Companion, Forma selvatica).
// ══════════════════════════════════════════════════════════════

const Menu = (() => {
  const PRINCIPALI = ['main', 'skills', 'combat', 'spells', 'inventory'];
  const IN_BASSO = ['main', 'combat', 'spells', 'inventory'];
  // Chi non lancia incantesimi (guerriero, ladro, barbaro…) trova Incantesimi in Altro, non in prima fila
  const haMagia = () => { try { return (C.cn || []).length > 0 || [1,2,3,4,5,6,7,8,9].some(l => (C.sl[l] || []).length || (C.ss[l] && C.ss[l].m > 0)) || (C.pactMagic && C.pactMagic.m > 0); } catch (e) { return true; } };
  const inPrima = id => PRINCIPALI.includes(id) && (id !== 'spells' || haMagia());
  const NOMI = { main: 'Scheda', wildshape: 'Forma selvatica' };
  const nome = pg => NOMI[pg.id] || pg.tx;
  const CORTI = { combat: 'Battaglia' }; // solo nella barra in basso del telefono, dove lo spazio è poco
  const icona = id => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ((typeof ICONE_PAGINE !== 'undefined' && ICONE_PAGINE[id]) || '<circle cx="12" cy="12" r="8"/>') + '</svg>';
  const freccia = '<svg viewBox="0 0 24 24" aria-hidden="true" class="ba-freccia"><path d="m6 9 6 6 6-6"/></svg>';

  function visibili() {
    const nascoste = C.hiddenPages || [];
    return PAGES.filter(pg => {
      if (pg.id === 'settings' || pg.id === 'features') return true;
      if (pg.id === 'companions') return !!C.showCompanions;
      if (pg.id === 'wildshape') return !!C.showWildshape;
      if (pg.id === 'base') return !!C.showBase;
      return !nascoste.includes(pg.id);
    });
  }
  function vai(id) {
    chiudi();
    PG = id; C._lastPage = id; save(); render();
    window.scrollTo(0, 0);
  }

  // ── Barra in alto (schermi larghi) ──
  function disegnaAlto(pagine) {
    let nav = document.getElementById('ba-nav');
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'ba-nav'; nav.className = 'ba-nav'; nav.setAttribute('aria-label', 'Pagine della scheda');
      document.querySelector('#hdr .marchio').after(nav);
    }
    const princ = pagine.filter(p => inPrima(p.id) && p.id !== 'settings');
    const altre = pagine.filter(p => !inPrima(p.id) && p.id !== 'settings');
    const dentroAltro = altre.some(p => p.id === PG);
    nav.innerHTML = princ.map(p => `<button type="button" class="ba-voce" data-pg="${p.id}"${PG === p.id ? ' aria-current="page"' : ''}>${nome(p)}</button>`).join('')
      + (altre.length ? `<div class="ba-gruppo"><button type="button" class="ba-voce" id="ba-altro" aria-haspopup="menu" aria-expanded="false"${dentroAltro ? ' data-dentro' : ''}>Altro ${freccia}</button>`
        + `<div class="ba-menu" id="ba-menu-altro" role="menu" hidden>${altre.map(p => `<button type="button" role="menuitem" data-pg="${p.id}"${PG === p.id ? ' aria-current="page"' : ''}>${icona(p.id)}<span>${nome(p)}</span></button>`).join('')}<button type="button" role="menuitem" data-azione="app"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg><span>Altre app Pocket e Ko-fi</span></button></div></div>` : '');
    nav.querySelectorAll('[data-pg]').forEach(b => b.addEventListener('click', () => vai(b.dataset.pg)));
    nav.querySelector('[data-azione="app"]')?.addEventListener('click', altreApp);
    const altro = nav.querySelector('#ba-altro');
    if (altro) altro.addEventListener('click', ev => {
      ev.stopPropagation();
      const m = document.getElementById('ba-menu-altro');
      const apri = m.hidden; chiudi();
      if (apri) { m.hidden = false; altro.setAttribute('aria-expanded', 'true'); m.querySelector('button')?.focus(); }
    });
    const imp = document.getElementById('ba-impostazioni');
    if (imp) { if (PG === 'settings') imp.setAttribute('aria-current', 'page'); else imp.removeAttribute('aria-current'); }
  }

  // ── Barra in basso (telefono) ──
  function disegnaBasso(pagine) {
    const nav = document.getElementById('nav-inner');
    nav.innerHTML = '';
    let basso = IN_BASSO.filter(id => (id !== 'spells' || haMagia()) && pagine.some(p => p.id === id));
    if (basso.length < 4) basso = [...basso, ...['skills', 'features'].filter(id => !basso.includes(id) && pagine.some(p => p.id === id))].slice(0, 4);
    const fuori = !basso.includes(PG);
    basso.forEach(id => {
      const pg = pagine.find(p => p.id === id);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'nb' + (PG === id ? ' on' : '');
      if (PG === id) b.setAttribute('aria-current', 'page');
      b.innerHTML = `<span class="ic">${icona(id)}</span><span class="tx">${CORTI[id] || nome(pg)}</span>`;
      b.addEventListener('click', () => vai(id));
      nav.appendChild(b);
    });
    const m = document.createElement('button');
    m.type = 'button'; m.className = 'nb' + (fuori ? ' on' : '');
    m.setAttribute('aria-haspopup', 'dialog');
    m.innerHTML = `<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></span><span class="tx">${fuori ? nome(pagine.find(p => p.id === PG) || { tx: 'Menu' }) : 'Menu'}</span>`;
    m.addEventListener('click', () => apriFoglio(pagine));
    nav.appendChild(m);
  }

  // ── Foglio con tutte le pagine (telefono) ──
  function apriFoglio(pagine) {
    chiudi();
    const velo = document.createElement('div');
    velo.className = 'mf-velo'; velo.id = 'mf-velo';
    velo.innerHTML = `<div class="mf-foglio" role="dialog" aria-modal="true" aria-label="Tutte le pagine">
      <div class="mf-maniglia" aria-hidden="true"></div>
      <div class="mf-griglia">${pagine.map(p => `<button type="button" class="mf-voce${PG === p.id ? ' on' : ''}" data-pg="${p.id}"${PG === p.id ? ' aria-current="page"' : ''}>${icona(p.id)}<span>${nome(p)}</span></button>`).join('')}</div>
      <div class="mf-azioni">
        <button type="button" class="mf-azione" data-azione="guida"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Nuovo personaggio guidato</span></button>
        <button type="button" class="mf-azione" data-azione="tema"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><span>${document.documentElement.dataset.theme === 'light' ? 'Passa alla notte' : 'Passa al giorno'}</span></button>
        <button type="button" class="mf-azione" data-azione="app"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg><span>Altre app Pocket e Ko-fi</span></button>
      </div>
    </div>`;
    velo.addEventListener('click', ev => { if (ev.target === velo) chiudi(); });
    velo.querySelectorAll('[data-pg]').forEach(b => b.addEventListener('click', () => vai(b.dataset.pg)));
    velo.querySelector('[data-azione="guida"]').addEventListener('click', () => { chiudi(); Guida.apri(false); });
    velo.querySelector('[data-azione="app"]').addEventListener('click', altreApp);
    velo.querySelector('[data-azione="tema"]').addEventListener('click', () => { cambiaTema(); chiudi(); });
    document.body.appendChild(velo);
    velo.querySelector('.mf-voce')?.focus();
  }

  // I riquadri delle altre app stanno in fondo a ogni pagina: il menu ci porta li'
  function altreApp() {
    chiudi();
    const f = document.querySelector('.app-firma .fam');
    if (!f) return;
    f.scrollIntoView({ block: 'center' });
    f.querySelector('a').focus({ preventScroll: true });
  }
  function cambiaTema() {
    const chiaro = document.documentElement.dataset.theme === 'light';
    localStorage.setItem('dnd-theme', chiaro ? 'dark' : 'light');
    applyTheme(); render();
  }
  function chiudi() {
    document.getElementById('mf-velo')?.remove();
    const m = document.getElementById('ba-menu-altro');
    if (m) { m.hidden = true; document.getElementById('ba-altro')?.setAttribute('aria-expanded', 'false'); }
  }

  function disegna() {
    const pagine = visibili();
    disegnaAlto(pagine);
    disegnaBasso(pagine);
  }

  document.addEventListener('click', ev => { if (!ev.target.closest('.ba-gruppo')) { const m = document.getElementById('ba-menu-altro'); if (m && !m.hidden) chiudi(); } });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') chiudi(); });

  return { disegna, vai, cambiaTema, chiudi };
})();

// La scheda chiama renderNav() a ogni disegno: ora disegna il menu Pocket
renderNav = function () { Menu.disegna(); };
try { Menu.disegna(); } catch (e) { console.error(e); }
