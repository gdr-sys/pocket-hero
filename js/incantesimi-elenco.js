/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// ELENCO INCANTESIMI — correzioni sopra gli elenchi presi da Pocket GM Screen
// (data/incantesimi.js = srd_5_1_spells.json e srd_5_2_1_spells.json di GM).
// · FUORI_SRD: incantesimi finiti nell'elenco 2014 che non sono nell'SRD 5.1
//   (vengono da Tasha e Xanathar): si tolgono dall'elenco.
// · GEMELLI: lo stesso incantesimo ha nomi diversi nelle traduzioni 2014 e 2024;
//   così un incantesimo scritto con un nome si ritrova anche nell'altra edizione.
// ══════════════════════════════════════════════════════════════

(() => {
  const FUORI_SRD = ['lama roboante', 'lama verdefiamma', 'lenza elettrizzante', 'scheggia della mente', 'turbine di spade',
    'miscela caustica di tasha', 'evocare bestia', 'scudiscio mentale di tasha', "evoca bestia d'ombra", 'evoca non morto',
    'fortezza della mente', 'sudario spirituale', 'evoca aberrazione', 'evoca costrutto', 'evoca celestiale',
    'abito ultraterreno di tasha', 'evoca immondo', 'sogno del velo celeste', 'lama del disastro', 'piatto raffinato di mordenkainen'];
  FUORI_SRD.forEach(k => { delete SRD14[k]; });

  // [nome 2014, nome 2024]
  const GEMELLI = [
    ['Dardo di Fuoco', 'Esplosione di Fuoco (Dardo di Fuoco)'], ['Amicizia con gli animali', 'Amicizia Animale'],
    ['Camuffare se stesso', 'Camuffare Sé Stesso'], ['Comprensione dei linguaggi', 'Comprendere i Linguaggi'],
    ['Individuazione del bene e del male', 'Individuare il Bene e il Male'], ['Individuazione del magico', 'Individuare la Magia'],
    ['Intimorire infernale', 'Punizione Infernale'], ['Individuazione dei pensieri', 'Individuare i Pensieri'],
    ['Passare Senza Tracce', 'Mimetismo (Passo Senza Tracce)'], ['Raggio di affaticamento', 'Raggio di Indebolimento'],
    ['Pelle di Corteccia', 'Pelle coriacea'], ['Punizione marchiante', 'Punizione splendente'],
    ['Alterare Sé Stesso', 'Alterare se stesso'], ['Dissolvi Magie', 'Dissolvi Magia'], ['Luce del Giorno', 'Luce diurna'],
    ['Revivifica', 'Rinascita (Revivify)'], ['Protezione dagli Elementi', "Protezione dall'Energia"], ['Capanna', 'Capanna di Leomund'],
    ['Destriero fantomatico', 'Corsiero Fantasma'], ['Evoca animali', 'Evocare Animali'], ['Rimuovi maledizione', 'Rimuovere Maledizione'],
    ['Scagliare maledizione', 'Maledire'], ['Invisibilità Maggiore', 'Invisibilità superiore'], ['Conoscenza delle legende', 'Leggenda'],
    ['Muro di Lame', 'Barriera di lame'], ['Carne in Pietra', 'Pietrificazione'], ['Danza irresistibile', 'Danza Irresistibile di Otto'],
    ["Camminare nell'Etere", 'Forma eterea'], ['Regressione mentale', 'Disorientare'], ['Fantasia Devastante', 'Fatale'],
    ['Parola del Potere Incapacitare', 'Parola del potere stordire'], ['Incantesimo Stregato', 'Charme su persone'],
  ];
  const k = s => s.toLowerCase().trim();
  const verso = {}; // nome (minuscolo) → [chiave 2014, chiave 2024]
  GEMELLI.forEach(([a, b]) => { verso[k(a)] = verso[k(b)] = [k(a), k(b)]; });

  // Nomi scritti a mano o da versioni vecchie della guida
  const ALTRI = { 'arte druidica': 'artificio druidico', 'mano del mago': 'mano magica', 'dardi magici': 'dardo incantato',
    'cura delle ferite': 'cura ferite', 'raggio bruciante': 'raggio rovente', 'accelerazione': 'velocità',
    'fulmine a catena': 'catena di fulmini', 'frantumazione': 'frantumare', 'raggio guida': 'dardo tracciante',
    'spiriti guardiani': 'guardiani spirituali', 'animare i morti': 'animare morti', 'rianimazione': 'revivifica',
    'scherno feroce': 'beffa crudele', 'maledizione': 'sortilegio', 'armatura di agathis': 'armatura di agathys' };

  // Il nome giusto di un incantesimo nell'edizione data (o null)
  window.nomeIncantesimo = function (n, ed) {
    if (!n) return null;
    let x = k(n);
    if (ALTRI[x]) x = ALTRI[x];
    const D = ed === '2024' ? SRD24 : SRD14;
    if (D[x]) return D[x].it;
    const g = verso[x];
    if (g) { const y = ed === '2024' ? g[1] : g[0]; if (D[y]) return D[y].it; }
    return null;
  };

  // Nomi con le parentesi nell'elenco 2024: si mostrano puliti (la chiave resta quella)
  const PULITI = { 'esplosione di fuoco (dardo di fuoco)': 'Dardo di Fuoco', 'mimetismo (passo senza tracce)': 'Passare Senza Tracce', 'rinascita (revivify)': 'Revivifica' };
  Object.entries(PULITI).forEach(([c, n]) => { if (SRD24[c]) SRD24[c].it = n; });

  const prima = lkS;
  lkS = function (n, edition) {
    if (!n) return null;
    const ed = edition || (typeof C !== 'undefined' && C.spellEdition) || '2014';
    let x = k(n);
    if (ALTRI[x]) x = ALTRI[x];
    const D = ed === '2024' ? SRD24 : SRD14;
    if (D[x]) return D[x];
    // prima il gemello nella stessa edizione, poi la ricerca di sempre (che prova anche l'altra edizione)
    const g = verso[x];
    if (g && D[ed === '2024' ? g[1] : g[0]]) return D[ed === '2024' ? g[1] : g[0]];
    return prima(x, edition) || prima(n, edition) || (g ? SRD14[g[0]] || SRD24[g[1]] || null : null);
  };
})();
