/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// IL RITRATTO — la tessera in cima alla pagina Personalità: l'immagine
// del personaggio, il pulsante per caricarla e "Crea un'immagine"
// (js/crea-immagine.js, uguale in Pocket GM Screen), che parte da quello
// che c'è già nella scheda. Quello che si scrive in "Che aspetto ha"
// torna nel campo Aspetto. Stile scelto in C.stileImg.
// ══════════════════════════════════════════════════════════════

const Ritratto = (() => {
  const primo = (t, max = 260) => { t = String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); if (t.length > max) { t = t.slice(0, max); t = t.slice(0, t.lastIndexOf(' ')); } return t.replace(/[.,;:\s]+$/, ''); };
  const giu = t => t ? t[0].toLowerCase() + t.slice(1) : '';
  const bozza = {};
  const classi = () => (C.classes && C.classes.length ? C.classes.map(x => x.name) : [C.cls]).filter(Boolean).map(giu).join(' e ');
  const metti = img => { C.img = img; save(); render(); };

  function crea() {
    CreaImmagine.apri({
      tipo: 'persona', nome: C.name || '', stile: C.stileImg,
      campi: { chi: [classi(), giu(C.race), giu(C.bg)].filter(Boolean).join(', '), aspetto: giu(primo(C.app)), aria: giu(primo(C.pt, 160)), ...bozza[C.name || ''] },
      suStile: v => { C.stileImg = v; save(); },
      suCampo: (k, v) => { if (k === 'aspetto') { C.app = v; save(); return; } (bozza[C.name || ''] = bozza[C.name || ''] || {})[k] = v; },
      carica: metti,
    });
  }
  // Le foto intere peserebbero troppo sul salvataggio: al massimo 1024 pixel
  function daFile(f) {
    if (!f) return;
    const u = URL.createObjectURL(f), i = new Image();
    i.onload = () => { const k = Math.min(1, 1024 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); const d = c.toDataURL('image/webp', .84); metti(d.startsWith('data:image/webp') ? d : c.toDataURL('image/jpeg', .84)); };
    i.onerror = () => { URL.revokeObjectURL(u); testo.textContent = 'Questa immagine non si apre: prova con un\'altra.'; };
    i.src = u;
  }
  let testo;
  function tessera() {
    const inp = mk('input', { type: 'file', accept: 'image/*', style: { display: 'none' } });
    inp.addEventListener('change', e => daFile(e.target.files[0]));
    testo = mk('p', {}, [C.img ? 'Puoi cambiarla quando vuoi, o farne disegnare una nuova con un altro stile.' : 'Carica un disegno che hai già, oppure fatti aiutare a descriverlo: scegli lo stile, copi il testo e lo fai disegnare a ChatGPT o Gemini.']);
    const faccia = C.img ? mk('img', { src: C.img, alt: 'Ritratto di ' + (C.name || 'questo personaggio') }) : mk('img', { src: 'img/stili/png-' + (C.stileImg || 'olio') + '.webp', alt: '', cls: 'rt-esempio' });
    const box = mk('div', { cls: 'card rt' }, [
      mk('div', { cls: 'rt-faccia' }, C.img ? [faccia] : [faccia, mk('span', {}, ['Esempio'])]),
      mk('div', { cls: 'rt-testo' }, [
        mk('h2', {}, [C.img ? (C.name || 'Il ritratto') : 'Dai un volto al personaggio']), testo,
        mk('div', { cls: 'rt-tasti' }, [
          BTN('Crea un\'immagine', crea, C.img ? 'ghost' : ''), BTN(C.img ? 'Cambia' : 'Carica', () => inp.click(), 'ghost'),
          C.img ? BTN('Togli', () => metti(''), 'ghost') : null,
        ].filter(Boolean)), inp,
      ]),
    ]);
    return box;
  }
  return { tessera, crea };
})();
