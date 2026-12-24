/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══════════════════════════════════════════════════════════════
// PROGRESSIONE DELLE CLASSI (SRD 5.1 per il 2014, SRD 5.2.1 per il 2024)
// Usata da "Sali di livello" (js/livello.js). Per ogni classe:
//   dv: dado vita · mag: 'piena' | 'mezza' | 'patto' | null
//   sotto: livello in cui si sceglie la sottoclasse
//   asi: livelli con aumento di caratteristica o talento (nel 2024 il 19 è il Dono epico)
//   f: privilegi dal 2° livello in su, [nome, descrizione breve]
//   srd: la sottoclasse dell'SRD, con la parola per riconoscerla e i suoi privilegi
// Il 1° livello lo fa la guida di creazione.
// ══════════════════════════════════════════════════════════════

const LIVELLI = {
  Barbaro: {
    dv: 12, mag: null, sotto: { 2014: 3, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    f: {
      2014: {
        2: [['Attacco irruento', 'Al primo attacco del turno puoi attaccare con vantaggio con la Forza; fino al tuo prossimo turno chi ti attacca ha vantaggio.'], ['Percezione del pericolo', 'Vantaggio ai TS su Destrezza contro effetti che vedi, se non sei accecato, assordato o incapacitato.']],
        3: [['Cammino primordiale', 'Scegli il tuo cammino.']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.'], ['Movimento veloce', '+3 m di velocità se non indossi armature pesanti.']],
        7: [['Istinto ferino', 'Vantaggio all\'iniziativa; se sei sorpreso puoi agire lo stesso entrando in ira.']],
        9: [['Critico brutale', 'Con un critico in mischia tiri un dado danno dell\'arma in più (due all\'13°, tre al 17°).']],
        11: [['Furia implacabile', 'In ira, se scendi a 0 PF fai un TS su Costituzione CD 10 (+5 ogni volta): se riesci resti a 1 PF.']],
        15: [['Furia persistente', 'L\'ira finisce solo se svieni o se decidi di finirla.']],
        18: [['Potenza indomabile', 'Se una prova di Forza dà meno del tuo punteggio di Forza, usi il punteggio.']],
        20: [['Campione primordiale', '+4 a Forza e Costituzione, fino a un massimo di 24.']],
      },
      2024: {
        2: [['Senso del pericolo', 'Vantaggio ai TS su Destrezza, se non sei incapacitato.'], ['Attacco irruento', 'Al primo tiro di attacco con la Forza del turno hai vantaggio; fino al tuo prossimo turno chi ti attacca ha vantaggio.']],
        3: [['Conoscenza primordiale', 'Una competenza in più tra le abilità del barbaro; in ira usi la Forza per alcune prove (Acrobazia, Furtività, Intimidire, Percezione, Sopravvivenza).']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.'], ['Movimento veloce', '+3 m di velocità se non indossi armature pesanti.']],
        7: [['Istinto ferino', 'Vantaggio all\'iniziativa.'], ['Balzo istintivo', 'Quando entri in ira puoi muoverti fino a metà della velocità.']],
        9: [['Colpo brutale', 'Rinunci al vantaggio dell\'attacco irruento: se colpisci +1d10 danni e un effetto (spinta di 4,5 m o velocità dimezzata).']],
        11: [['Furia implacabile', 'In ira, se scendi a 0 PF fai un TS su Costituzione CD 10 (+5 ogni volta): se riesci torni a PF pari al doppio del livello.']],
        13: [['Colpo brutale migliorato', 'Nuovi effetti del colpo brutale: svantaggio al prossimo TS o niente reazioni.']],
        15: [['Furia persistente', 'All\'iniziativa recuperi gli usi d\'ira (una volta per riposo lungo); l\'ira dura finché sei cosciente.']],
        17: [['Colpo brutale migliorato', 'Il colpo brutale fa +2d10 danni e applica due effetti.']],
        18: [['Potenza indomabile', 'Se una prova o un TS di Forza dà meno del tuo punteggio di Forza, usi il punteggio.']],
        20: [['Campione primordiale', '+4 a Forza e Costituzione, fino a un massimo di 25.']],
      },
    },
    srd: {
      2014: { nome: 'Cammino del Berserker', chiave: 'berserker', f: { 3: [['Frenesia', 'In ira puoi andare in frenesia: un attacco in mischia extra come azione bonus a ogni turno; alla fine subisci un livello di esaurimento.']], 6: [['Furia incontenibile', 'In ira non puoi essere affascinato o spaventato.']], 10: [['Presenza intimidatoria', 'Azione: spaventi una creatura entro 9 m (TS Saggezza).']], 14: [['Ritorsione', 'Se una creatura entro 1,5 m ti danneggia, reazione: un attacco in mischia contro di lei.']] } },
      2024: { nome: 'Cammino del Berserker', chiave: 'berserker', f: { 3: [['Frenesia', 'In ira, col primo attacco irruento che colpisce fai danni extra: tanti d6 quanto il tuo bonus ai danni d\'ira.']], 6: [['Furia incontenibile', 'In ira sei immune ad affascinato e spaventato; se lo eri, l\'effetto finisce.']], 10: [['Ritorsione', 'Se una creatura entro 1,5 m ti danneggia, reazione: un attacco in mischia contro di lei.']], 14: [['Presenza intimidatoria', 'Azione bonus: spaventi le creature che scegli entro 9 m (TS Saggezza).']] } },
    },
  },

  Bardo: {
    dv: 8, mag: 'piena', sotto: { 2014: 3, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    trucchetti: { 2014: [2, 4, 10], 2024: [2, 4, 10] },
    conosciuti: { 2014: [4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 15, 16, 18, 19, 19, 20, 22, 22, 22], 2024: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22] },
    f: {
      2014: {
        2: [['Factotum', 'Metà del bonus di competenza alle prove di caratteristica in cui non sei competente.'], ['Canto di riposo', 'Durante un riposo breve chi ti ascolta e spende dadi vita recupera 1d6 PF in più (1d8 al 9°, 1d10 al 13°, 1d12 al 17°).']],
        3: [['Collegio bardico', 'Scegli il tuo collegio.'], ['Maestria', 'Raddoppi il bonus di competenza in due abilità.']],
        5: [['Ispirazione bardica d8', 'Il dado di ispirazione diventa d8.'], ['Fonte d\'ispirazione', 'Recuperi le ispirazioni bardiche anche con un riposo breve.']],
        6: [['Controfascino', 'Azione: tu e gli alleati entro 9 m avete vantaggio ai TS contro spaventato e affascinato.']],
        10: [['Ispirazione bardica d10', 'Il dado di ispirazione diventa d10.'], ['Maestria', 'Altre due abilità con maestria.'], ['Segreti magici', 'Impari due incantesimi da qualsiasi classe.']],
        14: [['Segreti magici', 'Altri due incantesimi da qualsiasi classe.']],
        15: [['Ispirazione bardica d12', 'Il dado di ispirazione diventa d12.']],
        18: [['Segreti magici', 'Altri due incantesimi da qualsiasi classe.']],
        20: [['Ispirazione superiore', 'Se tiri l\'iniziativa senza ispirazioni, ne recuperi una.']],
      },
      2024: {
        2: [['Maestria', 'Raddoppi il bonus di competenza in due abilità.'], ['Factotum', 'Metà del bonus di competenza alle prove di caratteristica in cui non sei competente.']],
        5: [['Ispirazione bardica d8', 'Il dado di ispirazione diventa d8.'], ['Fonte d\'ispirazione', 'Recuperi le ispirazioni anche con un riposo breve; puoi spendere uno slot per riaverne una.']],
        7: [['Controfascino', 'Reazione: un alleato entro 9 m che fallisce un TS contro affascinato o spaventato lo ripete con vantaggio.']],
        9: [['Maestria', 'Altre due abilità con maestria.']],
        10: [['Ispirazione bardica d10', 'Il dado di ispirazione diventa d10.'], ['Segreti magici', 'Puoi preparare incantesimi delle liste di bardo, chierico, druido e mago.']],
        15: [['Ispirazione bardica d12', 'Il dado di ispirazione diventa d12.']],
        18: [['Ispirazione superiore', 'All\'iniziativa recuperi ispirazioni fino ad averne almeno due.']],
        20: [['Parole di creazione', 'Hai sempre preparati Parola del potere: guarire e Parola del potere: uccidere, e puoi colpire una seconda creatura.']],
      },
    },
    srd: {
      2014: { nome: 'Collegio della Sapienza', chiave: 'sapienza', f: { 3: [['Competenze bonus', 'Competenza in tre abilità a scelta.'], ['Parole taglienti', 'Reazione: spendi un\'ispirazione per sottrarla a un tiro di attacco, prova o danno di una creatura entro 18 m.']], 6: [['Segreti magici aggiuntivi', 'Due incantesimi da qualsiasi classe.']], 14: [['Abilità impareggiabile', 'Spendi un\'ispirazione e aggiungila a una tua prova di caratteristica.']] } },
      2024: { nome: 'Collegio della Sapienza', chiave: 'sapienza', f: { 3: [['Competenze bonus', 'Competenza in tre abilità a scelta.'], ['Parole taglienti', 'Reazione: spendi un\'ispirazione per sottrarla a un tiro di attacco, danno o prova di una creatura entro 18 m.']], 6: [['Scoperte magiche', 'Due incantesimi da chierico, druido o mago, sempre preparati.']], 14: [['Abilità impareggiabile', 'Se fallisci una prova o un tiro di attacco, aggiungi un dado di ispirazione.']] } },
    },
  },

  Chierico: {
    dv: 8, mag: 'piena', sotto: { 2014: 1, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    trucchetti: { 2014: [3, 4, 10], 2024: [3, 4, 10] },
    conosciuti: { 2014: 'preparati', 2024: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22] },
    f: {
      2014: {
        2: [['Incanalare divinità', 'Un uso per riposo breve o lungo (due al 6°, tre al 18°).'], ['Scacciare non morti', 'Azione: i non morti entro 9 m che falliscono un TS su Saggezza fuggono per 1 minuto.']],
        5: [['Distruggere non morti', 'Scacciando, i non morti di GS 1/2 o meno vengono distrutti (GS 1 all\'8°, 2 all\'11°, 3 al 14°, 4 al 17°).']],
        10: [['Intervento divino', 'Azione: chiedi aiuto al tuo dio; riesce se tiri sul d100 meno del tuo livello.']],
        20: [['Intervento divino migliorato', 'L\'intervento divino riesce sempre.']],
      },
      2024: {
        2: [['Incanalare divinità', 'Due usi (tre al 6°, quattro al 18°); ne recuperi uno col riposo breve. Scintilla divina e Scacciare non morti.']],
        5: [['Incenerire non morti', 'Quando scacci, i non morti che falliscono subiscono danni radiosi pari a tanti d8 quanto il modificatore di Saggezza.']],
        7: [['Colpi benedetti', 'Scegli: Colpo divino (+1d8 danni con le armi una volta per turno) o Incantesimi potenti (+Saggezza ai danni dei trucchetti).']],
        10: [['Intervento divino', 'Azione: lanci gratis un incantesimo da chierico di 5° livello o meno; una volta per riposo lungo.']],
        14: [['Colpi benedetti migliorati', 'Il colpo divino sale a 2d8, oppure gli incantesimi potenti concedono anche PF temporanei.']],
        20: [['Intervento divino superiore', 'Con l\'intervento divino puoi lanciare Desiderio.']],
      },
    },
    srd: {
      2014: { nome: 'Dominio della Vita', chiave: 'vita', f: { 2: [['Incanalare divinità: Preservare la vita', 'Azione: dividi PF pari a 5 × livello tra le creature entro 9 m, fino a metà dei loro PF massimi.']], 6: [['Guaritore benedetto', 'Quando curi un altro con un incantesimo, recuperi anche tu 2 + livello dell\'incantesimo.']], 8: [['Colpo divino', 'Una volta per turno +1d8 danni radiosi con le armi (2d8 al 14°).']], 17: [['Guarigione suprema', 'I dadi delle tue cure danno sempre il massimo.']] } },
      2024: { nome: 'Dominio della Vita', chiave: 'vita', f: { 3: [['Discepolo della vita', 'Le tue cure con slot danno 2 + livello dello slot PF in più.'], ['Incantesimi del Dominio della Vita', 'Aiuto, Benedizione, Cura ferite, Ristorare inferiore sempre preparati (altri ai livelli 5, 7, 9).'], ['Preservare la vita', 'Incanalare divinità: dividi PF pari a 5 × livello tra le creature entro 9 m.']], 6: [['Guaritore benedetto', 'Quando curi un altro con uno slot, recuperi anche tu 2 + livello dello slot.']], 17: [['Guarigione suprema', 'I dadi delle tue cure danno sempre il massimo.']] } },
    },
  },

  Druido: {
    dv: 8, mag: 'piena', sotto: { 2014: 2, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    trucchetti: { 2014: [2, 4, 10], 2024: [2, 4, 10] },
    conosciuti: { 2014: 'preparati', 2024: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22] },
    f: {
      2014: {
        2: [['Forma selvatica', 'Azione: diventi una bestia di GS 1/4 senza velocità di volo o nuoto; due usi per riposo breve.'], ['Circolo druidico', 'Scegli il tuo circolo.']],
        4: [['Forma selvatica migliorata', 'Bestie fino a GS 1/2, anche con velocità di nuoto.']],
        8: [['Forma selvatica migliorata', 'Bestie fino a GS 1, anche con velocità di volo.']],
        18: [['Corpo senza tempo', 'Invecchi un anno ogni dieci.'], ['Incantesimi bestiali', 'Puoi lanciare incantesimi in forma selvatica.']],
        20: [['Arcidruido', 'Usi la forma selvatica quante volte vuoi e ignori le componenti verbali e somatiche.']],
      },
      2024: {
        2: [['Forma selvatica', 'Azione bonus: diventi una bestia; due usi (tre al 6°, quattro al 17°), ne recuperi uno col riposo breve.'], ['Compagno selvatico', 'Spendi uno slot o un uso di forma selvatica per lanciare Trova famiglio.']],
        5: [['Ripresa selvatica', 'Spendi un uso di forma selvatica per riavere uno slot di 1° livello… o il contrario.']],
        7: [['Furia elementale', 'Scegli: Lancio potente (+Saggezza ai danni dei trucchetti) o Colpo primordiale (+1d8 danni elementali con le armi o in forma selvatica).']],
        15: [['Furia elementale migliorata', 'Gittata dei trucchetti +90 m, oppure il colpo primordiale sale a 2d8.']],
        18: [['Incantesimi bestiali', 'Puoi lanciare incantesimi in forma selvatica.']],
        20: [['Arcidruido', 'All\'iniziativa recuperi un uso di forma selvatica; puoi convertirli in slot.']],
      },
    },
    srd: {
      2014: { nome: 'Circolo della Terra', chiave: 'terra', f: { 2: [['Trucchetto bonus', 'Un trucchetto da druido in più.'], ['Recupero naturale', 'Durante un riposo breve recuperi slot per un totale pari a metà del livello da druido.']], 3: [['Incantesimi del circolo', 'Incantesimi sempre preparati in base al terreno scelto (altri ai livelli 5, 7, 9).']], 6: [['Andatura sulla terra', 'Il terreno difficile non magico non ti rallenta.']], 10: [['Protezione della natura', 'Non puoi essere affascinato o spaventato da elementali e folletti; immune a veleno e malattie.']], 14: [['Santuario della natura', 'Bestie e piante devono fare un TS su Saggezza per attaccarti.']] } },
      2024: { nome: 'Circolo della Terra', chiave: 'terra', f: { 3: [['Incantesimi del circolo della terra', 'Dopo un riposo lungo scegli un terreno: arido, polare, temperato o tropicale; i suoi incantesimi sono preparati.'], ['Aiuto della terra', 'Azione di Magia con un uso di forma selvatica: 2d6 danni necrotici ai nemici e 2d6 PF a un alleato.']], 6: [['Recupero naturale', 'Una volta per riposo lungo, durante un riposo breve recuperi slot per metà del livello da druido.']], 10: [['Protezione della natura', 'Immune ad avvelenato e resistenza a un tipo di danno del tuo terreno.']], 14: [['Santuario della natura', 'Azione di Magia con forma selvatica: alberi spettrali danno copertura agli alleati.']] } },
    },
  },

  Guerriero: {
    dv: 10, mag: null, sotto: { 2014: 3, 2024: 3 },
    asi: { 2014: [4, 6, 8, 12, 14, 16, 19], 2024: [4, 6, 8, 12, 14, 16] },
    f: {
      2014: {
        2: [['Azione impetuosa', 'Una volta per riposo breve fai un\'azione in più nel tuo turno (due usi al 17°).']],
        3: [['Archetipo marziale', 'Scegli il tuo archetipo.']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.']],
        9: [['Indomito', 'Ripeti un TS fallito; un uso per riposo lungo (due al 13°, tre al 17°).']],
        11: [['Attacco extra (2)', 'Attacchi tre volte.']],
        13: [['Indomito (2 usi)', 'Due usi per riposo lungo.']],
        17: [['Azione impetuosa (2 usi)', 'Due usi per riposo, uno per turno.'], ['Indomito (3 usi)', 'Tre usi per riposo lungo.']],
        20: [['Attacco extra (3)', 'Attacchi quattro volte.']],
      },
      2024: {
        2: [['Azione impetuosa', 'Una volta per riposo breve fai un\'azione in più (non di Magia); due usi al 17°.'], ['Mente tattica', 'Se fallisci una prova, spendi un uso di Recuperare energie per aggiungere 1d10.']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.'], ['Spostamento tattico', 'Quando usi Recuperare energie puoi muoverti di metà velocità senza attacchi di opportunità.']],
        9: [['Indomito', 'Ripeti un TS fallito con un bonus pari al livello; un uso per riposo lungo (due al 13°, tre al 17°).'], ['Maestro tattico', 'Con le armi di cui conosci la padronanza puoi usare Spingere, Fiaccare o Rallentare.']],
        11: [['Due attacchi extra', 'Attacchi tre volte.']],
        13: [['Indomito (2 usi)', 'Due usi per riposo lungo.'], ['Attacchi studiati', 'Se manchi una creatura, hai vantaggio al prossimo attacco contro di lei.']],
        17: [['Azione impetuosa (2 usi)', 'Due usi per riposo, uno per turno.'], ['Indomito (3 usi)', 'Tre usi per riposo lungo.']],
        20: [['Tre attacchi extra', 'Attacchi quattro volte.']],
      },
    },
    srd: {
      2014: { nome: 'Campione', chiave: 'campione', f: { 3: [['Critico migliorato', 'Colpo critico con 19 o 20.']], 7: [['Atleta straordinario', 'Metà della competenza alle prove di Forza, Destrezza e Costituzione non competenti; salto più lungo.']], 10: [['Stile di combattimento aggiuntivo', 'Un secondo stile di combattimento.']], 15: [['Critico superiore', 'Colpo critico con 18, 19 o 20.']], 18: [['Sopravvissuto', 'A inizio turno, se hai metà PF o meno (ma più di 0), recuperi 5 + Costituzione PF.']] } },
      2024: { nome: 'Campione', chiave: 'campione', f: { 3: [['Critico migliorato', 'Colpo critico con 19 o 20.'], ['Atleta straordinario', 'Vantaggio all\'iniziativa e alle prove di Atletica; salti più lunghi dopo un critico.']], 7: [['Stile di combattimento aggiuntivo', 'Un secondo stile di combattimento.']], 10: [['Guerriero eroico', 'A inizio turno, se non hai ispirazione eroica, la ottieni.']], 15: [['Critico superiore', 'Colpo critico con 18, 19 o 20.']], 18: [['Sopravvissuto', 'Vantaggio ai TS contro la morte; a inizio turno, sotto metà PF, recuperi 5 + Costituzione PF.']] } },
    },
  },

  Ladro: {
    dv: 8, mag: null, sotto: { 2014: 3, 2024: 3 },
    asi: { 2014: [4, 8, 10, 12, 16, 19], 2024: [4, 8, 10, 12, 16] },
    f: {
      2014: {
        2: [['Azione scaltra', 'Azione bonus: Scatto, Disimpegno o Nascondersi.']],
        3: [['Archetipo ladresco', 'Scegli il tuo archetipo.']],
        5: [['Schivata prodigiosa', 'Reazione: dimezzi i danni di un attacco di un nemico che vedi.']],
        6: [['Maestria', 'Altre due abilità con maestria.']],
        7: [['Elusione', 'Con un TS su Destrezza riuscito non subisci danni, se fallito metà.']],
        11: [['Talento affidabile', 'Nelle prove in cui sei competente, un 9 o meno sul d20 vale 10.']],
        14: [['Percezione cieca', 'Sai dove sono le creature nascoste o invisibili entro 3 m, se senti.']],
        15: [['Mente sfuggente', 'Competenza nei TS su Saggezza.']],
        18: [['Inafferrabile', 'Nessun tiro di attacco contro di te ha vantaggio, se non sei incapacitato.']],
        20: [['Colpo di fortuna', 'Un attacco mancato colpisce, o una prova fallita diventa 20; una volta per riposo breve.']],
      },
      2024: {
        2: [['Azione scaltra', 'Azione bonus: Scatto, Disimpegno o Nascondersi.']],
        3: [['Mira stabile', 'Azione bonus: vantaggio al prossimo attacco se non ti muovi nel turno.']],
        5: [['Colpo astuto', 'Rinunci a dadi dell\'attacco furtivo per effetti: avvelenare, sgambettare, ritirarsi.'], ['Schivata prodigiosa', 'Reazione: dimezzi i danni di un attacco di un nemico che vedi.']],
        6: [['Maestria', 'Altre due abilità con maestria.']],
        7: [['Elusione', 'Con un TS su Destrezza riuscito non subisci danni, se fallito metà.'], ['Talento affidabile', 'Nelle prove in cui sei competente, un 9 o meno sul d20 vale 10.']],
        11: [['Colpo astuto migliorato', 'Puoi usare due effetti del colpo astuto insieme.']],
        14: [['Colpi subdoli', 'Nuovi effetti del colpo astuto: stordire, tramortire, oscurare.']],
        15: [['Mente sfuggente', 'Competenza nei TS su Saggezza e Carisma.']],
        18: [['Inafferrabile', 'Nessun tiro di attacco contro di te ha vantaggio, se non sei incapacitato.']],
        20: [['Colpo di fortuna', 'Una prova fallita diventa 20; una volta per riposo breve.']],
      },
    },
    srd: {
      2014: { nome: 'Furfante', chiave: 'furfante', f: { 3: [['Mani veloci', 'Con l\'azione scaltra: Rapidità di mano, attrezzi da scasso o Usare un oggetto.'], ['Lavoro al secondo piano', 'Arrampicarti non ti costa movimento extra; salti più lunghi.']], 9: [['Furtività suprema', 'Vantaggio alle prove di Furtività se ti muovi al massimo a metà velocità.']], 13: [['Usare oggetti magici', 'Ignori i requisiti di classe, specie e livello degli oggetti magici.']], 17: [['Riflessi da ladro', 'Al primo round del combattimento fai due turni.']] } },
      2024: { nome: 'Furfante', chiave: 'furfante', f: { 3: [['Mani veloci', 'Con l\'azione bonus: Rapidità di mano, attrezzi da scasso o Utilizzare un oggetto.'], ['Lavoro al secondo piano', 'Velocità di scalata pari alla velocità; salti più lunghi.']], 9: [['Furtività suprema', 'Nuovo colpo astuto: Attacco furtivo senza farti scoprire.']], 13: [['Usare oggetti magici', 'Ignori i requisiti degli oggetti magici e puoi sintonizzarne quattro.']], 17: [['Riflessi da ladro', 'Al primo round del combattimento fai due turni.']] } },
    },
  },

  Mago: {
    dv: 6, mag: 'piena', sotto: { 2014: 2, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    trucchetti: { 2014: [3, 4, 10], 2024: [3, 4, 10] },
    conosciuti: { 2014: 'libro', 2024: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 18, 19, 21, 22, 23, 24, 25] },
    f: {
      2014: {
        2: [['Tradizione arcana', 'Scegli la tua scuola.']],
        18: [['Maestria degli incantesimi', 'Un incantesimo di 1° e uno di 2° livello si lanciano senza slot.']],
        20: [['Incantesimi distintivi', 'Due incantesimi di 3° livello sempre preparati, una volta ciascuno senza slot per riposo breve.']],
      },
      2024: {
        2: [['Studioso', 'Maestria in un\'abilità tra Arcano, Storia, Indagare, Medicina, Natura o Religione.']],
        5: [['Memorizzare incantesimi', 'Dopo un riposo breve puoi cambiare un incantesimo preparato con un altro del libro.']],
        18: [['Maestria degli incantesimi', 'Un incantesimo di 1° e uno di 2° livello si lanciano senza slot.']],
        20: [['Incantesimi distintivi', 'Due incantesimi di 3° livello sempre preparati, una volta ciascuno senza slot per riposo breve.']],
      },
    },
    srd: {
      2014: { nome: 'Scuola di Invocazione', chiave: 'invoca', f: { 2: [['Studioso di invocazione', 'Copiare incantesimi di invocazione costa metà tempo e denaro.'], ['Plasmare incantesimi', 'Proteggi dai tuoi incantesimi di invocazione 1 + livello dell\'incantesimo creature.']], 6: [['Trucchetto potente', 'I tuoi trucchetti fanno metà danni anche se il bersaglio supera il TS.']], 10: [['Invocazione potenziata', '+Intelligenza ai danni degli incantesimi di invocazione.']], 14: [['Sovraccarico', 'Massimi danni con un incantesimo di 5° livello o meno; poi danni necrotici se lo rifai prima di un riposo lungo.']] } },
      2024: { nome: 'Invocatore', chiave: 'invoca', f: { 3: [['Studioso di invocazione', 'Aggiungi due incantesimi di invocazione gratis al libro (e uno a ogni livello di slot nuovo).'], ['Trucchetto potente', 'I trucchetti che mancano o fanno superare il TS fanno comunque metà danni.']], 6: [['Plasmare incantesimi', 'Proteggi dai tuoi incantesimi di invocazione 1 + livello dell\'incantesimo creature.']], 10: [['Invocazione potenziata', '+Intelligenza ai danni degli incantesimi di invocazione.']], 14: [['Sovraccarico', 'Massimi danni con un incantesimo di 5° livello o meno; poi danni necrotici se lo rifai prima di un riposo lungo.']] } },
    },
  },

  Monaco: {
    dv: 8, mag: null, sotto: { 2014: 3, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    f: {
      2014: {
        2: [['Ki', 'Punti ki pari al livello, recuperati col riposo breve: Raffica di colpi, Difesa paziente, Passo del vento.'], ['Movimento senza armatura', '+3 m di velocità senza armatura né scudo (cresce con i livelli).']],
        3: [['Tradizione monastica', 'Scegli la tua tradizione.'], ['Deviare proiettili', 'Reazione: riduci i danni di un proiettile di 1d10 + Destrezza + livello; a 0 puoi rilanciarlo con 1 ki.']],
        4: [['Caduta lenta', 'Reazione: riduci i danni da caduta di 5 × livello.']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.'], ['Colpo stordente', '1 ki quando colpisci: TS su Costituzione o stordito fino alla fine del tuo prossimo turno.']],
        6: [['Colpi potenziati dal ki', 'I colpi senz\'armi contano come magici.']],
        7: [['Elusione', 'Con un TS su Destrezza riuscito non subisci danni, se fallito metà.'], ['Quiete mentale', 'Azione: finisci un effetto che ti affascina o spaventa.']],
        10: [['Purezza del corpo', 'Immune a malattie e veleno.']],
        13: [['Lingua del sole e della luna', 'Capisci tutte le lingue parlate e ogni creatura capisce te.']],
        14: [['Anima di diamante', 'Competenza in tutti i TS; 1 ki per ripeterne uno fallito.']],
        15: [['Corpo senza tempo', 'Niente fame, sete e vecchiaia magica.']],
        18: [['Corpo vuoto', '4 ki: invisibile per 1 minuto con resistenza ai danni.']],
        20: [['Perfezione interiore', 'All\'iniziativa, se non hai ki, ne recuperi 4.']],
      },
      2024: {
        2: [['Focus del monaco', 'Punti focus pari al livello, recuperati col riposo breve: Raffica di colpi, Difesa paziente, Passo del vento.'], ['Movimento senza armatura', '+3 m di velocità senza armatura né scudo (cresce con i livelli).'], ['Metabolismo straordinario', 'All\'iniziativa recuperi tutti i focus e PF pari a un dado di arti marziali + livello; una volta per riposo lungo.']],
        3: [['Deviare attacchi', 'Reazione: riduci i danni di un attacco (contundenti, perforanti, taglienti) di 1d10 + Destrezza + livello; a 0 puoi rimandarlo con 1 focus.']],
        4: [['Caduta lenta', 'Reazione: riduci i danni da caduta di 5 × livello.']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.'], ['Colpo stordente', '1 focus quando colpisci: TS su Costituzione o stordito; se riesce, velocità dimezzata e vantaggio al prossimo attacco.']],
        6: [['Colpi potenziati', 'I colpi senz\'armi possono fare danni da forza.']],
        7: [['Elusione', 'Con un TS su Destrezza riuscito non subisci danni, se fallito metà.']],
        9: [['Movimento acrobatico', 'Corri su pareti verticali e sull\'acqua durante il turno.']],
        10: [['Focus migliorato', 'Raffica di colpi, Difesa paziente e Passo del vento migliorano.'], ['Ristoro interiore', 'Azione: finisci affascinato, spaventato o avvelenato su di te.']],
        13: [['Deviare energia', 'Deviare attacchi funziona contro ogni tipo di danno.']],
        14: [['Sopravvissuto disciplinato', 'Competenza in tutti i TS; 1 focus per ripeterne uno fallito.']],
        15: [['Focus perfetto', 'All\'iniziativa, se hai 3 focus o meno, sali a 4.']],
        18: [['Difesa superiore', '3 focus: resistenza a tutti i danni tranne forza per 1 minuto.']],
        20: [['Corpo e mente', '+4 a Destrezza e Saggezza, fino a un massimo di 25.']],
      },
    },
    srd: {
      2014: { nome: 'Via della Mano Aperta', chiave: 'mano aperta', f: { 3: [['Tecnica della mano aperta', 'Con la raffica di colpi: buttare prono, spingere di 4,5 m o togliere le reazioni.']], 6: [['Integrità del corpo', 'Azione: recuperi PF pari a 3 × livello; una volta per riposo lungo.']], 11: [['Tranquillità', 'Dopo un riposo lungo sei sotto Santuario fino al prossimo.']], 17: [['Palmo tremante', '3 ki: vibrazioni letali; poi la creatura fa un TS su Costituzione o scende a 0 PF.']] } },
      2024: { nome: 'Guerriero della Mano Aperta', chiave: 'mano aperta', f: { 3: [['Tecnica della mano aperta', 'Con la raffica di colpi: togliere le reazioni, spingere di 4,5 m o buttare prono.']], 6: [['Integrità del corpo', 'Azione bonus: recuperi un dado di arti marziali + Saggezza PF; usi pari alla Saggezza.']], 11: [['Passo rapido', 'Con la raffica di colpi o la difesa paziente puoi anche usare Passo del vento.']], 17: [['Palmo tremante', '4 focus: vibrazioni letali; poi 10d12 danni da forza (TS su Costituzione dimezza).']] } },
    },
  },

  Paladino: {
    dv: 10, mag: 'mezza', sotto: { 2014: 3, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    conosciuti: { 2014: 'preparati-mezzi', 2024: [2, 3, 4, 5, 6, 6, 7, 7, 9, 9, 10, 10, 11, 11, 12, 12, 14, 14, 15, 15] },
    f: {
      2014: {
        2: [['Stile di combattimento', 'Scegli uno stile di combattimento.'], ['Incantesimi', 'Prepari incantesimi da paladino col Carisma.'], ['Punizione divina', 'Quando colpisci spendi uno slot: +2d8 radiosi (+1d8 per slot superiore, +1d8 contro non morti e immondi).']],
        3: [['Salute divina', 'Immune alle malattie.'], ['Giuramento sacro', 'Scegli il tuo giuramento.']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.']],
        6: [['Aura di protezione', 'Tu e gli alleati entro 3 m aggiungete il tuo Carisma ai TS.']],
        10: [['Aura di coraggio', 'Tu e gli alleati entro 3 m non potete essere spaventati.']],
        11: [['Punizione divina migliorata', 'Ogni colpo in mischia fa +1d8 radiosi.']],
        14: [['Tocco purificatore', 'Azione: finisci un incantesimo su di te o su chi tocchi; usi pari al Carisma.']],
        18: [['Aure migliorate', 'Le aure arrivano a 9 m.']],
      },
      2024: {
        2: [['Stile di combattimento', 'Scegli uno stile di combattimento (o il Campione benedetto).'], ['Colpo del paladino', 'Punizione divina sempre preparata, una volta gratis per riposo lungo.']],
        3: [['Incanalare divinità', 'Due usi (tre all\'11°), uno recuperato col riposo breve: Senso divino.']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.'], ['Destriero fedele', 'Trova destriero sempre preparato, una volta gratis per riposo lungo.']],
        6: [['Aura di protezione', 'Tu e gli alleati entro 3 m aggiungete il tuo Carisma ai TS.']],
        9: [['Abiurare i nemici', 'Incanalare divinità: spaventi i nemici entro 18 m (TS Saggezza).']],
        10: [['Aura di coraggio', 'Tu e gli alleati nell\'aura siete immuni a spaventato.']],
        11: [['Colpi radiosi', 'Ogni colpo con armi in mischia o senz\'armi fa +1d8 radiosi.']],
        14: [['Tocco ristoratore', 'Con Imposizione delle mani puoi anche togliere condizioni (5 PF di riserva l\'una).']],
        18: [['Espansione dell\'aura', 'Le aure arrivano a 9 m.']],
      },
    },
    srd: {
      2014: { nome: 'Giuramento di Devozione', chiave: 'devozione', f: { 3: [['Incantesimi del giuramento', 'Protezione dal bene e dal male, Santuario sempre preparati (altri ai livelli 5, 9, 13, 17).'], ['Incanalare divinità', 'Arma sacra (+Carisma agli attacchi per 1 minuto) o Scacciare i profani.']], 7: [['Aura di devozione', 'Tu e gli alleati entro 3 m non potete essere affascinati.']], 15: [['Purezza di spirito', 'Sempre sotto Protezione dal bene e dal male.']], 20: [['Alone sacro', 'Azione: luce solare per 1 minuto, 10 danni radiosi ai nemici vicini, vantaggio contro immondi e non morti.']] } },
      2024: { nome: 'Giuramento di Devozione', chiave: 'devozione', f: { 3: [['Incantesimi del giuramento', 'Protezione dal bene e dal male, Scudo della fede sempre preparati (altri ai livelli 5, 9, 13, 17).'], ['Arma sacra', 'Incanalare divinità: +Carisma agli attacchi con un\'arma per 10 minuti, che fa luce.']], 7: [['Aura di devozione', 'Tu e gli alleati nell\'aura siete immuni ad affascinato.']], 15: [['Punizione protettiva', 'Quando usi Punizione divina, Protezione dal bene e dal male su di te o un alleato.']], 20: [['Alone sacro', 'Azione bonus: per 10 minuti luce intensa, danni radiosi ai nemici e vantaggio ai TS contro immondi e non morti.']] } },
    },
  },

  Ranger: {
    dv: 10, mag: 'mezza', sotto: { 2014: 3, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    conosciuti: { 2014: [0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11], 2024: [2, 3, 4, 5, 6, 6, 7, 7, 9, 9, 10, 10, 11, 11, 12, 12, 14, 14, 15, 15] },
    f: {
      2014: {
        2: [['Stile di combattimento', 'Scegli uno stile di combattimento.'], ['Incantesimi', 'Conosci incantesimi da ranger e li lanci con la Saggezza.']],
        3: [['Archetipo ranger', 'Scegli il tuo archetipo.'], ['Consapevolezza primordiale', 'Spendi uno slot per sapere se certi tipi di creature sono entro 1,5 km (9 km nel terreno prescelto).']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.']],
        6: [['Nemico prescelto ed esploratore migliorati', 'Un nemico prescelto e un terreno prescelto in più (anche al 10° e al 14°).']],
        8: [['Andatura sulla terra', 'Il terreno difficile non magico non ti rallenta; vantaggio contro le piante magiche.']],
        10: [['Nascondersi in piena vista', 'Un minuto per mimetizzarti: +10 a Furtività finché resti fermo.']],
        14: [['Svanire', 'Nascondersi come azione bonus; non puoi essere seguito con mezzi non magici.']],
        18: [['Sensi ferini', 'Niente svantaggio contro creature che non vedi; sai dove sono quelle invisibili entro 9 m.']],
        20: [['Sterminatore di nemici', 'Una volta per turno +Saggezza al tiro di attacco o ai danni contro un nemico prescelto.']],
      },
      2024: {
        2: [['Esploratore abile', 'Maestria in un\'abilità e due lingue in più.'], ['Stile di combattimento', 'Scegli uno stile di combattimento (o il Guerriero druidico).']],
        5: [['Attacco extra', 'Attacchi due volte quando usi l\'azione di Attacco.']],
        6: [['Vagabondo', '+3 m di velocità e velocità di scalata e nuoto pari alla velocità.']],
        9: [['Maestria', 'Altre due abilità con maestria.']],
        10: [['Instancabile', 'Azione di Magia: PF temporanei pari a 1d8 + Saggezza; il riposo breve toglie un livello di esaurimento.']],
        13: [['Cacciatore implacabile', 'I danni non interrompono la concentrazione su Marchio del cacciatore.']],
        14: [['Velo della natura', 'Azione bonus: invisibile fino alla fine del prossimo turno; usi pari alla Saggezza.']],
        17: [['Cacciatore preciso', 'Vantaggio agli attacchi contro il bersaglio del Marchio del cacciatore.']],
        18: [['Sensi ferini', 'Vista cieca entro 9 m.']],
        20: [['Sterminatore di nemici', 'Il Marchio del cacciatore fa 1d10 invece di 1d6.']],
      },
    },
    srd: {
      2014: { nome: 'Cacciatore', chiave: 'cacciatore', f: { 3: [['Preda del cacciatore', 'Scegli: Sterminatore di colossi, Uccisore di giganti o Distruttore di orde.']], 7: [['Tattiche difensive', 'Scegli: Fuga dall\'orda, Difesa contro multiattacco o Volontà d\'acciaio.']], 11: [['Attacco multiplo', 'Scegli: Raffica o Attacco turbinante.']], 15: [['Difesa superiore del cacciatore', 'Scegli: Elusione, Resistere alla marea o Schivata prodigiosa.']] } },
      2024: { nome: 'Cacciatore', chiave: 'cacciatore', f: { 3: [['Conoscenza del cacciatore', 'Sai immunità, resistenze e vulnerabilità del bersaglio del tuo marchio.'], ['Preda del cacciatore', 'Scegli: Sterminatore di colossi o Distruttore di orde.']], 7: [['Tattiche difensive', 'Scegli: Fuga dall\'orda o Difesa contro multiattacco.']], 11: [['Preda superiore', 'Il Marchio del cacciatore colpisce anche una seconda creatura vicina.']], 15: [['Difesa superiore del cacciatore', 'Reazione: resistenza ai danni di un attacco.']] } },
    },
  },

  Stregone: {
    dv: 6, mag: 'piena', sotto: { 2014: 1, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    trucchetti: { 2014: [4, 4, 10], 2024: [4, 4, 10] },
    conosciuti: { 2014: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15, 15], 2024: [2, 4, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22] },
    f: {
      2014: {
        2: [['Fonte di magia', 'Punti stregoneria pari al livello: li converti in slot e gli slot in punti.']],
        3: [['Metamagia', 'Scegli due opzioni di metamagia (una in più al 10° e al 17°).']],
        20: [['Ripristino stregonesco', 'Col riposo breve recuperi 4 punti stregoneria.']],
      },
      2024: {
        2: [['Fonte di magia', 'Punti stregoneria pari al livello: li converti in slot e gli slot in punti.'], ['Metamagia', 'Scegli due opzioni di metamagia (due in più al 10° e al 17°).']],
        5: [['Ripristino stregonesco', 'Col riposo breve recuperi punti stregoneria pari a metà livello; una volta per riposo lungo.']],
        7: [['Incarnazione stregonesca', 'Con l\'Innata stregoneria attiva puoi usare due metamagie per incantesimo.']],
        20: [['Apoteosi arcana', 'Con l\'Innata stregoneria attiva una metamagia per turno è gratis.']],
      },
    },
    srd: {
      2014: { nome: 'Discendenza draconica', chiave: 'draconic', f: { 6: [['Affinità elementale', '+Carisma ai danni degli incantesimi del tipo del tuo antenato; 1 punto per un\'ora di resistenza.']], 14: [['Ali di drago', 'Azione bonus: ali con velocità di volo pari alla velocità.']], 18: [['Presenza draconica', '5 punti: aura di soggezione o paura di 18 m per 1 minuto.']] } },
      2024: { nome: 'Stregoneria draconica', chiave: 'draconic', f: { 3: [['Resilienza draconica', '+1 PF per livello; senza armatura CA 10 + Destrezza + Carisma.'], ['Incantesimi draconici', 'Comando, Spruzzo velenoso… sempre preparati (altri ai livelli 5, 7, 9).']], 6: [['Affinità elementale', 'Resistenza a un tipo di danno e +Carisma ai danni di quel tipo.']], 14: [['Ali di drago', 'Azione bonus: ali con velocità di volo di 18 m per 1 ora.']], 18: [['Compagno draconico', 'Evocare drago sempre preparato, una volta gratis per riposo lungo.']] } },
    },
  },

  Warlock: {
    dv: 8, mag: 'patto', sotto: { 2014: 1, 2024: 3 },
    asi: { 2014: [4, 8, 12, 16, 19], 2024: [4, 8, 12, 16] },
    trucchetti: { 2014: [2, 4, 10], 2024: [2, 4, 10] },
    conosciuti: { 2014: [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15], 2024: [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15] },
    f: {
      2014: {
        2: [['Suppliche occulte', 'Due suppliche (3 al 5°, 4 al 7°, 5 al 9°, 6 al 12°, 7 al 15°, 8 al 18°).']],
        3: [['Dono del patto', 'Scegli: Patto della catena, della lama o del tomo.']],
        5: [['Suppliche occulte', 'Una supplica in più (3 in tutto).']],
        7: [['Suppliche occulte', 'Una supplica in più (4 in tutto).']],
        9: [['Suppliche occulte', 'Una supplica in più (5 in tutto).']],
        11: [['Arcanum mistico (6°)', 'Un incantesimo di 6° livello, una volta per riposo lungo senza slot.']],
        12: [['Suppliche occulte', 'Una supplica in più (6 in tutto).']],
        13: [['Arcanum mistico (7°)', 'Un incantesimo di 7° livello, una volta per riposo lungo.']],
        15: [['Arcanum mistico (8°)', 'Un incantesimo di 8° livello, una volta per riposo lungo.'], ['Suppliche occulte', 'Una supplica in più (7 in tutto).']],
        17: [['Arcanum mistico (9°)', 'Un incantesimo di 9° livello, una volta per riposo lungo.']],
        18: [['Suppliche occulte', 'Una supplica in più (8 in tutto).']],
        20: [['Maestro dell\'occulto', 'Un minuto di preghiera al patrono: recuperi tutti gli slot del patto; una volta per riposo lungo.']],
      },
      2024: {
        2: [['Astuzia magica', 'Un minuto: recuperi metà degli slot del patto spesi; una volta per riposo lungo.'], ['Suppliche occulte', 'Due suppliche in più (3 in tutto; 5 al 5°, 6 al 7°, 7 al 9°, 8 al 12°, 9 al 15°, 10 al 18°).']],
        5: [['Suppliche occulte', 'Due suppliche in più (5 in tutto).']],
        7: [['Suppliche occulte', 'Una supplica in più (6 in tutto).']],
        9: [['Contattare il patrono', 'Contattare un altro piano sempre preparato, una volta gratis per riposo lungo.'], ['Suppliche occulte', 'Una supplica in più (7 in tutto).']],
        11: [['Arcanum mistico (6°)', 'Un incantesimo di 6° livello, una volta per riposo lungo senza slot.']],
        12: [['Suppliche occulte', 'Una supplica in più (8 in tutto).']],
        13: [['Arcanum mistico (7°)', 'Un incantesimo di 7° livello, una volta per riposo lungo.']],
        15: [['Arcanum mistico (8°)', 'Un incantesimo di 8° livello, una volta per riposo lungo.'], ['Suppliche occulte', 'Una supplica in più (9 in tutto).']],
        17: [['Arcanum mistico (9°)', 'Un incantesimo di 9° livello, una volta per riposo lungo.']],
        18: [['Suppliche occulte', 'Una supplica in più (10 in tutto).']],
        20: [['Maestro dell\'occulto', 'Astuzia magica ti fa recuperare tutti gli slot del patto.']],
      },
    },
    srd: {
      2014: { nome: 'Il Signore Immondo', chiave: 'immond', f: { 6: [['Fortuna dell\'oscuro', 'Aggiungi 1d10 a una prova o un TS; una volta per riposo.']], 10: [['Resilienza immonda', 'Dopo un riposo scegli un tipo di danno: hai resistenza.']], 14: [['Scagliare all\'inferno', 'Quando colpisci, mandi il bersaglio tra i piani inferiori: 10d10 danni psichici; una volta per riposo lungo.']] } },
      2024: { nome: 'Patrono Immondo', chiave: 'immond', f: { 3: [['Benedizione dell\'oscuro', 'Quando un nemico scende a 0 PF, PF temporanei pari a Carisma + livello.'], ['Incantesimi dell\'Immondo', 'Comando, Mani brucianti… sempre preparati (altri ai livelli 5, 7, 9).']], 6: [['Fortuna dell\'oscuro', 'Aggiungi 1d10 a una prova o un TS; usi pari al Carisma.']], 10: [['Resilienza immonda', 'Dopo un riposo scegli un tipo di danno: hai resistenza.']], 14: [['Scagliare all\'inferno', 'Quando colpisci, TS su Carisma o il bersaglio sparisce e subisce 8d10 danni psichici; una volta per riposo lungo.']] } },
    },
  },
};

// Dadi che crescono coi livelli e non sono privilegi a sé
const LIVELLI_DADI = {
  Ladro: { nome: 'Attacco furtivo', val: lv => Math.ceil(lv / 2) + 'd6' },
  Monaco: { nome: 'Arti marziali', val: (lv, ed) => ed === '2024' ? (lv >= 17 ? '1d12' : lv >= 11 ? '1d10' : lv >= 5 ? '1d8' : '1d6') : (lv >= 17 ? '1d10' : lv >= 11 ? '1d8' : lv >= 5 ? '1d6' : '1d4') },
};

// Slot degli incantatori pieni per livello di incantatore (1-20)
const SLOT_PIENI = [
  [], [2], [3], [4, 2], [4, 3], [4, 3, 2], [4, 3, 3], [4, 3, 3, 1], [4, 3, 3, 2], [4, 3, 3, 3, 1], [4, 3, 3, 3, 2],
  [4, 3, 3, 3, 2, 1], [4, 3, 3, 3, 2, 1], [4, 3, 3, 3, 2, 1, 1], [4, 3, 3, 3, 2, 1, 1], [4, 3, 3, 3, 2, 1, 1, 1], [4, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1, 1], [4, 3, 3, 3, 3, 1, 1, 1, 1], [4, 3, 3, 3, 3, 2, 1, 1, 1], [4, 3, 3, 3, 3, 2, 2, 1, 1],
];

// Incantesimi sempre preparati delle sottoclassi SRD: livello di classe → [nome, livello dell'incantesimo]
const LIVELLI_INC = {
  Chierico: {
    2014: { 1: [['Benedizione', 1], ['Cura ferite', 1]], 3: [['Ristorare inferiore', 2], ['Arma Spirituale', 2]], 5: [['Faro di speranza', 3], ['Revivifica', 3]], 7: [['Interdizione alla morte', 4], ['Guardiano della Fede', 4]], 9: [['Cura ferite di massa', 5], ['Rianimare Morti', 5]] },
    2024: { 3: [['Aiuto', 2], ['Benedizione', 1], ['Cura ferite', 1], ['Ristorare inferiore', 2]], 5: [['Parola Guaritrice di Massa', 3], ['Revivifica', 3]], 7: [['Aura di vita', 4], ['Interdizione alla morte', 4]], 9: [['Cura ferite di massa', 5], ['Rianimare morti', 5]] },
  },
  Paladino: {
    2014: { 3: [['Protezione dal Bene e dal Male', 1], ['Santuario', 1]], 5: [['Ristorare inferiore', 2], ['Zona di Verità', 2]], 9: [['Faro di speranza', 3], ['Dissolvi Magie', 3]], 13: [['Libertà di movimento', 4], ['Guardiano della Fede', 4]], 17: [['Comunione', 5], ['Colpo infuocato', 5]] },
    2024: { 3: [['Protezione dal Bene e dal Male', 1], ['Scudo della fede', 1]], 5: [['Aiuto', 2], ['Zona di Verità', 2]], 9: [['Faro di speranza', 3], ['Dissolvi Magia', 3]], 13: [['Libertà di movimento', 4], ['Guardiano della Fede', 4]], 17: [['Comunione', 5], ['Colpo infuocato', 5]] },
  },
  Warlock: {
    2024: { 3: [['Mani Brucianti', 1], ['Comando', 1], ['Raggio rovente', 2], ['Suggestione', 2]], 5: [['Palla di Fuoco', 3], ['Nube maleodorante', 3]], 7: [['Scudo di Fuoco', 4], ['Muro di Fuoco', 4]], 9: [['Geas', 5], ['Piaga degli insetti', 5]] },
  },
  Stregone: {
    2024: { 3: [['Alterare se stesso', 2], ['Globo cromatico', 1], ['Comando', 1], ['Soffio del drago', 2]], 5: [['Paura', 3], ['Volare', 3]], 7: [['Occhio Arcano', 4], ['Charme sui mostri', 4]], 9: [['Leggenda', 5], ['Richiama drago', 5]] },
  },
};
// Gli incantesimi della sottoclasse SRD che arrivano a un certo livello di classe (vuoto se la sottoclasse è un'altra)
function incantesimiSottoclasse(classe, sub, ed, lv) {
  const d = LIVELLI[classe], srd = d && d.srd && d.srd[ed];
  if (!srd || !sub || !String(sub).toLowerCase().includes(srd.chiave)) return [];
  return ((LIVELLI_INC[classe] || {})[ed] || {})[lv] || [];
}

// Scelte che si accumulano salendo di livello (suppliche del warlock, metamagia dello stregone).
// nuove: livello di classe → quante se ne aggiungono · opz: [nome, descrizione, livello minimo]
const LIVELLI_SCELTE = {
  Warlock: {
    titolo: 'Suppliche occulte', prefisso: 'Supplica: ',
    nuove: { 2014: { 2: 2, 5: 1, 7: 1, 9: 1, 12: 1, 15: 1, 18: 1 }, 2024: { 2: 2, 5: 2, 7: 1, 9: 1, 12: 1, 15: 1, 18: 1 } },
    opz: {
      2014: [
        ['Deflagrazione agonizzante', 'Aggiungi il Carisma ai danni di Deflagrazione occulta (serve il trucchetto).', 1],
        ['Armatura delle ombre', 'Armatura magica su te stesso a volontà, senza slot.', 1],
        ['Parola delle bestie', 'Parlare con gli animali a volontà, senza slot.', 1],
        ['Influenza ammaliante', 'Competenza in Inganno e Persuasione.', 1],
        ['Libro dei segreti antichi', 'Rituali nel libro delle ombre (serve il Patto del tomo).', 3],
        ['Vista del diavolo', 'Vedi normalmente nell\'oscurità, anche magica, fino a 36 m.', 1],
        ['Vista occulta', 'Individuare la magia a volontà, senza slot.', 1],
        ['Lancia occulta', 'Deflagrazione occulta arriva a 90 m.', 1],
        ['Occhi del custode delle rune', 'Leggi qualsiasi scrittura.', 1],
        ['Vigore immondo', 'Vita falsata su te stesso a volontà, come incantesimo di 1° livello.', 1],
        ['Sguardo delle due menti', 'Toccando un umanoide consenziente vedi e senti con i suoi sensi.', 1],
        ['Maschera dai molti volti', 'Camuffare se stesso a volontà, senza slot.', 1],
        ['Visioni nebbiose', 'Immagine silenziosa a volontà, senza slot.', 1],
        ['Deflagrazione respingente', 'Deflagrazione occulta spinge il bersaglio di 3 m.', 1],
        ['Ladro dei cinque fati', 'Anatema una volta per riposo lungo con uno slot da warlock.', 1],
        ['Voce del signore delle catene', 'Comunichi telepaticamente col famiglio e vedi coi suoi sensi (serve il Patto della catena).', 3],
        ['Mente impantanata', 'Lentezza una volta per riposo lungo con uno slot da warlock.', 5],
        ['Uno con le ombre', 'In luce fioca o oscurità diventi invisibile finché resti fermo.', 5],
        ['Segno di cattivo presagio', 'Scagliare maledizione una volta per riposo lungo con uno slot.', 5],
        ['Lama assetata', 'Attacchi due volte con l\'arma del patto (serve il Patto della lama).', 5],
        ['Sussurri ammalianti', 'Compulsione una volta per riposo lungo con uno slot.', 7],
        ['Parola terrificante', 'Confusione una volta per riposo lungo con uno slot.', 7],
        ['Scultore della carne', 'Metamorfosi una volta per riposo lungo con uno slot.', 7],
        ['Passo ascendente', 'Levitazione su te stesso a volontà.', 9],
        ['Servitori del caos', 'Evocare un elementale una volta per riposo lungo con uno slot.', 9],
        ['Balzo ultraterreno', 'Saltare su te stesso a volontà.', 9],
        ['Sussurri della tomba', 'Parlare con i morti a volontà.', 9],
        ['Bevitore di vita', 'L\'arma del patto fa danni necrotici in più pari al Carisma (serve il Patto della lama).', 12],
        ['Catene di Carceri', 'Blocca mostri a volontà su celestiali, immondi ed elementali (serve il Patto della catena).', 15],
        ['Maestro delle miriadi di forme', 'Alterare se stesso a volontà.', 15],
        ['Visioni di reami lontani', 'Occhio arcano a volontà.', 15],
        ['Vista stregata', 'Vedi la vera forma di mutaforma e creature illusorie entro 9 m.', 15],
      ],
      2024: [
        ['Deflagrazione agonizzante', 'Scegli un trucchetto da warlock che fa danni: aggiungi il Carisma ai danni. Si può prendere più volte.', 2],
        ['Armatura delle ombre', 'Armatura magica su te stesso a volontà, senza slot.', 1],
        ['Passo ascendente', 'Levitazione su te stesso a volontà.', 5],
        ['Vista del diavolo', 'Vedi normalmente nell\'oscurità, anche magica, fino a 36 m.', 2],
        ['Lama divoratrice', 'Con Lama assetata attacchi una volta in più (serve Lama assetata).', 12],
        ['Mente occulta', 'Vantaggio ai TS di Costituzione per mantenere la concentrazione.', 1],
        ['Punizione occulta', 'Quando colpisci con l\'arma del patto spendi uno slot: +1d8 danni di forza per livello dello slot +1d8, e il bersaglio può cadere prono (serve il Patto della lama).', 5],
        ['Lancia occulta', 'Un trucchetto da warlock che fa danni arriva più lontano (30 m × livello). Si può prendere più volte.', 2],
        ['Vigore immondo', 'Vita falsata su te stesso a volontà, col massimo dei PF.', 2],
        ['Sguardo delle due menti', 'Azione bonus: vedi e senti coi sensi di una creatura consenziente.', 5],
        ['Dono delle profondità', 'Respiri sott\'acqua e nuoti; Respirare sott\'acqua una volta per riposo lungo.', 5],
        ['Dono dei protettori', 'Chi scrive il nome nel libro del patto, la prima volta che scende a 0 PF resta a 1 (serve il Patto del tomo).', 9],
        ['Investitura del signore delle catene', 'Il famiglio migliora: volo o nuoto, attacco come azione bonus, resistenza (serve il Patto della catena).', 5],
        ['Lezioni dei Primi', 'Un talento delle origini a scelta. Si può prendere più volte.', 2],
        ['Bevitore di vita', 'Quando colpisci con l\'arma del patto: +1d6 necrotici, psichici o radiosi e puoi spendere un dado vita per curarti (serve il Patto della lama).', 9],
        ['Maschera dai molti volti', 'Camuffare se stesso a volontà, senza slot.', 2],
        ['Maestro delle miriadi di forme', 'Alterare se stesso a volontà.', 5],
        ['Visioni nebbiose', 'Immagine silenziosa a volontà, senza slot.', 2],
        ['Uno con le ombre', 'In luce fioca o oscurità: Invisibilità su te stesso con uno slot da warlock.', 5],
        ['Balzo ultraterreno', 'Saltare su te stesso a volontà.', 2],
        ['Patto della lama', 'Evochi un\'arma del patto con cui sei competente e usi il Carisma per colpire.', 1],
        ['Patto della catena', 'Conosci Trova famiglio e il famiglio può avere una forma speciale.', 1],
        ['Patto del tomo', 'Un libro delle ombre con tre trucchetti e due rituali di 1° livello da qualsiasi classe.', 1],
        ['Deflagrazione respingente', 'Un trucchetto da warlock che fa danni spinge il bersaglio di 3 m. Si può prendere più volte.', 2],
        ['Lama assetata', 'Attacchi due volte con l\'arma del patto (serve il Patto della lama).', 5],
        ['Visioni di reami lontani', 'Occhio arcano a volontà.', 9],
        ['Sussurri della tomba', 'Parlare con i morti a volontà.', 7],
        ['Vista stregata', 'Vista del vero entro 9 m.', 15],
      ],
    },
  },
  Stregone: {
    titolo: 'Metamagia', prefisso: 'Metamagia: ',
    nuove: { 2014: { 3: 2, 10: 1, 17: 1 }, 2024: { 2: 2, 10: 2, 17: 2 } },
    opz: {
      2014: [
        ['Incantesimo accurato', '1 punto: scegli fino al Carisma creature che superano da sole il TS del tuo incantesimo.', 1],
        ['Incantesimo distante', '1 punto: gittata doppia, o 9 m per quelli a contatto.', 1],
        ['Incantesimo potenziato', '1 punto: ritira fino al Carisma dadi di danno.', 1],
        ['Incantesimo esteso', '1 punto: durata doppia, fino a 24 ore.', 1],
        ['Incantesimo intensificato', '3 punti: un bersaglio ha svantaggio al primo TS.', 1],
        ['Incantesimo rapido', '2 punti: un incantesimo da 1 azione si lancia come azione bonus.', 1],
        ['Incantesimo sottile', '1 punto: niente componenti verbali e somatiche.', 1],
        ['Incantesimo gemello', 'Punti pari al livello (1 per i trucchetti): un secondo bersaglio per un incantesimo a bersaglio singolo.', 1],
      ],
      2024: [
        ['Incantesimo accurato', '1 punto: scegli fino al Carisma creature che superano da sole il TS e non subiscono danni se ne subirebbero metà.', 1],
        ['Incantesimo distante', '1 punto: gittata doppia, o 9 m per quelli a contatto.', 1],
        ['Incantesimo potenziato', '1 punto: ritira fino al Carisma dadi di danno.', 1],
        ['Incantesimo esteso', '1 punto: durata doppia e vantaggio ai TS di concentrazione.', 1],
        ['Incantesimo intensificato', '2 punti: un bersaglio ha svantaggio ai TS contro l\'incantesimo.', 1],
        ['Incantesimo rapido', '2 punti: un incantesimo da 1 azione si lancia come azione bonus.', 1],
        ['Incantesimo cercante', '1 punto: se manchi con un tiro di attacco dell\'incantesimo, lo ritiri.', 1],
        ['Incantesimo sottile', '1 punto: niente componenti verbali, somatiche e materiali senza costo.', 1],
        ['Incantesimo trasmutato', '1 punto: cambi il tipo di danno tra acido, freddo, fulmine, fuoco, tuono e veleno.', 1],
        ['Incantesimo gemello', '1 punto: un incantesimo che può prendere più bersagli se lanciato più in alto ne prende uno in più.', 1],
      ],
    },
  },
};
