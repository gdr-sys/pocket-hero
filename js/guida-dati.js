/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// DATI DELLA CREAZIONE GUIDATA (livello 1, regole 2014 e 2024).
// Riassunti originali in italiano delle regole SRD 5.1 e 5.2.1;
// le voci fuori dall'SRD hanno solo nome e meccanica essenziale.
// ══════════════════════════════════════════════════════════════

const G_CAR = [
  { k: 'str', it: 'Forza', br: 'For' },
  { k: 'dex', it: 'Destrezza', br: 'Des' },
  { k: 'con', it: 'Costituzione', br: 'Cos' },
  { k: 'int', it: 'Intelligenza', br: 'Int' },
  { k: 'wis', it: 'Saggezza', br: 'Sag' },
  { k: 'cha', it: 'Carisma', br: 'Car' },
];
const G_CAR_IT = Object.fromEntries(G_CAR.map(c => [c.k, c.it]));
const G_CAR_BR = Object.fromEntries(G_CAR.map(c => [c.k, c.br]));

// Le 18 abilità, con le chiavi usate dalla scheda (C.sk)
const G_ABILITA = {
  'acrobazia': 'dex', 'addestrare animali': 'wis', 'arcano': 'int', 'atletica': 'str',
  'furtività': 'dex', 'indagare': 'int', 'inganno': 'cha', 'intimidazione': 'cha',
  'intrattenere': 'cha', 'intuizione': 'wis', 'medicina': 'wis', 'natura': 'int',
  'percezione': 'wis', 'persuasione': 'cha', 'rapidità di mano': 'dex', 'religione': 'int',
  'sopravvivenza': 'wis', 'storia': 'int',
};
const G_TUTTE_ABILITA = Object.keys(G_ABILITA);
const G_NOME_ABILITA = k => k.charAt(0).toUpperCase() + k.slice(1);

// Armi che ogni classe può scegliere per la padronanza (2024): il barbaro solo semplici e da guerra in mischia,
// il ladro semplici e da guerra leggere o accurate; le altre classi tutte
const G_ARMI_SEMPLICI = ['Arco corto', 'Ascia', 'Balestra leggera', 'Bastone ferrato', 'Falcetto', 'Fionda', 'Giavellotto', 'Lancia', 'Martello leggero', 'Mazza', 'Pugnale', 'Randello', 'Randello pesante'];
const G_ARMI_PADR = {
  Barbaro: a => G_ARMI_SEMPLICI.includes(a) || !['Arco lungo', 'Balestra a mano', 'Balestra pesante'].includes(a),
  Ladro: a => G_ARMI_SEMPLICI.includes(a) || ['Balestra a mano', 'Frusta', 'Scimitarra', 'Spada corta', 'Stocco'].includes(a),
};
const G_ARMI = ['Ascia', 'Ascia bipenne', 'Ascia da battaglia', 'Alabarda', 'Arco corto', 'Arco lungo', 'Balestra a mano', 'Balestra leggera', 'Balestra pesante', 'Bastone ferrato', 'Falcetto', 'Falcione', 'Fionda', 'Frusta', 'Giavellotto', 'Lancia', 'Maglio', 'Martello da guerra', 'Martello leggero', 'Mazza', 'Mazza chiodata', 'Mazzafrusto', 'Picca', 'Piccone da guerra', 'Pugnale', 'Randello', 'Randello pesante', 'Scimitarra', 'Spada corta', 'Spada lunga', 'Spadone', 'Stocco', 'Tridente'];

const G_STILI = [
  { n: 'Difesa', d: '+1 alla CA quando indossi un\'armatura.' },
  { n: 'Duellare', d: '+2 ai danni con un\'arma da mischia impugnata in una mano, senza altre armi.' },
  { n: 'Combattere con armi possenti', d: 'Con un\'arma a due mani o versatile impugnata a due mani, i dadi di danno che fanno 1 o 2 contano come 3.' },
  { n: 'Combattere con due armi', d: 'Quando attacchi con la seconda arma aggiungi il modificatore di caratteristica ai danni.' },
  { n: 'Protezione', d: 'Con uno scudo, con la reazione imponi svantaggio a un attacco contro un alleato vicino.' },
  { n: 'Tiro', d: '+2 ai tiri per colpire con le armi a distanza.' },
];

const G_DRAGHI = [
  { n: 'Argento', t: 'Freddo' }, { n: 'Bianco', t: 'Freddo' }, { n: 'Blu', t: 'Fulmine' }, { n: 'Bronzo', t: 'Fulmine' },
  { n: 'Nero', t: 'Acido' }, { n: 'Ottone', t: 'Fuoco' }, { n: 'Oro', t: 'Fuoco' }, { n: 'Rame', t: 'Acido' },
  { n: 'Rosso', t: 'Fuoco' }, { n: 'Verde', t: 'Veleno' },
];

// Livello 1 delle classi. ed: valori diversi per edizione dove le regole cambiano.
// inc: incantesimi al 1° livello {car, trucchetti, incantesimi, slot, patto, nota}
const G_CLASSI = {
  Barbaro: {
    dv: 12, prim: 'Forza', ts: ['str', 'con'], nAb: 2,
    ab: ['addestrare animali', 'atletica', 'intimidazione', 'natura', 'percezione', 'sopravvivenza'],
    armi: 'Armi semplici e da guerra', armature: 'Armature leggere e medie, scudi',
    intro: 'Un guerriero travolto dall\'ira, resistente e difficile da abbattere.',
    ca: 'con', // difesa senza armatura: 10 + Des + Cos
    priv: {
      2014: [['Ira', 'Azione bonus. Vantaggio a prove e TS di Forza, +2 ai danni in mischia con la Forza, resistenza ai danni contundenti, perforanti e taglienti. 2 volte per riposo lungo.', 'Azione Bonus'], ['Difesa senza armatura', 'Senza armatura la tua CA è 10 + Destrezza + Costituzione; puoi usare lo scudo.', 'Passiva']],
      2024: [['Ira', 'Azione bonus. Resistenza ai danni contundenti, perforanti e taglienti, +2 ai danni con attacchi di Forza, vantaggio a prove e TS di Forza. 2 volte per riposo lungo (ne recuperi una con un riposo breve).', 'Azione Bonus'], ['Difesa senza armatura', 'Senza armatura la tua CA è 10 + Destrezza + Costituzione; puoi usare lo scudo.', 'Passiva']],
    },
    padr: { 2024: 2 },
    kit: {
      2014: { oggetti: ['Ascia bipenne', '2 Asce', 'Dotazione da esploratore', '4 Giavellotti'], oro: '2d4 × 10 mo' },
      2024: { oggetti: ['Ascia bipenne', '4 Asce', 'Dotazione da esploratore'], mo: 15, alt: 75 },
    },
  },
  Bardo: {
    dv: 8, prim: 'Carisma', ts: ['dex', 'cha'], nAb: 3, ab: G_TUTTE_ABILITA,
    armi: { 2014: 'Armi semplici, balestre a mano, spade corte, spade lunghe, stocchi', 2024: 'Armi semplici' },
    armature: 'Armature leggere', strumenti: 'Tre strumenti musicali a scelta',
    intro: 'Un artista che usa musica e parole per ispirare gli alleati e lanciare incantesimi.',
    inc: { car: 'cha', 2014: { tr: 2, lv1: 4, slot: 2, nota: 'incantesimi conosciuti' }, 2024: { tr: 2, lv1: 4, slot: 2, nota: 'incantesimi preparati' } },
    priv: {
      2014: [['Ispirazione bardica', 'Azione bonus: un alleato che ti sente riceve un d6 da aggiungere a una prova, un attacco o un TS. Usi pari al modificatore di Carisma per riposo lungo.', 'Azione Bonus']],
      2024: [['Ispirazione bardica', 'Azione bonus: un alleato entro 18 m riceve un d6 da aggiungere a un tiro di d20 fallito. Usi pari al modificatore di Carisma per riposo lungo.', 'Azione Bonus']],
    },
    kit: {
      2014: { oggetti: ['Stocco', 'Dotazione da diplomatico', 'Liuto', 'Armatura di cuoio', 'Pugnale'], armatura: 'Armatura di cuoio', oro: '5d4 × 10 mo' },
      2024: { oggetti: ['Armatura di cuoio', '2 Pugnali', 'Strumento musicale', 'Dotazione da intrattenitore'], armatura: 'Armatura di cuoio', mo: 19, alt: 90 },
    },
  },
  Chierico: {
    dv: 8, prim: 'Saggezza', ts: ['wis', 'cha'], nAb: 2,
    ab: ['intuizione', 'medicina', 'persuasione', 'religione', 'storia'],
    armi: 'Armi semplici', armature: 'Armature leggere e medie, scudi',
    intro: 'Un servitore degli dei che guarisce, protegge e colpisce con la magia divina.',
    inc: { car: 'wis', 2014: { tr: 3, lv1: 'mod+1', slot: 2, nota: 'incantesimi preparati (Saggezza + livello)' }, 2024: { tr: 3, lv1: 4, slot: 2, nota: 'incantesimi preparati' } },
    sottoclasse: { 2014: { nome: 'Dominio divino', opz: ['Vita', 'Conoscenza', 'Guerra', 'Inganno', 'Luce', 'Natura', 'Tempesta'] } },
    ordine: { 2024: { nome: 'Ordine divino', opz: [
      { n: 'Protettore', d: 'Competenza nelle armi da guerra e nelle armature pesanti.' },
      { n: 'Taumaturgo', d: 'Un trucchetto in più e un bonus pari alla Saggezza (minimo +1) alle prove di Arcano e Religione.', trExtra: 1 },
    ] } },
    priv: { 2014: [], 2024: [] },
    kit: {
      2014: { oggetti: ['Mazza', 'Armatura a scaglie', 'Balestra leggera', '20 Quadrelli', 'Dotazione da sacerdote', 'Scudo', 'Simbolo sacro'], armatura: 'Corazza a scaglie', scudo: true, oro: '5d4 × 10 mo' },
      2024: { oggetti: ['Giaco di maglia', 'Scudo', 'Mazza', 'Simbolo sacro', 'Dotazione da sacerdote'], armatura: 'Giaco di maglia', scudo: true, mo: 7, alt: 110 },
    },
  },
  Druido: {
    dv: 8, prim: 'Saggezza', ts: ['int', 'wis'], nAb: 2,
    ab: ['addestrare animali', 'arcano', 'intuizione', 'medicina', 'natura', 'percezione', 'religione', 'sopravvivenza'],
    armi: { 2014: 'Bastoni ferrati, dardi, falcetti, fionde, giavellotti, lance, mazze, pugnali, randelli, scimitarre', 2024: 'Armi semplici' },
    armature: 'Armature leggere e medie, scudi (non di metallo)', strumenti: 'Borsa da erborista', lingue: 'Druidico',
    intro: 'Un custode della natura che lancia incantesimi primordiali e cambia forma.',
    inc: { car: 'wis', 2014: { tr: 2, lv1: 'mod+1', slot: 2, nota: 'incantesimi preparati (Saggezza + livello)' }, 2024: { tr: 2, lv1: 4, slot: 2, nota: 'incantesimi preparati' } },
    ordine: { 2024: { nome: 'Ordine primordiale', opz: [
      { n: 'Custode', d: 'Competenza nelle armi da guerra e nelle armature medie.' },
      { n: 'Mago', d: 'Un trucchetto in più e un bonus pari alla Saggezza (minimo +1) alle prove di Arcano e Natura.', trExtra: 1 },
    ] } },
    priv: { 2014: [], 2024: [] },
    kit: {
      2014: { oggetti: ['Scudo di legno', 'Scimitarra', 'Armatura di cuoio', 'Dotazione da esploratore', 'Focus druidico'], armatura: 'Armatura di cuoio', scudo: true, oro: '2d4 × 10 mo' },
      2024: { oggetti: ['Armatura di cuoio', 'Scudo', 'Falcetto', 'Focus druidico (bastone)', 'Dotazione da esploratore', 'Borsa da erborista'], armatura: 'Armatura di cuoio', scudo: true, mo: 9, alt: 50 },
    },
  },
  Guerriero: {
    dv: 10, prim: 'Forza o Destrezza', ts: ['str', 'con'], nAb: 2,
    ab: { 2014: ['acrobazia', 'addestrare animali', 'atletica', 'intimidazione', 'intuizione', 'percezione', 'sopravvivenza', 'storia'], 2024: ['acrobazia', 'addestrare animali', 'atletica', 'intimidazione', 'intuizione', 'percezione', 'persuasione', 'sopravvivenza', 'storia'] },
    armi: 'Armi semplici e da guerra', armature: 'Tutte le armature e gli scudi',
    intro: 'Un esperto di armi e armature, solido in prima linea.',
    stile: true,
    priv: {
      2014: [['Recuperare energie', 'Azione bonus: recuperi 1d10 + livello da guerriero PF. 1 volta per riposo breve.', 'Azione Bonus']],
      2024: [['Recuperare energie', 'Azione bonus: recuperi 1d10 + livello da guerriero PF. 2 usi, ne recuperi uno con un riposo breve.', 'Azione Bonus']],
    },
    padr: { 2024: 3 },
    kit: {
      2014: { oggetti: ['Cotta di maglia', 'Spada lunga', 'Scudo', 'Balestra leggera', '20 Quadrelli', 'Dotazione da avventuriero'], armatura: 'Cotta di maglia', scudo: true, oro: '5d4 × 10 mo' },
      2024: { oggetti: ['Cotta di maglia', 'Spadone', 'Mazzafrusto', '8 Giavellotti', 'Dotazione da avventuriero'], armatura: 'Cotta di maglia', mo: 4, alt: 155 },
    },
  },
  Ladro: {
    dv: 8, prim: 'Destrezza', ts: ['dex', 'int'], nAb: 4,
    ab: ['acrobazia', 'atletica', 'furtività', 'indagare', 'inganno', 'intimidazione', 'intrattenere', 'intuizione', 'percezione', 'persuasione', 'rapidità di mano'],
    armi: { 2014: 'Armi semplici, balestre a mano, spade corte, spade lunghe, stocchi', 2024: 'Armi semplici e armi da guerra Accurate o Leggere' },
    armature: 'Armature leggere', strumenti: 'Arnesi da scasso', lingue: 'Gergo ladresco',
    intro: 'Furtivo e preciso: colpisce dove fa più male e sa fare un po\' di tutto.',
    maestria: 2,
    priv: {
      2014: [['Attacco furtivo', '1 volta per turno, +1d6 danni se hai vantaggio o un alleato è vicino al bersaglio. Arma accurata o a distanza.', 'Passiva'], ['Gergo ladresco', 'Un linguaggio segreto di gesti e parole in codice.', 'Passiva']],
      2024: [['Attacco furtivo', '1 volta per turno, +1d6 danni se hai vantaggio o un alleato è vicino al bersaglio. Arma accurata o a distanza.', 'Passiva'], ['Gergo ladresco', 'Conosci il Gergo ladresco e un\'altra lingua a scelta.', 'Passiva']],
    },
    padr: { 2024: 2 },
    kit: {
      2014: { oggetti: ['Stocco', 'Arco corto', '20 Frecce', 'Dotazione da scassinatore', 'Armatura di cuoio', '2 Pugnali', 'Arnesi da scasso'], armatura: 'Armatura di cuoio', oro: '4d4 × 10 mo' },
      2024: { oggetti: ['Armatura di cuoio', '2 Pugnali', 'Spada corta', 'Arco corto', '20 Frecce', 'Arnesi da scasso', 'Dotazione da scassinatore'], armatura: 'Armatura di cuoio', mo: 8, alt: 100 },
    },
  },
  Mago: {
    dv: 6, prim: 'Intelligenza', ts: ['int', 'wis'], nAb: 2,
    ab: { 2014: ['arcano', 'indagare', 'intuizione', 'medicina', 'religione', 'storia'], 2024: ['arcano', 'indagare', 'intuizione', 'medicina', 'natura', 'religione', 'storia'] },
    armi: { 2014: 'Pugnali, dardi, fionde, bastoni ferrati, balestre leggere', 2024: 'Armi semplici' }, armature: 'Nessuna',
    intro: 'Uno studioso della magia arcana, con un libro pieno di incantesimi.',
    inc: { car: 'int', 2014: { tr: 3, lv1: 6, slot: 2, nota: 'incantesimi nel libro; ne prepari Intelligenza + livello' }, 2024: { tr: 3, lv1: 6, slot: 2, nota: 'incantesimi nel libro; ne prepari 4' } },
    priv: {
      2014: [['Recupero arcano', 'Una volta al giorno, dopo un riposo breve, recuperi slot per un totale di livelli pari a metà del livello da mago (arrotondato per eccesso).', 'Risorsa']],
      2024: [['Recupero arcano', 'Una volta al giorno, dopo un riposo breve, recuperi slot per un totale di livelli pari a metà del livello da mago (arrotondato per eccesso).', 'Risorsa'], ['Adepto dei rituali', 'Puoi lanciare come rituale qualsiasi incantesimo rituale del tuo libro, anche se non preparato.', 'Passiva']],
    },
    kit: {
      2014: { oggetti: ['Bastone ferrato', 'Borsa per componenti', 'Dotazione da studioso', 'Libro degli incantesimi'], oro: '4d4 × 10 mo' },
      2024: { oggetti: ['2 Pugnali', 'Focus arcano (bastone)', 'Veste', 'Libro degli incantesimi', 'Dotazione da studioso'], mo: 5, alt: 55 },
    },
  },
  Monaco: {
    dv: 8, prim: 'Destrezza e Saggezza', ts: ['str', 'dex'], nAb: 2,
    ab: ['acrobazia', 'atletica', 'furtività', 'intuizione', 'religione', 'storia'],
    armi: { 2014: 'Armi semplici, spade corte', 2024: 'Armi semplici e armi da guerra Leggere' }, armature: 'Nessuna',
    strumenti: 'Uno strumento da artigiano o musicale',
    intro: 'Un maestro di arti marziali che combatte a mani nude, veloce e difficile da colpire.',
    ca: 'wis',
    priv: {
      2014: [['Difesa senza armatura', 'Senza armatura né scudo la tua CA è 10 + Destrezza + Saggezza.', 'Passiva'], ['Arti marziali', 'Colpo senz\'armi e armi da monaco: usi la Destrezza, danno d4, e un colpo senz\'armi come azione bonus dopo l\'attacco.', 'Passiva']],
      2024: [['Difesa senza armatura', 'Senza armatura né scudo la tua CA è 10 + Destrezza + Saggezza.', 'Passiva'], ['Arti marziali', 'Colpo senz\'armi e armi da monaco: usi la Destrezza, danno d6, e un colpo senz\'armi come azione bonus.', 'Passiva']],
    },
    kit: {
      2014: { oggetti: ['Spada corta', 'Dotazione da avventuriero', '10 Dardi'], oro: '5d4 mo' },
      2024: { oggetti: ['Lancia', '5 Pugnali', 'Strumento da artigiano o musicale', 'Dotazione da esploratore'], mo: 11, alt: 50 },
    },
  },
  Paladino: {
    dv: 10, prim: 'Forza e Carisma', ts: ['wis', 'cha'], nAb: 2,
    ab: ['atletica', 'intimidazione', 'intuizione', 'medicina', 'persuasione', 'religione'],
    armi: 'Armi semplici e da guerra', armature: 'Tutte le armature e gli scudi',
    intro: 'Un guerriero santo legato a un giuramento, che protegge e guarisce.',
    inc: { car: 'cha', 2024: { tr: 0, lv1: 2, slot: 2, nota: 'incantesimi preparati' } },
    priv: {
      2014: [['Percezione del divino', 'Azione: fino alla fine del prossimo turno percepisci celestiali, immondi e non morti entro 18 m. 1 + Carisma volte per riposo lungo.', 'Azione'], ['Imposizione delle mani', 'Una riserva di 5 PF per livello da paladino: con un\'azione ne doni quanti vuoi, o 5 per curare una malattia o un veleno.', 'Azione']],
      2024: [['Imposizione delle mani', 'Una riserva di 5 PF per livello da paladino: con un\'azione bonus ne doni quanti vuoi, o 5 per togliere la condizione avvelenato.', 'Azione Bonus']],
    },
    padr: { 2024: 2 },
    kit: {
      2014: { oggetti: ['Spada lunga', 'Scudo', '5 Giavellotti', 'Dotazione da sacerdote', 'Cotta di maglia', 'Simbolo sacro'], armatura: 'Cotta di maglia', scudo: true, oro: '5d4 × 10 mo' },
      2024: { oggetti: ['Cotta di maglia', 'Scudo', 'Spada lunga', '6 Giavellotti', 'Simbolo sacro', 'Dotazione da sacerdote'], armatura: 'Cotta di maglia', scudo: true, mo: 9, alt: 150 },
    },
  },
  Ranger: {
    dv: 10, prim: 'Destrezza e Saggezza', ts: ['str', 'dex'], nAb: 3,
    ab: ['addestrare animali', 'atletica', 'furtività', 'indagare', 'intuizione', 'natura', 'percezione', 'sopravvivenza'],
    armi: 'Armi semplici e da guerra', armature: 'Armature leggere e medie, scudi',
    intro: 'Un cacciatore e un esploratore delle terre selvagge.',
    inc: { car: 'wis', 2024: { tr: 0, lv1: 2, slot: 2, nota: 'incantesimi preparati' } },
    ranger2014: true,
    priv: {
      2014: [],
      2024: [['Nemico prescelto', 'Conosci sempre Marchio del cacciatore e puoi lanciarlo 2 volte per riposo lungo senza usare slot.', 'Azione Bonus']],
    },
    padr: { 2024: 2 },
    kit: {
      2014: { oggetti: ['Armatura a scaglie', '2 Spade corte', 'Dotazione da avventuriero', 'Arco lungo', '20 Frecce'], armatura: 'Corazza a scaglie', oro: '5d4 × 10 mo' },
      2024: { oggetti: ['Armatura di cuoio borchiato', 'Scimitarra', 'Spada corta', 'Arco lungo', '20 Frecce', 'Focus druidico (rametto di vischio)', 'Dotazione da esploratore'], armatura: 'Cuoio borchiato', mo: 7, alt: 150 },
    },
  },
  Stregone: {
    dv: 6, prim: 'Carisma', ts: ['con', 'cha'], nAb: 2,
    ab: ['arcano', 'inganno', 'intimidazione', 'intuizione', 'persuasione', 'religione'],
    armi: { 2014: 'Pugnali, dardi, fionde, bastoni ferrati, balestre leggere', 2024: 'Armi semplici' }, armature: 'Nessuna',
    intro: 'La magia ce l\'ha nel sangue: pochi incantesimi, ma potenti e piegati a piacere.',
    inc: { car: 'cha', 2014: { tr: 4, lv1: 2, slot: 2, nota: 'incantesimi conosciuti' }, 2024: { tr: 4, lv1: 2, slot: 2, nota: 'incantesimi preparati' } },
    sottoclasse: { 2014: { nome: 'Origine stregonesca', opz: ['Discendenza draconica', 'Magia selvaggia'] } },
    priv: {
      2014: [],
      2024: [['Magia innata', 'Azione bonus: per 1 minuto la CD dei tuoi incantesimi aumenta di 1 e hai vantaggio ai tiri per colpire con gli incantesimi da stregone. 2 volte per riposo lungo.', 'Azione Bonus']],
    },
    kit: {
      2014: { oggetti: ['Balestra leggera', '20 Quadrelli', 'Borsa per componenti', 'Dotazione da avventuriero', '2 Pugnali'], oro: '3d4 × 10 mo' },
      2024: { oggetti: ['Lancia', '2 Pugnali', 'Focus arcano (cristallo)', 'Dotazione da avventuriero'], mo: 28, alt: 50 },
    },
  },
  Warlock: {
    dv: 8, prim: 'Carisma', ts: ['wis', 'cha'], nAb: 2,
    ab: ['arcano', 'indagare', 'inganno', 'intimidazione', 'natura', 'religione', 'storia'],
    armi: 'Armi semplici', armature: 'Armature leggere',
    intro: 'Ha stretto un patto con un\'entità potente in cambio di magia.',
    inc: { car: 'cha', 2014: { tr: 2, lv1: 2, patto: 1, nota: 'incantesimi conosciuti; 1 slot del patto, torna con il riposo breve' }, 2024: { tr: 2, lv1: 2, patto: 1, nota: 'incantesimi preparati; 1 slot del patto, torna con il riposo breve' } },
    sottoclasse: { 2014: { nome: 'Patrono ultraterreno', opz: ['Immondo', 'Arcifata', 'Grande Antico'] } },
    suppliche: { 2024: 1 },
    priv: { 2014: [], 2024: [] },
    kit: {
      2014: { oggetti: ['Balestra leggera', '20 Quadrelli', 'Borsa per componenti', 'Dotazione da studioso', 'Armatura di cuoio', 'Bastone ferrato', '2 Pugnali'], armatura: 'Armatura di cuoio', oro: '4d4 × 10 mo' },
      2024: { oggetti: ['Armatura di cuoio', 'Falcetto', '2 Pugnali', 'Focus arcano (globo)', 'Libro di conoscenze occulte', 'Dotazione da studioso'], armatura: 'Armatura di cuoio', mo: 15, alt: 100 },
    },
  },
};

const G_SUPPLICHE = [
  { n: 'Armatura delle ombre', d: 'Puoi lanciare Armatura magica su te stesso a volontà, senza slot.' },
  { n: 'Mente occulta', d: 'Vantaggio ai TS di Costituzione per mantenere la concentrazione.' },
  { n: 'Patto del tomo', d: 'Un libro delle ombre con tre trucchetti e due rituali di 1° livello da qualsiasi classe.' },
  { n: 'Patto della catena', d: 'Conosci Trova famiglio e il tuo famiglio può avere una forma speciale.' },
  { n: 'Patto della lama', d: 'Evochi un\'arma del patto con cui sei competente e usi il Carisma per colpire.' },
];

// Specie. bonus: aumenti di caratteristica 2014; scelte: cose da decidere.
const G_SPECIE = {
  2014: [
    { n: 'Nano', vel: 25, bonus: { con: 2 }, lingue: 'Comune, Nanico', tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Resilienza nanica', 'Vantaggio ai TS contro il veleno e resistenza ai danni da veleno.'], ['Addestramento nanico', 'Competenza con asce, asce da battaglia, martelli leggeri e martelli da guerra.'], ['Esperto della pietra', 'Doppio bonus di competenza alle prove di Storia sulle opere in pietra.']],
      sotto: [{ n: 'Nano delle colline', bonus: { wis: 1 }, pfLiv: 1, tratti: [['Robustezza nanica', '+1 punto ferita per livello.']] }, { n: 'Nano delle montagne', bonus: { str: 2 }, tratti: [['Addestramento alle armature', 'Competenza con le armature leggere e medie.']], armature: 'Armature leggere e medie' }] },
    { n: 'Elfo', vel: 30, bonus: { dex: 2 }, lingue: 'Comune, Elfico', abFisse: ['percezione'], tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Sensi acuti', 'Competenza in Percezione.'], ['Retaggio fatato', 'Vantaggio ai TS contro l\'essere affascinato e la magia non può farti addormentare.'], ['Trance', 'Ti basta meditare 4 ore invece di dormire 8.']],
      sotto: [{ n: 'Alto elfo', bonus: { int: 1 }, trMago: 1, linguaExtra: 1, tratti: [['Addestramento elfico', 'Competenza con spade lunghe, spade corte, archi corti e archi lunghi.'], ['Trucchetto', 'Conosci un trucchetto da mago (Intelligenza).']] }, { n: 'Elfo dei boschi', bonus: { wis: 1 }, vel: 35, tratti: [['Addestramento elfico', 'Competenza con spade lunghe, spade corte, archi corti e archi lunghi.'], ['Piede lesto', 'Velocità 10,5 m.'], ['Maschera della natura', 'Puoi provare a nasconderti anche solo coperto da fogliame, pioggia o nebbia.']] }, { n: 'Elfo oscuro (drow)', bonus: { cha: 1 }, tratti: [['Scurovisione superiore', 'Scurovisione entro 36 m.'], ['Sensibilità alla luce solare', 'Svantaggio agli attacchi e alla Percezione basata sulla vista alla luce del sole.'], ['Magia drow', 'Conosci Luci danzanti; poi Luminescenza e Oscurità.']] }] },
    { n: 'Halfling', vel: 25, bonus: { dex: 2 }, lingue: 'Comune, Halfling', tratti: [['Fortunato', 'Quando fai 1 al d20 su un attacco, una prova o un TS, puoi ritirare il dado.'], ['Coraggioso', 'Vantaggio ai TS contro la paura.'], ['Agilità halfling', 'Puoi attraversare lo spazio di creature più grandi di te.']],
      sotto: [{ n: 'Halfling piedelesto', bonus: { cha: 1 }, tratti: [['Furtività innata', 'Puoi nasconderti dietro una creatura più grande di te.']] }, { n: 'Halfling tozzo', bonus: { con: 1 }, tratti: [['Resilienza dei tozzi', 'Vantaggio ai TS contro il veleno e resistenza ai danni da veleno.']] }] },
    { n: 'Umano', vel: 30, bonus: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 }, lingue: 'Comune e una lingua a scelta', tratti: [] },
    { n: 'Umano (variante)', vel: 30, bonus: {}, scegliBonus: { n: 2, val: 1 }, lingue: 'Comune e una lingua a scelta', abScelte: { n: 1 }, talento: true, tratti: [['Versatile', 'Un\'abilità e un talento a scelta.']] },
    { n: 'Dragonide', vel: 30, bonus: { str: 2, cha: 1 }, lingue: 'Comune, Draconico', drago: true, tratti: [['Arma a soffio', 'Azione: 2d6 danni del tipo del tuo antenato in un\'area (TS Destrezza o Costituzione, CD 8 + Cos + competenza). 1 volta per riposo breve.'], ['Resistenza ai danni', 'Resistenza al tipo di danno del tuo antenato.']] },
    { n: 'Gnomo', vel: 25, bonus: { int: 2 }, lingue: 'Comune, Gnomesco', tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Astuzia gnomesca', 'Vantaggio ai TS di Intelligenza, Saggezza e Carisma contro la magia.']],
      sotto: [{ n: 'Gnomo delle rocce', bonus: { con: 1 }, tratti: [['Conoscenze dell\'artefice', 'Doppio bonus di competenza alle prove di Storia su oggetti magici e congegni.'], ['Inventore', 'Competenza con gli strumenti da inventore; costruisci piccoli congegni.']] }, { n: 'Gnomo delle foreste', bonus: { dex: 1 }, tratti: [['Illusionista nato', 'Conosci il trucchetto Illusione minore.'], ['Parlare con le piccole bestie', 'Comunichi idee semplici con le bestie piccole.']] }] },
    { n: 'Mezzelfo', vel: 30, bonus: { cha: 2 }, scegliBonus: { n: 2, val: 1, escludi: ['cha'] }, lingue: 'Comune, Elfico e una lingua a scelta', abScelte: { n: 2 }, tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Retaggio fatato', 'Vantaggio ai TS contro l\'essere affascinato e la magia non può farti addormentare.'], ['Versatilità nelle abilità', 'Competenza in due abilità a scelta.']] },
    { n: 'Mezzorco', vel: 30, bonus: { str: 2, con: 1 }, lingue: 'Comune, Orchesco', abFisse: ['intimidazione'], tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Minaccioso', 'Competenza in Intimidazione.'], ['Tenacia implacabile', 'Quando scendi a 0 PF senza morire, resti a 1 PF. 1 volta per riposo lungo.'], ['Attacchi selvaggi', 'Con un critico in mischia aggiungi un altro dado di danno dell\'arma.']] },
    { n: 'Tiefling', vel: 30, bonus: { int: 1, cha: 2 }, lingue: 'Comune, Infernale', tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Resistenza infernale', 'Resistenza ai danni da fuoco.'], ['Eredità infernale', 'Conosci Taumaturgia; dal 3° livello Intimorire infernale, dal 5° Oscurità (Carisma).']] },
  ],
  2024: [
    { n: 'Aasimar', vel: 30, tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Resistenza celestiale', 'Resistenza ai danni necrotici e radiosi.'], ['Mani guaritrici', 'Azione magica: tocchi una creatura e tiri tanti d4 quanto il tuo bonus di competenza; recupera quei PF. 1 volta per riposo lungo.'], ['Portatore di luce', 'Conosci il trucchetto Luce (Carisma).']] },
    { n: 'Dragonide', vel: 30, drago: true, tratti: [['Arma a soffio', 'Al posto di un attacco: 1d10 danni del tipo del tuo antenato in un cono di 4,5 m o una linea di 9 m (TS Destrezza, CD 8 + Cos + competenza). Usi pari alla competenza per riposo lungo.'], ['Resistenza ai danni', 'Resistenza al tipo di danno del tuo antenato.'], ['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.']] },
    { n: 'Nano', vel: 30, pfLiv: 1, tratti: [['Scurovisione', 'Vedi al buio entro 36 m come in luce fioca.'], ['Resilienza nanica', 'Vantaggio ai TS contro l\'essere avvelenato e resistenza ai danni da veleno.'], ['Robustezza nanica', '+1 punto ferita per livello.'], ['Sensi della pietra', 'Azione bonus: percezione tellurica entro 18 m per 10 minuti. Usi pari alla competenza per riposo lungo.']] },
    { n: 'Elfo', vel: 30, abScelte: { n: 1, tra: ['intuizione', 'percezione', 'sopravvivenza'] }, tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Retaggio fatato', 'Vantaggio ai TS contro l\'essere affascinato.'], ['Sensi acuti', 'Competenza in Intuizione, Percezione o Sopravvivenza.'], ['Trance', 'Ti basta meditare 4 ore per un riposo lungo.']],
      sotto: [{ n: 'Alto elfo', tratti: [['Lignaggio: Alto elfo', 'Conosci Prestidigitazione (puoi cambiarlo dopo un riposo lungo con un trucchetto da mago); poi Individuazione del magico e Passo velato.']] }, { n: 'Drow', tratti: [['Lignaggio: Drow', 'Scurovisione 36 m; conosci Luci danzanti; poi Luminescenza e Oscurità.']] }, { n: 'Elfo silvano', vel: 35, tratti: [['Lignaggio: Elfo silvano', 'Velocità 10,5 m; conosci Artificio druidico; poi Passo veloce e Passare senza tracce.']] }] },
    { n: 'Gnomo', vel: 30, tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Astuzia gnomesca', 'Vantaggio ai TS di Intelligenza, Saggezza e Carisma.']],
      sotto: [{ n: 'Gnomo delle foreste', tratti: [['Lignaggio: delle foreste', 'Conosci Illusione minore e hai sempre preparato Parlare con gli animali.']] }, { n: 'Gnomo delle rocce', tratti: [['Lignaggio: delle rocce', 'Conosci Riparare e Prestidigitazione; costruisci piccoli congegni.']] }] },
    { n: 'Goliath', vel: 35, tratti: [['Corporatura possente', 'Vantaggio per liberarti dalla condizione afferrato; conti come una taglia più grande per il carico.'], ['Forma grande', 'Dal 5° livello puoi diventare Grande per 10 minuti.']], gigante: true },
    { n: 'Halfling', vel: 30, tratti: [['Coraggioso', 'Vantaggio ai TS contro la condizione spaventato.'], ['Agilità halfling', 'Puoi attraversare lo spazio di creature più grandi di te.'], ['Fortunato', 'Quando fai 1 al d20 di un test, puoi ritirare il dado.'], ['Furtività innata', 'Puoi nasconderti dietro una creatura più grande di te.']] },
    { n: 'Umano', vel: 30, abScelte: { n: 1 }, talento: true, tratti: [['Intraprendente', 'Ottieni Ispirazione eroica dopo ogni riposo lungo.'], ['Abile', 'Competenza in un\'abilità a scelta.'], ['Versatile', 'Un talento delle origini a scelta.']] },
    { n: 'Orco', vel: 30, tratti: [['Scatto adrenalinico', 'Azione bonus: Scatto e PF temporanei pari alla competenza. Usi pari alla competenza per riposo breve.'], ['Scurovisione', 'Vedi al buio entro 36 m come in luce fioca.'], ['Tenacia implacabile', 'Quando scendi a 0 PF senza morire, resti a 1 PF. 1 volta per riposo lungo.']] },
    { n: 'Tiefling', vel: 30, tratti: [['Scurovisione', 'Vedi al buio entro 18 m come in luce fioca.'], ['Presenza ultraterrena', 'Conosci il trucchetto Taumaturgia.']],
      sotto: [{ n: 'Abissale', tratti: [['Retaggio abissale', 'Resistenza ai danni da veleno; conosci Spruzzo velenoso; poi Raggio di infermità e Blocca persone.']] }, { n: 'Ctonio', tratti: [['Retaggio ctonio', 'Resistenza ai danni necrotici; conosci Tocco gelido; poi Vita falsata e Raggio di indebolimento.']] }, { n: 'Infernale', tratti: [['Retaggio infernale', 'Resistenza ai danni da fuoco; conosci Dardo di fuoco; poi Intimorire infernale e Oscurità.']] }] },
  ],
};

const G_GIGANTI = [
  { n: 'Gigante delle colline', d: 'Abbattere: quando colpisci una creatura Grande o più piccola puoi renderla prona.' },
  { n: 'Gigante del fuoco', d: 'Colpo infuocato: quando colpisci, +1d10 danni da fuoco.' },
  { n: 'Gigante del gelo', d: 'Morso del gelo: quando colpisci, +1d6 danni da freddo e velocità ridotta di 3 m.' },
  { n: 'Gigante delle nuvole', d: 'Passo tra le nuvole: azione bonus, teletrasporto fino a 9 m.' },
  { n: 'Gigante della pietra', d: 'Resistenza della pietra: reazione, riduci i danni subiti di 1d12 + Cos.' },
  { n: 'Gigante delle tempeste', d: 'Tuono della tempesta: reazione, 1d8 danni da tuono a chi ti colpisce entro 18 m.' },
];

// Background. 2014: abilità e lingue/strumenti. 2024: tre caratteristiche, talento delle origini, abilità.
const G_BACKGROUND = {
  2014: [
    { n: 'Accolito', ab: ['intuizione', 'religione'], altro: 'Due lingue a scelta' },
    { n: 'Artigiano di gilda', ab: ['intuizione', 'persuasione'], altro: 'Uno strumento da artigiano, una lingua' },
    { n: 'Ciarlatano', ab: ['inganno', 'rapidità di mano'], altro: 'Trucchi per il camuffamento, arnesi da falsario' },
    { n: 'Criminale', ab: ['furtività', 'inganno'], altro: 'Un set da gioco, arnesi da scasso' },
    { n: 'Eremita', ab: ['medicina', 'religione'], altro: 'Borsa da erborista, una lingua' },
    { n: 'Eroe popolare', ab: ['addestrare animali', 'sopravvivenza'], altro: 'Uno strumento da artigiano, veicoli terrestri' },
    { n: 'Forestiero', ab: ['atletica', 'sopravvivenza'], altro: 'Uno strumento musicale, una lingua' },
    { n: 'Intrattenitore', ab: ['acrobazia', 'intrattenere'], altro: 'Trucchi per il camuffamento, uno strumento musicale' },
    { n: 'Marinaio', ab: ['atletica', 'percezione'], altro: 'Strumenti da navigatore, veicoli acquatici' },
    { n: 'Monello', ab: ['furtività', 'rapidità di mano'], altro: 'Trucchi per il camuffamento, arnesi da scasso' },
    { n: 'Nobile', ab: ['persuasione', 'storia'], altro: 'Un set da gioco, una lingua' },
    { n: 'Saggio', ab: ['arcano', 'storia'], altro: 'Due lingue a scelta' },
    { n: 'Soldato', ab: ['atletica', 'intimidazione'], altro: 'Un set da gioco, veicoli terrestri' },
    { n: 'Personalizzato', ab: [], scegli: 2, altro: 'Due tra lingue e strumenti a scelta' },
  ],
  2024: [
    { n: 'Accolito', car: ['int', 'wis', 'cha'], tal: 'Iniziato alla Magia', lista: 'Chierico', ab: ['intuizione', 'religione'], altro: 'Strumenti da calligrafo' },
    { n: 'Artigiano', car: ['str', 'dex', 'int'], tal: 'Artigiano', ab: ['indagare', 'persuasione'], altro: 'Uno strumento da artigiano' },
    { n: 'Ciarlatano', car: ['dex', 'con', 'cha'], tal: 'Competente', ab: ['inganno', 'rapidità di mano'], altro: 'Arnesi da falsario' },
    { n: 'Contadino', car: ['str', 'con', 'wis'], tal: 'Duro a Morire', ab: ['addestrare animali', 'natura'], altro: 'Strumenti da falegname' },
    { n: 'Criminale', car: ['dex', 'con', 'int'], tal: 'Allerta', ab: ['furtività', 'rapidità di mano'], altro: 'Arnesi da scasso' },
    { n: 'Eremita', car: ['con', 'wis', 'cha'], tal: 'Guaritore', ab: ['medicina', 'religione'], altro: 'Borsa da erborista' },
    { n: 'Guardia', car: ['str', 'int', 'wis'], tal: 'Allerta', ab: ['atletica', 'percezione'], altro: 'Un set da gioco' },
    { n: 'Guida', car: ['dex', 'con', 'wis'], tal: 'Iniziato alla Magia', lista: 'Druido', ab: ['furtività', 'sopravvivenza'], altro: 'Strumenti da cartografo' },
    { n: 'Intrattenitore', car: ['str', 'dex', 'cha'], tal: 'Musicista', ab: ['acrobazia', 'intrattenere'], altro: 'Uno strumento musicale' },
    { n: 'Marinaio', car: ['str', 'dex', 'wis'], tal: 'Rissoso', ab: ['acrobazia', 'percezione'], altro: 'Strumenti da navigatore' },
    { n: 'Mercante', car: ['con', 'int', 'cha'], tal: 'Fortunato', ab: ['addestrare animali', 'persuasione'], altro: 'Strumenti da navigatore' },
    { n: 'Nobile', car: ['str', 'int', 'cha'], tal: 'Competente', ab: ['persuasione', 'storia'], altro: 'Un set da gioco' },
    { n: 'Saggio', car: ['con', 'int', 'wis'], tal: 'Iniziato alla Magia', lista: 'Mago', ab: ['arcano', 'storia'], altro: 'Strumenti da calligrafo' },
    { n: 'Scriba', car: ['dex', 'int', 'wis'], tal: 'Competente', ab: ['indagare', 'percezione'], altro: 'Strumenti da calligrafo' },
    { n: 'Soldato', car: ['str', 'dex', 'con'], tal: 'Attaccante Selvaggio', ab: ['atletica', 'intimidazione'], altro: 'Un set da gioco' },
    { n: 'Viandante', car: ['dex', 'wis', 'cha'], tal: 'Fortunato', ab: ['furtività', 'intuizione'], altro: 'Arnesi da scasso' },
    { n: 'Personalizzato', car: null, tal: null, ab: [], scegli: 2, altro: 'Uno strumento a scelta' },
  ],
};

// Talenti delle origini (2024), per l'Umano e il background personalizzato
const G_TALENTI_ORIGINE = ['Allerta', 'Artigiano', 'Attaccante Selvaggio', 'Competente', 'Duro a Morire', 'Fortunato', 'Guaritore', 'Iniziato alla Magia', 'Musicista', 'Rissoso'];
const G_TALENTI_EXTRA = {
  'Musicista': 'Competenza con tre strumenti musicali. Dopo un riposo, suonando, dai Ispirazione eroica a tanti alleati quanto la tua competenza.',
};

// Point buy: costo di ogni punteggio
const G_COSTO_PB = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const G_SERIE = [15, 14, 13, 12, 10, 8];

// Attrezzatura dei background (2014: si riceve sempre; 2024: questa oppure 50 mo)
const G_KIT_BG = {
  2014: {
    'Accolito': { ogg: ['Simbolo sacro', 'Libro di preghiere', '5 Bastoncini d\'incenso', 'Paramenti', 'Abiti comuni'], mo: 15 },
    'Artigiano di gilda': { ogg: ['Strumenti da artigiano', 'Lettera di presentazione della gilda', 'Abiti da viaggiatore'], mo: 15 },
    'Ciarlatano': { ogg: ['Abiti pregiati', 'Trucchi per il camuffamento', 'Attrezzi da truffa'], mo: 15 },
    'Criminale': { ogg: ['Piede di porco', 'Abiti comuni scuri con cappuccio'], mo: 15 },
    'Eremita': { ogg: ['Custodia per pergamene con appunti', 'Coperta invernale', 'Abiti comuni', 'Borsa da erborista'], mo: 5 },
    'Eroe popolare': { ogg: ['Strumenti da artigiano', 'Pala', 'Pentola di ferro', 'Abiti comuni'], mo: 10 },
    'Forestiero': { ogg: ['Bastone ferrato', 'Trappola da caccia', 'Trofeo di un animale', 'Abiti da viaggiatore'], mo: 10 },
    'Intrattenitore': { ogg: ['Strumento musicale', 'Regalo di un ammiratore', 'Costume'], mo: 15 },
    'Marinaio': { ogg: ['Randello', 'Corda di seta (15 m)', 'Portafortuna', 'Abiti comuni'], mo: 10 },
    'Monello': { ogg: ['Coltellino', 'Mappa della città', 'Topo domestico', 'Ricordo dei genitori', 'Abiti comuni'], mo: 10 },
    'Nobile': { ogg: ['Abiti pregiati', 'Anello con sigillo', 'Pergamena di lignaggio'], mo: 25 },
    'Saggio': { ogg: ['Boccetta d\'inchiostro', 'Pennino', 'Coltellino', 'Lettera di un collega morto', 'Abiti comuni'], mo: 10 },
    'Soldato': { ogg: ['Insegna del grado', 'Trofeo di un nemico', 'Set da gioco', 'Abiti comuni'], mo: 10 },
  },
  2024: {
    'Accolito': { ogg: ['Strumenti da calligrafo', 'Libro di preghiere', 'Simbolo sacro', 'Pergamena (10 fogli)', 'Veste'], mo: 8 },
    'Artigiano': { ogg: ['Strumenti da artigiano', '2 Borse', 'Abiti da viaggiatore'], mo: 32 },
    'Ciarlatano': { ogg: ['Arnesi da falsario', 'Costume', 'Abiti pregiati'], mo: 15 },
    'Contadino': { ogg: ['Falcetto', 'Strumenti da falegname', 'Kit del guaritore', 'Pentola di ferro', 'Pala', 'Abiti da viaggiatore'], mo: 30 },
    'Criminale': { ogg: ['2 Pugnali', 'Arnesi da scasso', 'Piede di porco', '2 Borse', 'Abiti da viaggiatore'], mo: 16 },
    'Eremita': { ogg: ['Bastone ferrato', 'Borsa da erborista', 'Sacco a pelo', 'Libro di filosofia', 'Lampada', '3 Ampolle d\'olio', 'Abiti da viaggiatore'], mo: 16 },
    'Guardia': { ogg: ['Lancia', 'Balestra leggera', '20 Quadrelli', 'Set da gioco', 'Lanterna schermabile', 'Manette', 'Faretra', 'Abiti da viaggiatore'], mo: 12 },
    'Guida': { ogg: ['Arco corto', '20 Frecce', 'Strumenti da cartografo', 'Sacco a pelo', 'Faretra', 'Tenda', 'Abiti da viaggiatore'], mo: 3 },
    'Intrattenitore': { ogg: ['Strumento musicale', '2 Costumi', 'Specchio', 'Profumo', 'Abiti da viaggiatore'], mo: 11 },
    'Marinaio': { ogg: ['Pugnale', 'Strumenti da navigatore', 'Corda', 'Abiti da viaggiatore'], mo: 20 },
    'Mercante': { ogg: ['Strumenti da navigatore', '2 Borse', 'Abiti da viaggiatore'], mo: 22 },
    'Nobile': { ogg: ['Set da gioco', 'Abiti pregiati', 'Profumo'], mo: 29 },
    'Saggio': { ogg: ['Bastone ferrato', 'Strumenti da calligrafo', 'Libro di storia', 'Pergamena (8 fogli)', 'Veste'], mo: 8 },
    'Scriba': { ogg: ['Strumenti da calligrafo', 'Abiti pregiati', 'Lampada', '3 Ampolle d\'olio', 'Pergamena (12 fogli)'], mo: 23 },
    'Soldato': { ogg: ['Lancia', 'Arco corto', '20 Frecce', 'Set da gioco', 'Kit del guaritore', 'Faretra', 'Abiti da viaggiatore'], mo: 14 },
    'Viandante': { ogg: ['2 Pugnali', 'Arnesi da scasso', 'Set da gioco', 'Sacco a pelo', '2 Borse', 'Abiti da viaggiatore'], mo: 16 },
  },
};

// Lingue tra cui scegliere
const G_LINGUE = {
  2014: { comuni: ['Comune', 'Elfico', 'Gigante', 'Gnomesco', 'Goblin', 'Halfling', 'Nanico', 'Orchesco'], esotiche: ['Abissale', 'Celestiale', 'Draconico', 'Gergo delle profondità', 'Infernale', 'Primordiale', 'Silvano', 'Sottocomune'] },
  2024: { comuni: ['Comune', 'Linguaggio dei segni comune', 'Draconico', 'Elfico', 'Gigante', 'Gnomesco', 'Goblin', 'Halfling', 'Nanico', 'Orchesco'], esotiche: ['Abissale', 'Celestiale', 'Gergo delle profondità', 'Infernale', 'Primordiale', 'Silvano', 'Sottocomune'] },
};

// Spunti per i dettagli del personaggio ("Un'idea" nella guida): scritti per Pocket Hero, non presi dai manuali
const G_IDEE = {
  tratti: [
    'Parla con gli animali come se potessero rispondere, e a volte giura che lo fanno.',
    'Conta tutto: monete, passi, stelle. Contare lo calma.',
    'Ride nei momenti sbagliati, soprattutto quando ha paura.',
    'Non dimentica mai un favore, né un torto.',
    'Colleziona piccoli oggetti da ogni posto in cui passa.',
    'Dice sempre la verità, anche quando sarebbe meglio tacere.',
    'Si offre per primo per i compiti pericolosi, e poi se ne pente ad alta voce.',
    'Cucina per tutti appena c\'è un fuoco acceso.',
    'Ha un proverbio per ogni occasione, quasi sempre inventato.',
    'Osserva in silenzio e parla solo quando ha qualcosa da dire.',
    'Si fida subito di chiunque gli offra da bere.',
    'Tiene un diario e ci annota i nomi di chi incontra.',
  ],
  ideali: [
    'Libertà: nessuno dovrebbe vivere in catene, di ferro o di debiti.',
    'Famiglia: quella di sangue e quella che si sceglie.',
    'Conoscenza: ogni segreto merita di essere scoperto.',
    'Onore: la parola data vale più dell\'oro.',
    'Equilibrio: ogni cosa ha il suo posto, anche il male.',
    'Redenzione: tutti meritano una seconda possibilità, anche io.',
    'Gloria: voglio che il mio nome venga cantato nelle taverne.',
    'Protezione: chi è forte deve difendere chi non lo è.',
    'Avventura: la strada è più interessante della meta.',
    'Giustizia: le regole valgono per tutti, re compresi.',
  ],
  legami: [
    'Cerco la persona che ha distrutto il mio villaggio.',
    'Devo la vita a un compagno di viaggio: un giorno ripagherò il debito.',
    'Porto con me una lettera che non ho mai avuto il coraggio di aprire.',
    'Il mio maestro è scomparso: voglio sapere cosa gli è successo.',
    'Ho promesso a mia sorella che sarei tornato ricco.',
    'Proteggo un oggetto di famiglia che altri vorrebbero rubare.',
    'Il mio vecchio gruppo mi ha tradito: li ritroverò.',
    'C\'è un tempio, una bottega o una taverna che considero casa.',
    'Un drago ha un conto in sospeso con me (o io con lui).',
    'Ho un figlio, un fratello o un amico che non sa dove sono.',
  ],
  difetti: [
    'Non so resistere a una scommessa.',
    'Mi fido troppo dei potenti e troppo poco dei poveri.',
    'Quando mi arrabbio non ragiono più.',
    'Mento sulle piccole cose, per abitudine.',
    'Ho paura del buio e faccio di tutto per non ammetterlo.',
    'Non riesco a lasciare un tesoro dove l\'ho trovato.',
    'Giudico le persone dal primo sguardo, e sbaglio spesso.',
    'Ho un segreto che, se scoperto, mi rovinerebbe.',
    'Non chiedo mai aiuto, nemmeno quando serve.',
    'Bevo più di quanto dovrei.',
  ],
  aspetto: [
    'Una cicatrice sottile sul sopracciglio, occhi chiari, capelli legati in fretta.',
    'Alto e magro, mani sempre macchiate d\'inchiostro.',
    'Spalle larghe, sorriso storto, un dente d\'oro.',
    'Vestiti consumati ma puliti, un ciondolo che non toglie mai.',
    'Lentiggini, capelli corti e un tatuaggio sul polso che non spiega.',
    'Piccolo di statura, voce sorprendentemente profonda.',
  ],
};
