/* Pocket Hero — © 2026 Noemi Marcolini. */
// La scena in cima a ogni pagina, come in Pocket GM Screen: una foto in
// bianco e nero (il colore lo dà la tavolozza), sopra il nome del
// personaggio, il titolo della pagina e una riga che dice a cosa serve.
// Le immagini stanno in img/scene/<nome>.webp.
const Scena = (() => {
  const PAGINE = {
    main:       ['colline',    'Chi è il tuo personaggio, in un colpo d\'occhio'],
    skills:     ['montagne',   'Prove, tiri salvezza e competenze'],
    combat:     ['rovine',     'Attacchi, difesa, punti ferita e condizioni'],
    spells:     ['compendio',  'Trucchetti, incantesimi preparati e slot'],
    inventory:  ['generatori', 'Cosa porti con te, monete comprese'],
    world:      ['wiki',       'Note di sessione, PNG, luoghi, fazioni e lore'],
    companions: ['foresta',    'Famigli, cavalcature e compagni animali'],
    wildshape:  ['foresta',    'Le forme che puoi assumere'],
    personality:['scrittoio',  'Tratti, ideali, legami e difetti'],
    features:   ['calendario', 'Privilegi di classe, di specie e talenti'],
    homebrew:   ['generatori', 'Regole, oggetti e incantesimi della tua tavola'],
    personaggi: ['citta',      'Tutti i tuoi eroi, delle regole 2014 e 2024'],
    settings:   ['schermo',    'Tema, tavolozza, salvataggi e collegamento al master'],
  };
  function aggiorna() {
    const [img, sotto] = PAGINE[PG] || ['colline', ''];
    const el = document.getElementById('sc-img');
    const src = 'img/scene/' + img + '.webp';
    if (el && el.getAttribute('src') !== src) el.setAttribute('src', src);
    const p = document.getElementById('sc-sotto');
    if (p) p.textContent = sotto;
    const t = document.getElementById('ba-titolo');
    const hp = document.getElementById('hp');
    if (t && hp) t.textContent = hp.textContent;
    document.body.dataset.pagina = PG;
    const pn = document.getElementById('ba-pg-nome');
    if (pn) pn.textContent = (C && C.name) || 'Senza nome';
    const pb = document.getElementById('ba-pg');
    if (pb) pb.classList.toggle('on', PG === 'personaggi');
  }
  return { aggiorna };
})();

{
  const prima = render;
  render = function () { prima.apply(this, arguments); try { Scena.aggiorna(); } catch (e) { console.error(e); } };
}
