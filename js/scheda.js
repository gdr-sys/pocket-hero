/* Pocket Hero — © 2026 Noemi Marcolini. */
// ══ DATA ══
const PAGES=[
  {id:'main',ic:'📜',tx:'Scheda'},{id:'skills',ic:'🎯',tx:'Abilità'},
  {id:'combat',ic:'⚔',tx:'Combattimento'},
  {id:'companions',ic:'🐾',tx:'Companion'},{id:'wildshape',ic:'🐺',tx:'Forma Selv.'},
  {id:'spells',ic:'✨',tx:'Incantesimi'},
  {id:'features',ic:'⭐',tx:'Privilegi'},
  {id:'combo',ic:'⚡',tx:'Combo'},{id:'inventory',ic:'🎒',tx:'Inventario'},{id:'personality',ic:'🎭',tx:'Personalità'},
  {id:'diario',ic:'📓',tx:'Diario'},{id:'world',ic:'🗺',tx:'Mondo'},{id:'homebrew',ic:'⚗',tx:'Homebrew'},
  {id:'settings',ic:'⚙',tx:'Impostazioni'},
];

// ── SPELL DATABASES (SRD 2014 & 2024) ──
const SD={
"fire bolt":{it:"Dardo di Fuoco",lv:0,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"Tiro colpire distanza. 1d10 fuoco. Scala per livello."},
"dardo di fuoco":{it:"Dardo di Fuoco",lv:0,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"1d10 fuoco per colpo."},
"eldritch blast":{it:"Deflagrazione Occulta",lv:0,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"1d10 forza per fascio. Lv5(2), Lv11(3), Lv17(4)."},
"deflagrazione occulta":{it:"Deflagrazione Occulta",lv:0,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"1d10 forza per fascio."},
"mage hand":{it:"Mano del Mago",lv:0,sc:"Trasmutazione",ca:"A",ra:"9m",du:"1 min",co:"V,S",de:"Mano spettrale, max 5kg entro 9m."},
"mano del mago":{it:"Mano del Mago",lv:0,sc:"Trasmutazione",ca:"A",ra:"9m",du:"1 min",co:"V,S",de:"Mano spettrale, max 5kg."},
"prestidigitation":{it:"Prestidigitazione",lv:0,sc:"Trasmutazione",ca:"A",ra:"3m",du:"1 ora",co:"V,S",de:"Effetti magici minori."},
"prestidigitazione":{it:"Prestidigitazione",lv:0,sc:"Trasmutazione",ca:"A",ra:"3m",du:"1 ora",co:"V,S",de:"Effetti magici minori."},
"light":{it:"Luce",lv:0,sc:"Evocazione",ca:"A",ra:"Tocco",du:"1 ora",co:"V,M",de:"Luce brillante 6m + fioca 6m."},
"luce":{it:"Luce",lv:0,sc:"Evocazione",ca:"A",ra:"Tocco",du:"1 ora",co:"V,M",de:"Luce brillante 6m."},
"sacred flame":{it:"Fiamma Sacra",lv:0,sc:"Evocazione",ca:"A",ra:"18m",du:"Istantanea",co:"V,S",de:"TS DES o 1d8 radianti. Nessuna copertura."},
"fiamma sacra":{it:"Fiamma Sacra",lv:0,sc:"Evocazione",ca:"A",ra:"18m",du:"Istantanea",co:"V,S",de:"TS DES o 1d8 radianti."},
"toll the dead":{it:"Suono Funebre",lv:0,sc:"Necromanzia",ca:"A",ra:"18m",du:"Istantanea",co:"V,S",de:"TS SAG o 1d8 necrotici. Se ferito: 1d12."},
"suono funebre":{it:"Suono Funebre",lv:0,sc:"Necromanzia",ca:"A",ra:"18m",du:"Istantanea",co:"V,S",de:"TS SAG o 1d8 necrotici (1d12 se ferito)."},
"minor illusion":{it:"Illusione Minore",lv:0,sc:"Illusione",ca:"A",ra:"9m",du:"1 min",co:"S,M",de:"Suono o immagine illusoria. DC15."},
"illusione minore":{it:"Illusione Minore",lv:0,sc:"Illusione",ca:"A",ra:"9m",du:"1 min",co:"S,M",de:"Suono o immagine illusoria. DC15."},
"vicious mockery":{it:"Scherno Feroce",lv:0,sc:"Incantamento",ca:"A",ra:"18m",du:"Istantanea",co:"V",de:"TS SAG o 1d4 psichici + svantaggio prossimo attacco."},
"scherno feroce":{it:"Scherno Feroce",lv:0,sc:"Incantamento",ca:"A",ra:"18m",du:"Istantanea",co:"V",de:"TS SAG o 1d4 psichici + svantaggio."},
"magic missile":{it:"Dardi Magici",lv:1,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"3 dardi auto 1d4+1 forza. +1/slot."},
"dardi magici":{it:"Dardi Magici",lv:1,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"3 dardi automatici 1d4+1 forza."},
"shield":{it:"Scudo",lv:1,sc:"Abiurazione",ca:"R",ra:"Sé stesso",du:"1 round",co:"V,S",de:"+5 CA (reazione). Immune a Dardi Magici."},
"scudo":{it:"Scudo",lv:1,sc:"Abiurazione",ca:"R",ra:"Sé stesso",du:"1 round",co:"V,S",de:"+5 CA (reazione)."},
"cure wounds":{it:"Cura delle Ferite",lv:1,sc:"Evocazione",ca:"A",ra:"Tocco",du:"Istantanea",co:"V,S",de:"1d8+mod PF al tocco. +1d8/slot."},
"cura delle ferite":{it:"Cura delle Ferite",lv:1,sc:"Evocazione",ca:"A",ra:"Tocco",du:"Istantanea",co:"V,S",de:"1d8+mod PF al tocco."},
"bless":{it:"Benedizione",lv:1,sc:"Incantamento",ca:"A",ra:"9m",du:"Conc. 1min",co:"V,S,M",de:"+1d4 attacchi e TS per 3 creature."},
"benedizione":{it:"Benedizione",lv:1,sc:"Incantamento",ca:"A",ra:"9m",du:"Conc. 1min",co:"V,S,M",de:"+1d4 attacchi e TS per 3 creature."},
"healing word":{it:"Parola Guaritrice",lv:1,sc:"Evocazione",ca:"AB",ra:"18m",du:"Istantanea",co:"V",de:"1d4+mod PF (azione bonus). +1d4/slot."},
"parola guaritrice":{it:"Parola Guaritrice",lv:1,sc:"Evocazione",ca:"AB",ra:"18m",du:"Istantanea",co:"V",de:"1d4+mod PF (azione bonus)."},
"thunderwave":{it:"Onda Tonante",lv:1,sc:"Evocazione",ca:"A",ra:"Cubo 4.5m",du:"Istantanea",co:"V,S",de:"TS COS o 2d8 tuono+spinto 3m. +1d8/slot."},
"onda tonante":{it:"Onda Tonante",lv:1,sc:"Evocazione",ca:"A",ra:"Cubo 4.5m",du:"Istantanea",co:"V,S",de:"TS COS o 2d8 tuono+spinta 3m."},
"sleep":{it:"Sonno",lv:1,sc:"Incantamento",ca:"A",ra:"27m",du:"1 min",co:"V,S,M",de:"5d8 PF di creature addormentate. Nessun TS."},
"sonno":{it:"Sonno",lv:1,sc:"Incantamento",ca:"A",ra:"27m",du:"1 min",co:"V,S,M",de:"5d8 PF addormentate."},
"misty step":{it:"Passo Velato",lv:2,sc:"Trasmutazione",ca:"AB",ra:"Sé stesso",du:"Istantanea",co:"V",de:"Teletrasporti 9m (azione bonus)."},
"passo velato":{it:"Passo Velato",lv:2,sc:"Trasmutazione",ca:"AB",ra:"Sé stesso",du:"Istantanea",co:"V",de:"Teletrasporti 9m (az. bonus)."},
"hold person":{it:"Blocca Persone",lv:2,sc:"Incantamento",ca:"A",ra:"18m",du:"Conc. 1min",co:"V,S,M",de:"TS SAG o umanoide paralizzato. Ripete ogni turno."},
"blocca persone":{it:"Blocca Persone",lv:2,sc:"Incantamento",ca:"A",ra:"18m",du:"Conc. 1min",co:"V,S,M",de:"TS SAG o paralisi."},
"scorching ray":{it:"Raggio Bruciante",lv:2,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"3 raggi, tiro/colpire, 2d6 fuoco. +1/slot."},
"raggio bruciante":{it:"Raggio Bruciante",lv:2,sc:"Evocazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"3 raggi 2d6 fuoco."},
"invisibility":{it:"Invisibilità",lv:2,sc:"Illusione",ca:"A",ra:"Tocco",du:"Conc. 1ora",co:"V,S,M",de:"Invisibile fino ad attacco o incantesimo."},
"invisibilità":{it:"Invisibilità",lv:2,sc:"Illusione",ca:"A",ra:"Tocco",du:"Conc. 1ora",co:"V,S,M",de:"Invisibile fino ad attacco."},
"fireball":{it:"Palla di Fuoco",lv:3,sc:"Evocazione",ca:"A",ra:"45m",du:"Istantanea",co:"V,S,M",de:"TS DES o 8d6 fuoco in sfera 6m. +1d6/slot."},
"palla di fuoco":{it:"Palla di Fuoco",lv:3,sc:"Evocazione",ca:"A",ra:"45m",du:"Istantanea",co:"V,S,M",de:"TS DES o 8d6 fuoco."},
"counterspell":{it:"Controincantesimo",lv:3,sc:"Abiurazione",ca:"R",ra:"18m",du:"Istantanea",co:"S",de:"Annulla ≤3° (reazione). DC 10+liv per maggiori."},
"controincantesimo":{it:"Controincantesimo",lv:3,sc:"Abiurazione",ca:"R",ra:"18m",du:"Istantanea",co:"S",de:"Annulla ≤3° (reazione)."},
"haste":{it:"Accelerazione",lv:3,sc:"Trasmutazione",ca:"A",ra:"9m",du:"Conc. 1min",co:"V,S,M",de:"Velocità x2, +2 CA, vantaggio DES, azione extra."},
"accelerazione":{it:"Accelerazione",lv:3,sc:"Trasmutazione",ca:"A",ra:"9m",du:"Conc. 1min",co:"V,S,M",de:"Velocità x2, +2 CA, vantaggio DES."},
"fly":{it:"Volare",lv:3,sc:"Trasmutazione",ca:"A",ra:"Tocco",du:"Conc. 10min",co:"V,S,M",de:"Volo 18m per 10 min."},
"volare":{it:"Volare",lv:3,sc:"Trasmutazione",ca:"A",ra:"Tocco",du:"Conc. 10min",co:"V,S,M",de:"Volo 18m."},
"dimension door":{it:"Porta Dimensionale",lv:4,sc:"Trasmutazione",ca:"A",ra:"150m",du:"Istantanea",co:"V",de:"Teletrasporti 150m con un alleato."},
"porta dimensionale":{it:"Porta Dimensionale",lv:4,sc:"Trasmutazione",ca:"A",ra:"150m",du:"Istantanea",co:"V",de:"Teletrasporti 150m."},
"banishment":{it:"Esilio",lv:4,sc:"Abiurazione",ca:"A",ra:"18m",du:"Conc. 1min",co:"V,S,M",de:"TS CAR o banita. Permanente se extraplanare dopo 1min."},
"esilio":{it:"Esilio",lv:4,sc:"Abiurazione",ca:"A",ra:"18m",du:"Conc. 1min",co:"V,S,M",de:"TS CAR o banita."},
"cone of cold":{it:"Cono di Freddo",lv:5,sc:"Evocazione",ca:"A",ra:"Cono 18m",du:"Istantanea",co:"V,S,M",de:"TS COS o 8d8 freddo. +1d8/slot."},
"cono di freddo":{it:"Cono di Freddo",lv:5,sc:"Evocazione",ca:"A",ra:"Cono 18m",du:"Istantanea",co:"V,S,M",de:"TS COS o 8d8 freddo."},
"chain lightning":{it:"Fulmine a Catena",lv:6,sc:"Evocazione",ca:"A",ra:"45m",du:"Istantanea",co:"V,S,M",de:"10d8 fulmine + salta su 3 bersagli (4d8)."},
"fulmine a catena":{it:"Fulmine a Catena",lv:6,sc:"Evocazione",ca:"A",ra:"45m",du:"Istantanea",co:"V,S,M",de:"10d8 + 3 bersagli (4d8)."},
"shatter":{it:"Frantumazione",lv:2,sc:"Evocazione",ca:"A",ra:"18m",du:"Istantanea",co:"V,S,M",de:"TS COS o 3d8 tuono in sfera 3m. +1d8/slot. Svantaggio per creature di pietra/metallo."},
"frantumazione":{it:"Frantumazione",lv:2,sc:"Evocazione",ca:"A",ra:"18m",du:"Istantanea",co:"V,S,M",de:"TS COS o 3d8 tuono in sfera 3m. +1d8/slot."},
"hex":{it:"Maledizione",lv:1,sc:"Incantamento",ca:"AB",ra:"27m",du:"Conc. 1ora",co:"V,S,M",de:"Maledici un bersaglio. +1d6 necrotici ai suoi attacchi. Svantaggio alle prove di una caratteristica scelta. Se muore, puoi trasferirlo."},
"maledizione":{it:"Maledizione",lv:1,sc:"Incantamento",ca:"AB",ra:"27m",du:"Conc. 1ora",co:"V,S,M",de:"AB. Maledici un bersaglio: +1d6 necrotici, svantaggio alle prove di una caratteristica. Se muore sposta la maledizione."},
"hunger of hadar":{it:"Fame di Hadar",lv:3,sc:"Invocazione",ca:"A",ra:"45m",du:"Conc. 1min",co:"V,S,M",de:"Crea un vuoto buio da 6m. Oscurità magica, TS DES o 2d6 freddo all'entrata, TS CON o 2d6 acido alla fine del turno."},
"fame di hadar":{it:"Fame di Hadar",lv:3,sc:"Invocazione",ca:"A",ra:"45m",du:"Conc. 1min",co:"V,S,M",de:"Sfera buia 6m: oscurità magica, 2d6 freddo (entrata), 2d6 acido (fine turno)."},
"armor of agathys":{it:"Armatura di Agathis",lv:1,sc:"Abiurazione",ca:"A",ra:"Sé stesso",du:"1 ora",co:"V,S,M",de:"Ottieni 5 PF temporanei. Chi ti colpisce subisce 5 danni da freddo. +5 PF e danni per slot superiore."},
"armatura di agathis":{it:"Armatura di Agathis",lv:1,sc:"Abiurazione",ca:"A",ra:"Sé stesso",du:"1 ora",co:"V,S,M",de:"5 PF temporanei, chi ti colpisce subisce 5 freddo. +5 per slot."},
"spiritual weapon":{it:"Arma Spirituale",lv:2,sc:"Evocazione",ca:"AB",ra:"18m",du:"1 min",co:"V,S",de:"AB. Crea un'arma spettrale. Come azione bonus: attacca (tiro incantatore), 1d8+mod danni forza. +1d8/slot pari."},
"arma spirituale":{it:"Arma Spirituale",lv:2,sc:"Evocazione",ca:"AB",ra:"18m",du:"1 min",co:"V,S",de:"AB. Arma spettrale: attacco come AB, 1d8+mod forza. +1d8/slot pari."},
"guiding bolt":{it:"Raggio Guida",lv:1,sc:"Evocazione",ca:"A",ra:"36m",du:"1 round",co:"V,S",de:"Tiro colpire distanza: 4d6 radianti. Il prossimo attacco contro il bersaglio ha vantaggio. +1d6/slot."},
"raggio guida":{it:"Raggio Guida",lv:1,sc:"Evocazione",ca:"A",ra:"36m",du:"1 round",co:"V,S",de:"4d6 radianti, prossimo attacco con vantaggio. +1d6/slot."},
"spirit guardians":{it:"Spiriti Guardiani",lv:3,sc:"Invocazione",ca:"A",ra:"Sé stesso (4.5m)",du:"Conc. 10min",co:"V,S,M",de:"Aura 4.5m: velocità dimezzata per nemici. TS SAG o 3d8 radianti/necrotici. +1d8/slot."},
"spiriti guardiani":{it:"Spiriti Guardiani",lv:3,sc:"Invocazione",ca:"A",ra:"Sé stesso (4.5m)",du:"Conc. 10min",co:"V,S,M",de:"Aura 4.5m: velocità dimezzata, TS SAG o 3d8 danni. +1d8/slot."},
"mage armor":{it:"Armatura del Mago",lv:1,sc:"Abiurazione",ca:"A",ra:"Tocco",du:"8 ore",co:"V,S,M",de:"Creatura non corazzata ottiene CA 13+DES."},
"armatura del mago":{it:"Armatura del Mago",lv:1,sc:"Abiurazione",ca:"A",ra:"Tocco",du:"8 ore",co:"V,S,M",de:"CA = 13+mod DES per creatura non corazzata."},
"detect magic":{it:"Individuazione del Magico",lv:1,sc:"Divinazione",ca:"A",ra:"Sé stesso",du:"Conc. 10min",co:"V,S",de:"Percepisci la presenza di magia entro 9m. Puoi vedere le aure magiche (rituali possibile)."},
"individuazione del magico":{it:"Individuazione del Magico",lv:1,sc:"Divinazione",ca:"A",ra:"Sé stesso",du:"Conc. 10min",co:"V,S",de:"Percepisci magia entro 9m. Vedi aure (rituale OK)."},
"dispel magic":{it:"Dissolvi Magie",lv:3,sc:"Abiurazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"Termina incantesimi attivi su un bersaglio. Auto vs ≤3°. DC 10+livello per superiori. +1 livello/slot."},
"dissolvi magie":{it:"Dissolvi Magie",lv:3,sc:"Abiurazione",ca:"A",ra:"36m",du:"Istantanea",co:"V,S",de:"Termina incantesimi su bersaglio. Auto vs ≤3°, DC 10+lv per superiori."},
"wall of fire":{it:"Muro di Fuoco",lv:4,sc:"Evocazione",ca:"A",ra:"36m",du:"Conc. 1min",co:"V,S,M",de:"Muro di fuoco 18m lungo. TS DES o 5d8 fuoco per chi lo attraversa o inizia turno adiacente. +1d8/slot."},
"muro di fuoco":{it:"Muro di Fuoco",lv:4,sc:"Evocazione",ca:"A",ra:"36m",du:"Conc. 1min",co:"V,S,M",de:"Muro 18m: TS DES o 5d8 fuoco. +1d8/slot."},
"polymorph":{it:"Polimorfismo",lv:4,sc:"Trasmutazione",ca:"A",ra:"18m",du:"Conc. 1ora",co:"V,S,M",de:"TS SAG o trasformato in bestia (CR ≤ livello). PF separati. Se arrivano a 0 torna alla forma originale."},
"polimorfismo":{it:"Polimorfismo",lv:4,sc:"Trasmutazione",ca:"A",ra:"18m",du:"Conc. 1ora",co:"V,S,M",de:"TS SAG o trasformato in bestia (CR ≤ lv). PF separati."},
"greater invisibility":{it:"Invisibilità Superiore",lv:4,sc:"Illusione",ca:"A",ra:"Tocco",du:"Conc. 1min",co:"V,S",de:"Bersaglio invisibile anche quando attacca o lancia incantesimi. Vantaggio agli attacchi, svantaggio contro di lui."},
"invisibilità superiore":{it:"Invisibilità Superiore",lv:4,sc:"Illusione",ca:"A",ra:"Tocco",du:"Conc. 1min",co:"V,S",de:"Invisibile anche attaccando. Vantaggio agli attacchi, svantaggio contro."},
"animate dead":{it:"Animare i Morti",lv:3,sc:"Necromanzia",ca:"A",ra:"3m",du:"Istantanea",co:"V,S,M",de:"Crea uno scheletro o uno zombi da un cadavere. Sotto il tuo controllo per 24h. +2 non morti/slot superiore."},
"animare i morti":{it:"Animare i Morti",lv:3,sc:"Necromanzia",ca:"A",ra:"3m",du:"Istantanea",co:"V,S,M",de:"Crea scheletro/zombi da cadavere, controllo 24h. +2/slot."},
"inflict wounds":{it:"Infliggi Ferite",lv:1,sc:"Necromanzia",ca:"A",ra:"Tocco",du:"Istantanea",co:"V,S",de:"Tiro colpire tocco: 3d10 necrotici. +1d10/slot."},
"infliggi ferite":{it:"Infliggi Ferite",lv:1,sc:"Necromanzia",ca:"A",ra:"Tocco",du:"Istantanea",co:"V,S",de:"3d10 necrotici al tocco. +1d10/slot."},
"toll the dead":{it:"Suono Funebre",lv:0,sc:"Necromanzia",ca:"A",ra:"18m",du:"Istantanea",co:"V,S",de:"TS SAG o 1d8 necrotici (1d12 se già ferito). Scala per livello."},
"suono funebre":{it:"Suono Funebre",lv:0,sc:"Necromanzia",ca:"A",ra:"18m",du:"Istantanea",co:"V,S",de:"TS SAG o 1d8 necrotici (1d12 se ferito)."},
"word of radiance":{it:"Parola Radiosa",lv:0,sc:"Evocazione",ca:"A",ra:"1.5m",du:"Istantanea",co:"V,M",de:"TS COS o 1d6 radianti per ogni creatura visibile entro 1.5m. Scala per livello."},
"parola radiosa":{it:"Parola Radiosa",lv:0,sc:"Evocazione",ca:"A",ra:"1.5m",du:"Istantanea",co:"V,M",de:"TS COS o 1d6 radianti entro 1.5m."},
"revivify":{it:"Rianimazione",lv:3,sc:"Necromanzia",ca:"A",ra:"Tocco",du:"Istantanea",co:"V,S,M",de:"Riporta in vita una creatura morta da meno di 1 minuto con 1 PF. M: diamante da 300 mo (consumato)."},
"rianimazione":{it:"Rianimazione",lv:3,sc:"Necromanzia",ca:"A",ra:"Tocco",du:"Istantanea",co:"V,S,M",de:"Riporta in vita da meno di 1 minuto con 1 PF. Richiede diamante 300 mo."},
};
// Estrae automaticamente dado danno, scaling e tipo TS da una descrizione,
// sia in italiano che in inglese — usato per incantesimi custom senza dati salvati
function autoDetectSpellDice(desc){
  if(!desc)return{da:null,daHigher:null,sv:null};
  let da=null,daHigher=null,sv=null;

  // ── DADO BASE (italiano + inglese) ──
  let m=desc.match(/(\d+d\d+)(?:\s*\+\s*(?:\d+|il modificatore[^,.]*?))?\s+(?:danni|punti ferita)/i);
  if(!m)m=desc.match(/(\d+d\d+)\s+(?:damage|hit points|hp)/i);
  if(!m)m=desc.match(/recupera[^.]*?pari a (\d+d\d+)/i);
  if(!m)m=desc.match(/(?:regains?|recovers?)[^.]*?(\d+d\d+)/i);
  if(!m)m=desc.match(/subisce (\d+d\d+)/i);
  if(!m)m=desc.match(/(?:takes?|suffers?)[^.]*?(\d+d\d+)/i);
  if(m)da=m[1].toLowerCase();

  // ── SCALING ──
  let higherText=null;
  let hm=desc.match(/A livelli superiori:(.+?)$/is);
  if(hm)higherText=hm[1];
  if(!higherText){
    hm=desc.match(/At Higher Levels\.?:?(.+?)$/is);
    if(hm)higherText=hm[1];
  }
  if(higherText){
    let sm2=higherText.match(/aument[ao]no?\s+(?:di\s+)?(\d+d\d+)/i);
    if(!sm2)sm2=higherText.match(/increases? by (\d+d\d+)/i);
    if(!sm2)sm2=higherText.match(/\+\s*(\d+d\d+)\s+per/i);
    if(sm2)daHigher=sm2[1].toLowerCase();
  }

  // ── TIRO SALVEZZA ──
  let sm3=desc.match(/tiro salvezza su (Forza|Destrezza|Costituzione|Intelligenza|Saggezza|Carisma)/i);
  if(sm3){
    const map={forza:'str',destrezza:'dex',costituzione:'con',intelligenza:'int',saggezza:'wis',carisma:'cha'};
    sv=map[sm3[1].toLowerCase()];
  }
  if(!sv){
    sm3=desc.match(/(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) saving throw/i);
    if(sm3){
      const map={strength:'str',dexterity:'dex',constitution:'con',intelligence:'int',wisdom:'wis',charisma:'cha'};
      sv=map[sm3[1].toLowerCase()];
    }
  }

  return{da,daHigher,sv};
}

function lkS(n,edition){
  if(!n)return null;
  const key=n.toLowerCase().trim();
  const ed=edition||C.spellEdition||'2014';
  const SRD=ed==='2024'?SRD24:SRD14;
  // Search SRD first (most complete)
  if(SRD[key])return SRD[key];
  // Search other edition as fallback
  const SRD_other=ed==='2024'?SRD14:SRD24;
  if(SRD_other[key])return SRD_other[key];
  // Search by Italian name in both DBs
  for(const v of Object.values(SRD)){if(v.it&&v.it.toLowerCase()===key)return v;}
  for(const v of Object.values(SRD_other)){if(v.it&&v.it.toLowerCase()===key)return v;}
  // Fallback to old hand-written SD
  if(SD[key])return SD[key];
  for(const v of Object.values(SD)){if(v.it&&v.it.toLowerCase()===key)return v;}
  return null;
}

const DEF={
  name:"",cls:"",sub:"",lv:1,race:"",bg:"",align:"",xp:0,
  classes:[],  // [{name, sub, lv, hdType, hdUsed}] per multiclasse
  str:10,dex:10,con:10,int:10,wis:10,cha:10,prof:2,
  maxHp:0,hp:0,thp:0,hdType:"1d8",
  bac:10,acm:[],spd:30,
  sp:{str:false,dex:false,con:false,int:false,wis:false,cha:false},
  spBonus:{str:0,dex:0,con:0,int:0,wis:0,cha:0},
  skBonus:{},
  passBonus:{perc:0,intu:0,indag:0},
  sk:{
    acrobazia:{s:"dex",p:false,e:false},"addestrare animali":{s:"wis",p:false,e:false},
    arcano:{s:"int",p:false,e:false},atletica:{s:"str",p:false,e:false},
    intrattenere:{s:"cha",p:false,e:false},furtività:{s:"dex",p:false,e:false},
    indagare:{s:"int",p:false,e:false},inganno:{s:"cha",p:false,e:false},
    intimidazione:{s:"cha",p:false,e:false},intuizione:{s:"wis",p:false,e:false},
    medicina:{s:"wis",p:false,e:false},natura:{s:"int",p:false,e:false},
    percezione:{s:"wis",p:false,e:false},persuasione:{s:"cha",p:false,e:false},
    "rapidità di mano":{s:"dex",p:false,e:false},religione:{s:"int",p:false,e:false},
    sopravvivenza:{s:"wis",p:false,e:false},storia:{s:"int",p:false,e:false},
  },
  exhaustion:0,exhaustionEdition:'2014',
  dkv:0,lang:"",wprof:"",aprof:"",tprof:"",
  wa:[],ma:[],sca:"int",
  ss:{1:{m:0,u:0},2:{m:0,u:0},3:{m:0,u:0},4:{m:0,u:0},5:{m:0,u:0},6:{m:0,u:0},7:{m:0,u:0},8:{m:0,u:0},9:{m:0,u:0}},
  pactMagic:{lv:1,m:0,u:0}, // Slot Patto Warlock — livello, massimo, usati (ricarica a Riposo Breve)
  showPactMagic:false,
  showSlotsInCombat:false,
  cn:[],sl:{1:[],2:[],3:[],4:[],5:[],6:[],7:[],8:[],9:[]},
  res:[],ins:0,maxIns:1,ds:0,df:0,te:[],
  concentration:null, // {name, duration} incantesimo in concentrazione
  resistances:[], immunities:[], vulnerabilities:[], condImmunities:[],
  // Di default un personaggio nuovo è "senza armatura" (CA = 10+DES, calcolata in automatico
  // e tenuta sincronizzata col DES a ogni render — vedi pgMain). L'opzione vuota del menu
  // Armatura resta disponibile e passa a CA "Personalizzata": da quel momento il campo Base
  // sotto la CA Totale è un numero libero che l'utente imposta a mano (serve per difese non
  // standard come la Difesa Senza Armatura di Barbaro/Monaco, basate su altre caratteristiche).
  equip:{armor:'Nessuna (senza armatura)',shield:false},
  showXpTracker:false, xpTarget:0,
  pt:"",id:"",bo:"",fl:"",app:"",bs:"",nt:"",img:"",
  coins:{pp:0,gp:0,ep:0,sp:0,cp:0,coinsBag:false},
  wea:[],arm:[],mi:[],con_:[],val:[],gen:[],
  ats:3,cs:[],ta:[],npcs:[],locs:[],
  csp:{},
  combos:[],
  profManual:false,
  notes:[],
  conditions:[],
  conditionEdition:'2014',
  baseEdition:'2014',  // edizione globale (talenti, companion, bestiario, condizioni)
  spellEdition:'2014', // edizione di ricerca incantesimi (locale alla pagina)
  classFeatures:[],
  raceFeatures:[],
  feats:[],
  selectedFeats:[],
  showCompanions:false,
  companions:[],
  showWildshape:false,
  raging:false,
  wildshapes:[],
  wsUses:{cur:2,max:2},
  spellCategories:[],  // categorie custom per incantesimi in Combat: [{key,label,color}]
};

let C={};
let PG='main';

function reset(){C=JSON.parse(JSON.stringify(DEF));}
function load(){try{const s=localStorage.getItem('dnd5');if(s){const d=JSON.parse(s);C={...JSON.parse(JSON.stringify(DEF)),...d};if(!C.sk||!C.sk.acrobazia){C.sk=JSON.parse(JSON.stringify(DEF.sk));}
  // Migrazione vecchi campi
  if(!C.spBonus)C.spBonus={str:0,dex:0,con:0,int:0,wis:0,cha:0};
  if(!C.skBonus)C.skBonus={};
  if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};
  if(C.hd&&!C.hdType){C.hdType=C.hd;}
  if(C.hdType===undefined)C.hdType='1d8';
  if(C.exhaustion===undefined)C.exhaustion=0;
  if(C.showSlotsInCombat===undefined)C.showSlotsInCombat=false;
  if(!C.classFeatures)C.classFeatures=[];
  if(!C.raceFeatures)C.raceFeatures=[];
  if(!C.feats)C.feats=[];
  if(!C.selectedFeats)C.selectedFeats=[];
  if(!C.classes)C.classes=[];
  if(C.showCompanions===undefined)C.showCompanions=false;
  if(!C.companions)C.companions=[];
  if(C.showWildshape===undefined)C.showWildshape=false;
  if(!C.wildshapes)C.wildshapes=[];
  if(!C.wsUses)C.wsUses={cur:2,max:2};
  if(!C.wsUses)C.wsUses={cur:2,max:2};
  if(!C.spellCategories)C.spellCategories=[];
  if(!C.baseEdition)C.baseEdition=C.spellEdition||'2014';
  if(!C.spellEdition)C.spellEdition=C.baseEdition||'2014';
  if(!C.pactMagic)C.pactMagic={lv:1,m:0,u:0};
  if(C.showPactMagic===undefined)C.showPactMagic=false;
  }else reset();}catch(e){reset();}
  if(C._lastPage&&PAGES.find(p=>p.id===C._lastPage))PG=C._lastPage;
}
let _saveT;
// ── Sistema Undo: salva snapshot prima di ogni modifica ──
let _undoStack=[];
const UNDO_MAX=15;
let _undoSnapshotTimer=null;
function pushUndoSnapshot(){
  // Debounce: non salvare uno snapshot per ogni singolo keystroke
  clearTimeout(_undoSnapshotTimer);
  _undoSnapshotTimer=setTimeout(()=>{
    try{
      const snap=JSON.stringify(C);
      if(_undoStack.length===0||_undoStack[_undoStack.length-1]!==snap){
        _undoStack.push(snap);
        if(_undoStack.length>UNDO_MAX)_undoStack.shift();
      }
    }catch(e){}
  },1500);
}
function undoLastChange(){
  if(_undoStack.length<2){alert('Nessuna modifica precedente da annullare.');return;}
  _undoStack.pop(); // rimuovi lo stato corrente
  const prev=_undoStack[_undoStack.length-1];
  try{
    const restored=JSON.parse(prev);
    C=restored;
    save();
    render();
  }catch(e){alert('Errore nel ripristino.');}
}

function save(){clearTimeout(_saveT);_saveT=setTimeout(()=>{try{localStorage.setItem('dnd5',JSON.stringify(C));localStorage.setItem('dnd5_last_local_save',String(Date.now()));}catch(e){}},300);pushUndoSnapshot();
  try{if(typeof DmToolkitSync!=='undefined')DmToolkitSync.push();}catch(e){}
}
function saveNow(){try{localStorage.setItem('dnd5',JSON.stringify(C));}catch(e){}}
function resetChar(){reset();}

// ── Sync live con dm-toolkit (campagna del Master) ──────────────────────────
// Canale Firebase separato, letto/scritto per nome del personaggio normalizzato,
// sotto lo stesso codice campagna che dm-toolkit genera per la collaborazione:
// campagne/<codice>/pg_live/<slug>. Attivo solo se C.dmCampaignCode è impostato
// nelle Impostazioni (vedi pgSettings) — altrimenti questo modulo è completamente
// inerte e non tocca né Supabase né il salvataggio locale della scheda.
const DmToolkitSync=(()=>{
  const _buildConfig=()=>{
    const k=['AIzaSyBH','SGF0MEYj','wpj9aTe3','Y-CUNldH','giB3yIg'].join('');
    return{apiKey:k,authDomain:"dm-tollkit.firebaseapp.com",
      databaseURL:"https://dm-tollkit-default-rtdb.europe-west1.firebasedatabase.app",
      projectId:"dm-tollkit",storageBucket:"dm-tollkit.firebasestorage.app",
      messagingSenderId:"872264957916",appId:["1:872264957916","web","37d3a98932a98c7fc4d919"].join(':')};
  };
  let _ready=false,_authPromise=null,_listenerRef=null,_listenerHandler=null,_lastPushAt=0,_pushTimer=null;

  // Stessa normalizzazione usata da dm-toolkit (Sessione._slugNome): niente
  // decomposizione accenti, i caratteri non alfanumerici collassano in un trattino.
  const _slug=(nome)=>(nome||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');

  const _init=()=>{
    if(_ready)return;
    if(typeof firebase==='undefined')return;
    try{if(!firebase.apps.length)firebase.initializeApp(_buildConfig());_ready=true;}catch(e){}
  };

  const _ensureAuth=()=>{
    _init();
    if(!_ready)return Promise.resolve(false);
    if(firebase.auth().currentUser)return Promise.resolve(true);
    if(_authPromise)return _authPromise;
    _authPromise=firebase.auth().signInAnonymously().then(()=>true).catch(()=>false);
    return _authPromise;
  };

  const _ref=()=>{
    if(!_ready)return null;
    const code=(C.dmCampaignCode||'').trim().toUpperCase();
    const slug=_slug(C.name);
    if(!code||!slug)return null;
    return firebase.database().ref('campagne/'+code+'/pg_live/'+slug);
  };

  const _computeAC=()=>(C.bac||10)+(C.acm||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);

  // Scrive lo stato di combattimento con source:'scheda-pg' — chiamata solo dal
  // save() centrale, mai dall'handler del listener in arrivo (altrimenti le due
  // app si rimbalzerebbero gli aggiornamenti all'infinito).
  const push=()=>{
    clearTimeout(_pushTimer);
    _pushTimer=setTimeout(async()=>{
      const ok=await _ensureAuth();
      if(!ok)return;
      const ref=_ref();
      if(!ref)return;
      const at=Date.now();
      try{
        await ref.update({
          hp:C.hp,hpMax:C.maxHp,thp:C.thp||0,ca:_computeAC(),
          condizioni:C.conditions||[],concentrazione:!!C.concentration,
          mortePF:{successi:C.ds||0,fallimenti:C.df||0},
          aggiornatoAt:at,source:'scheda-pg',
        });
        _lastPushAt=at;
      }catch(e){}
    },400);
  };

  const _applyIncoming=(data)=>{
    if(!data)return;
    if(data.source==='scheda-pg')return; // eco di una nostra scrittura
    if(data.aggiornatoAt&&data.aggiornatoAt<=_lastPushAt)return;
    let changed=false;
    if(typeof data.hp==='number'&&data.hp!==C.hp){C.hp=data.hp;changed=true;}
    if(typeof data.hpMax==='number'&&data.hpMax>0&&data.hpMax!==C.maxHp){C.maxHp=data.hpMax;changed=true;}
    if(Array.isArray(data.condizioni)){C.conditions=data.condizioni;changed=true;}
    if(typeof data.concentrazione==='boolean'&&!data.concentrazione&&C.concentration){C.concentration=null;changed=true;}
    _lastPushAt=data.aggiornatoAt||_lastPushAt;
    if(changed){try{saveNow();}catch(e){}try{if(typeof render==='function')render();}catch(e){}}
  };

  // Attiva/riavvia il listener — da chiamare all'avvio e ogni volta che cambia
  // il codice campagna o il nome del personaggio nelle Impostazioni.
  const refreshLink=async()=>{
    const ok=await _ensureAuth();
    if(_listenerRef&&_listenerHandler){try{_listenerRef.off('value',_listenerHandler);}catch(e){}_listenerRef=null;_listenerHandler=null;}
    if(!ok)return;
    const ref=_ref();
    if(!ref)return;
    _listenerHandler=(snap)=>_applyIncoming(snap.val());
    ref.on('value',_listenerHandler);
    _listenerRef=ref;
  };

  const isLinked=()=>!!_ref();

  return{push,refreshLink,isLinked};
})();

// ── HELPERS ──
function sm(s){return Math.floor(((s||10)-10)/2);}
function profByLevel(lv){return lv>=17?6:lv>=13?5:lv>=9?4:lv>=5?3:2;}
// Tabella ufficiale Slot Patto (Pact Magic) del Warlock — uguale 2014/2024
function pactMagicTable(warlockLv){
  if(warlockLv<1)return{m:0,lv:0};
  if(warlockLv===1)return{m:1,lv:1};
  if(warlockLv<=10)return{m:2,lv:Math.ceil(warlockLv/2)};
  if(warlockLv<=16)return{m:3,lv:5};
  return{m:4,lv:5};
}
function getWarlockLevel(){
  if(C.classes&&C.classes.length>0){
    const wl=C.classes.find(cl=>cl.name==='Warlock');
    return wl?Number(wl.lv)||0:0;
  }
  return (C.cls||'').toLowerCase()==='warlock'?(C.lv||0):0;
}
// Cache globale database armature (caricata da Supabase)
let ARMORY_DB = null;
let ARMORY_LOADING = false;

async function loadArmoryDB(){
  if(ARMORY_DB !== null || ARMORY_LOADING) return;
  ARMORY_LOADING = true;
  try {
    const { data, error } = await sb.from('user_armory')
      .select('*')
      .order('armor_type')
      .order('ca');
    if(!error && data) {
      ARMORY_DB = data;
    } else {
      ARMORY_DB = [];
    }
  } catch(e) {
    ARMORY_DB = [];
  }
  ARMORY_LOADING = false;
  render(); // Ricarica la pagina con i dati
}

function calcArmorACFromDB(armor, desMod){
  if(!armor) return null;
  if(armor.des_bonus === 'full') return armor.ca + desMod;
  if(armor.des_bonus === 'max2') return armor.ca + Math.min(desMod, 2);
  return armor.ca; // 'none'
}

// Globale — usata da pgMain, pgCombat, showAttackRoll e altri
function getClassLevel(className){
  if(C.classes&&C.classes.length>0){
    const cl=C.classes.find(c=>c.name===className);
    return cl?Number(cl.lv)||0:0;
  }
  return (C.cls||'').toLowerCase()===className.toLowerCase()?(C.lv||0):0;
}
function fm(n){return n>=0?'+'+n:''+n;}
// Recupera le risorse che si ricaricano con il tipo di riposo specificato ('short' o 'long')
function rechargeResources(restType){
  ricaricaUsiIncantesimi(restType);
  if(!C.res)return;
  C.res.forEach(r=>{
    const rt=r.recharge||'long';
    if(rt==='none')return;
    if(restType==='long'&&(rt==='long'||rt==='short')){r.cur=r.max||1;}
    else if(restType==='short'&&rt==='short'){r.cur=r.max||1;}
  });
}
function roll(f){
  if(!f||!f.trim())return{t:0,r:[],f:'0'};
  // Gestisce formule come "2d6+3", "1d8", "5", "2d6+1d4+3"
  let total=0;const allRolls=[];
  const formula=String(f).trim();
  // Separa in termini (es. "2d6+1d4+3" → ["2d6","1d4","3"])
  const terms=formula.replace(/\s/g,'').match(/[+-]?[^+-]+/g)||[];
  terms.forEach(term=>{
    const sign=term.startsWith('-')?-1:1;
    const t=term.replace(/^[+-]/,'');
    const dm=t.match(/^(\d+)d(\d+)$/i);
    if(dm){
      const n=parseInt(dm[1]),s=parseInt(dm[2]);
      const r=Array.from({length:n},()=>Math.floor(Math.random()*s)+1);
      allRolls.push(...r.map(v=>sign*v));
      total+=sign*r.reduce((a,b)=>a+b,0);
    } else {
      const v=parseInt(t)||0;
      total+=sign*v;
      if(v!==0)allRolls.push(sign*v);
    }
  });
  return{t:total,r:allRolls,f:formula};
}

// Funzione helper per costruire formula danni con stat e extra
function buildDmgFormula(dmgDice, statKey, extraBonus){
  const S={str:sm(C.str),dex:sm(C.dex),con:sm(C.con),int:sm(C.int),wis:sm(C.wis),cha:sm(C.cha)};
  let formula=dmgDice||'1d4';
  const statMod=S[statKey]||0;
  const extra=Number(extraBonus)||0;
  if(statMod>0)formula+='+'+statMod;
  else if(statMod<0)formula+=statMod;
  if(extra>0)formula+='+'+extra;
  else if(extra<0)formula+=extra;
  return formula;
}

// Popup dado migliorato — mostra tiro colpire + danni separati
// Pulsante X per chiudere manualmente il popup dei dadi
function addRpopCloseBtn(p){
  // Struttura: sposta tutto il contenuto esistente in un div scrollabile,
  // poi aggiunge header fisso con X in cima
  const existingChildren=Array.from(p.childNodes);
  const body=mk('div',{style:{overflowY:'auto',WebkitOverflowScrolling:'touch',padding:'8px 22px 8px 12px',flex:'1',minHeight:'0'}});
  existingChildren.forEach(ch=>body.appendChild(ch));
  const hdr=mk('div',{style:{display:'flex',justifyContent:'flex-end',padding:'4px 6px 0',flexShrink:'0',background:'var(--card)',borderRadius:'8px 8px 0 0'}});
  const closeBtn=mk('span',{style:{color:'var(--td)',fontSize:'16px',cursor:'pointer',lineHeight:'1',padding:'2px 8px',userSelect:'none'},title:'Chiudi'},['✕']);
  closeBtn.addEventListener('click',()=>{p.style.display='none';clearTimeout(rpt);});
  hdr.appendChild(closeBtn);
  p.innerHTML='';
  p.appendChild(hdr);
  p.appendChild(body);
  // Imposta display flex sul popup (non 'block') per attivare il layout colonna
  // Le chiamate a p.style.display='block' successive vengono sovrascritte da questo
  // Nota: il chiamante farà p.style.display='block' dopo — va bene, ma dobbiamo
  // usare flex. Sovrascriviamo con un piccolo trick: monitoriamo con requestAnimationFrame
  // OPPURE più semplicemente: dopo la chiamata a addRpopCloseBtn, il chiamante
  // fa display='block' — noi qui forziamo flex con !important via style inline
  p.style.setProperty('display','flex','important');
}

// Padronanze delle armi (2024): il nome inglese della vecchia scheda porta al nome italiano dell'SRD
const PADR_IT={Cleave:'Doppio fendente',Graze:'Colpo di striscio',Nick:'Graffio',Push:'Spinta',Sap:'Fiaccare',Slow:'Lentezza',Topple:'Rovesciamento',Vex:'Vessazione'};
function showAttackRoll(atk, isSpell){
  const S={str:sm(C.str),dex:sm(C.dex),con:sm(C.con),int:sm(C.int),wis:sm(C.wis),cha:sm(C.cha)};
  const pb=C.prof||2;
  const statKey=atk.stat||'str';
  const statMod=S[statKey]||0;
  const hasPr=!!atk.pr;
  const extra=Number(atk.ex)||0;
  const hitBonus=statMod+(hasPr?pb:0)+extra;

  // Edizione e ispirazione
  const _ed=C.baseEdition||'2014';
  const _hasIns=(C.ins||0)>0;

  // 2014: ispirazione = vantaggio immediato sui dadi prima del tiro
  let hitD20, hitTotal, isCrit, isFumble;
  if(_hasIns && _ed==='2014'){
    const r1=Math.floor(Math.random()*20)+1;
    const r2=Math.floor(Math.random()*20)+1;
    hitD20=Math.max(r1,r2);
    C.ins=Math.max(0,(C.ins||0)-1);save();
    isCrit=hitD20===20;isFumble=hitD20===1;
    hitTotal=hitD20+hitBonus;
    // Nota sul vantaggio: la aggiungiamo dopo nel breakdown
  } else {
    const hitRoll=roll('1d20');
    hitD20=hitRoll.r[0];
    isCrit=hitD20===20;isFumble=hitD20===1;
    hitTotal=hitD20+hitBonus;
  }

  // Formula danni
  const dmgStatKey=atk.dmgStat||atk.stat||'str';
  const dmgMod=dmgStatKey==='none'?0:(S[dmgStatKey]||0);
  const dmgExtra=Number(atk.ex)||0;
  const dmgDice=atk.dmg||'1d6';

  // Rage bonus (solo corpo a corpo, solo se in furia, solo Barbaro)
  const _rageRes=C.raging&&C.res?C.res.find(r=>r._scalingKey==='rage'):null;
  const _rageDmg=_rageRes?parseInt((_rageRes.die||'+2').replace(/[^0-9]/g,''))||2:0;
  const _isRaging=!!C.raging && _rageDmg>0 && !isSpell && !(atk.ranged);

  let dmgFormula=dmgDice;
  if(dmgMod>0)dmgFormula+='+'+dmgMod;
  else if(dmgMod<0)dmgFormula+=dmgMod;
  if(dmgExtra>0)dmgFormula+='+'+dmgExtra;
  else if(dmgExtra<0)dmgFormula+=dmgExtra;
  if(_isRaging)dmgFormula+='+'+_rageDmg;

  // Tiro danni
  let dmgResult, critResult=null;
  if(isCrit && atk.cd){
    critResult=roll(atk.cd);
  } else {
    dmgResult=roll(dmgFormula);
  }

  // Costruisci il popup
  const p=document.getElementById('rpop');
  p.innerHTML='';

  // Titolo
  const titleColor=isCrit?'var(--gl)':isFumble?'var(--rl)':'var(--td)';
  p.appendChild(mk('div',{style:{color:titleColor,fontFamily:'var(--ft)',fontSize:'11px',marginBottom:'6px',letterSpacing:'1px'}},
    [atk.n||(isSpell?'Incantesimo':'Attacco'),(isCrit?' CRITICO!':(isFumble?' MANCATO!':''))]
  ));

  const row=mk('div',{style:{display:'flex',gap:'10px',alignItems:'flex-start'}});

  // Colonna: Colpire
  const hitCol=mk('div',{style:{textAlign:'center',flex:'1'}});
  hitCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},['COLPIRE']));
  hitCol.appendChild(mk('div',{style:{color:isCrit?'var(--gl)':isFumble?'var(--rl)':'var(--text)',fontFamily:'var(--ft)',fontSize:'24px',lineHeight:'1'}},[String(hitTotal)]));
  // Breakdown
  let hitBreak='d20('+hitD20+')';
  if(_hasIns && _ed==='2014')hitBreak=' Vantaggio d20('+hitD20+')';
  if(statMod!==0)hitBreak+=(statMod>0?'+':'')+statMod+'('+statKey.toUpperCase()+')';
  if(hasPr)hitBreak+=(pb>0?'+':'')+pb+'(comp)';
  if(extra!==0)hitBreak+=(extra>0?'+':'')+extra;
  hitCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',marginTop:'2px',lineHeight:'1.3'}},[hitBreak]));
  row.appendChild(hitCol);

  // Separatore
  row.appendChild(mk('div',{style:{width:'1px',background:'var(--border)',alignSelf:'stretch'}}));

  // Colonna: Danni
  const dmgCol=mk('div',{style:{textAlign:'center',flex:'1'}});
  if(isCrit&&atk.cd){
    dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},['CRITICO']));
    dmgCol.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'24px',lineHeight:'1'}},[String(critResult.t)]));
    dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',marginTop:'2px'}},[atk.cd+' → ['+critResult.r.join(',')+']']));
  } else {
    dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},['DANNI']));
    dmgCol.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'24px',lineHeight:'1'}},[String(dmgResult.t)]));
    const dmgBreak=dmgFormula+' \u2192 ['+dmgResult.r.join(',')+']';
    dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',marginTop:'2px'}},[dmgBreak]));
    if(_isRaging)dmgCol.appendChild(mk('div',{style:{color:'var(--rl)',fontSize:'9px',marginTop:'1px'}},['+'+_rageDmg+' Furia incluso']));
  }
  row.appendChild(dmgCol);
  p.appendChild(row);

  // ── Ispirazione 2024: offri ritiro dopo aver visto il d20 ──
  if(!isFumble && !isCrit && (C.ins||0)>0 && (C.baseEdition||'2014')==='2024'){
    const insBtn=BTN('✧ Usa Ispirazione Eroica — Ritira il d20',()=>{
      C.ins=Math.max(0,(C.ins||0)-1);save();
      const r2=Math.floor(Math.random()*20)+1;
      const newTotal=r2+hitBonus;
      const newCrit=r2===20;const newFumble=r2===1;
      // Aggiorna i valori mostrati inline
      hitCol.querySelector('div:nth-child(2)').textContent=String(newTotal);
      hitCol.querySelector('div:nth-child(2)').style.color=newCrit?'var(--gl)':newFumble?'var(--rl)':'var(--text)';
      hitCol.querySelector('div:nth-child(3)').textContent='d20('+r2+')'+(statMod!==0?(statMod>0?'+':'')+statMod+'('+statKey.toUpperCase()+')':'')+(hasPr?(pb>0?'+':'')+pb+'(comp)':'')+(extra!==0?(extra>0?'+':'')+extra:'')+' ← Ritiro';
      insBtn.replaceWith(mk('div',{style:{color:'var(--gold)',fontSize:'10px',textAlign:'center',marginTop:'4px'}},['✦ Ispirazione usata — '+r2+' → totale '+newTotal]));
    },'gold sm',{style:{width:'100%',marginTop:'6px',fontSize:'11px'}});
    p.appendChild(insBtn);
  }

  // ── Sneak Attack (Ladro) — try/catch per sicurezza ──
  try {
    // Cerca Ladro in multiclasse (case-insensitive) OPPURE in singola classe
    const rogLv=(()=>{
      if(C.classes&&C.classes.length>0){
        const rc=C.classes.find(c=>(c.name||'').toLowerCase()==='ladro'||(c.customName||'').toLowerCase()==='ladro');
        return rc?Number(rc.lv)||0:0;
      }
      return (C.cls||'').toLowerCase()==='ladro'?(C.lv||0):0;
    })();
    if(rogLv>0 && !isSpell){
      const snDice=Math.ceil(rogLv/2);
      const snFormula=snDice+'d6';
      const snSep=mk('div',{style:{height:'1px',background:'var(--border)',margin:'6px 0'}});
      p.appendChild(snSep);
      p.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',marginBottom:'4px'}},['ATTACCO FURTIVO — '+snFormula]));
      const snBtn=BTN('⚄ Tira Attacco Furtivo',()=>{
        const snResult=roll(snFormula);
        const snFinal=isCrit?roll(snDice*2+'d6'):snResult;
        const snRow2=mk('div',{style:{display:'flex',gap:'6px',alignItems:'center',marginTop:'4px'}});
        snRow2.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'20px',flex:'0'}},[String(snFinal.t)]));
        snRow2.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',flex:'1'}},[(isCrit?(snDice*2)+'d6':snFormula)+' → ['+snFinal.r.join(',')+']'+(isCrit?' (CRITICO)':'')]));
        snBtn.replaceWith(snRow2);
        clearTimeout(rpt); // Non auto-chiudere dopo il tiro — l'utente chiude con X
      },'sm',{style:{width:'100%',fontSize:'11px',borderColor:'var(--rl)',color:'var(--rl)'}});
      p.appendChild(snBtn);
    }
  } catch(e){console.warn('Sneak Attack error:',e);}

  // ── Divine Smite (Paladino) — try/catch per sicurezza ──
  try {
    // Cerca Paladino in multiclasse (case-insensitive) OPPURE in singola classe
    const palLv=(()=>{
      if(C.classes&&C.classes.length>0){
        const pc=C.classes.find(c=>(c.name||'').toLowerCase()==='paladino'||(c.customName||'').toLowerCase()==='paladino');
        return pc?Number(pc.lv)||0:0;
      }
      return (C.cls||'').toLowerCase()==='paladino'?(C.lv||0):0;
    })();
    if(palLv>0 && !isSpell){
      const smiteSlots=[];
      for(let l=1;l<=5;l++){
        const s=C.ss[l]||{m:0,u:0};
        const av=(s.m||0)-(s.u||0);
        if(av>0)smiteSlots.push({l,av});
      }
      const wlSmite=(typeof getWarlockLevel==='function')?getWarlockLevel():0;
      const pactAvSmite=wlSmite>0?Math.max(0,(C.pactMagic?.m||0)-(C.pactMagic?.u||0)):0;
      const pactLvSmite=C.pactMagic?.lv||1;
      if(pactAvSmite>0&&pactLvSmite<=5)smiteSlots.unshift({l:'pact_'+pactLvSmite,av:pactAvSmite,isPact:true});

      if(smiteSlots.length>0){
        const smSep=mk('div',{style:{height:'1px',background:'var(--border)',margin:'6px 0'}});
        p.appendChild(smSep);
        p.appendChild(mk('div',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',marginBottom:'4px'}},['DIVINE SMITE']));
        const smSel=mk('select',{style:{background:'var(--card)',border:'1px solid var(--gold)',color:'var(--gl)',borderRadius:'4px',padding:'3px 6px',fontSize:'11px',width:'100%',marginBottom:'4px'}});
        smiteSlots.forEach(sl=>{
          const isPact2=!!sl.isPact;
          const realLv=isPact2?pactLvSmite:sl.l;
          const smDice=1+realLv;
          const label=isPact2?'Slot Patto '+realLv+'° — '+smDice+'d8 ('+sl.av+' disp.)':'Slot '+realLv+'° — '+smDice+'d8 radiosi ('+sl.av+' disp.)';
          smSel.appendChild(mk('option',{value:isPact2?'pact':String(sl.l)},[label]));
        });
        p.appendChild(smSel);
        const undeadChk=mk('span',{cls:'chkb'},[]);
        let isUndead=false;
        undeadChk.addEventListener('click',()=>{
          isUndead=!isUndead;
          undeadChk.classList.toggle('on',isUndead);
          undeadChk.textContent=isUndead?'✦':'';
        });
        const undeadRow=ROW([undeadChk,mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['Vs non morto/non naturale (+1d8)'])],{gap:'6px',marginBottom:'4px'});
        p.appendChild(undeadRow);
        const smBtn=BTN('⚄ Tira Divine Smite',()=>{
          const chosenVal=smSel.value;
          const isPact3=chosenVal==='pact';
          const chosenLv=isPact3?pactLvSmite:Number(chosenVal);
          const baseDice=1+chosenLv;
          const totalDice=baseDice+(isUndead?1:0);
          const smFormula=totalDice+'d8';
          const smFinal=isCrit?roll(totalDice*2+'d8'):roll(smFormula);
          if(isPact3){if(C.pactMagic)C.pactMagic.u=(C.pactMagic.u||0)+1;save();}
          else{if(C.ss[chosenLv]&&C.ss[chosenLv].u<C.ss[chosenLv].m){C.ss[chosenLv].u++;save();}}
          const smRow2=mk('div',{style:{display:'flex',gap:'6px',alignItems:'center',marginTop:'4px'}});
          smRow2.appendChild(mk('div',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'20px',flex:'0'}},[String(smFinal.t)]));
          smRow2.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',flex:'1'}},[(isCrit?(totalDice*2)+'d8':smFormula)+' radiosi → ['+smFinal.r.join(',')+']'+(isCrit?' (CRITICO)':'')+(isPact3?' patto consumato':' slot '+chosenLv+'° consumato')]));
          smSel.remove();undeadRow.remove();smBtn.replaceWith(smRow2);
          clearTimeout(rpt); // Non auto-chiudere dopo il tiro — l'utente chiude con X
        },'gold sm',{style:{width:'100%',fontSize:'11px'}});
        p.appendChild(smBtn);
      }
    }
  } catch(e){console.warn('Divine Smite error:',e);}

  addRpopCloseBtn(p);
  p.style.display='block';
  clearTimeout(rpt); // Nessun auto-close per il popup attacchi — l'utente chiude con X
}

// Popup per incantesimo con CD
function showSpellRollPopup(spellName, dmgDice, saveAttr, baseLv, daHigher, isCantrip){
  const S={str:sm(C.str),dex:sm(C.dex),con:sm(C.con),int:sm(C.int),wis:sm(C.wis),cha:sm(C.cha)};
  const pb=C.prof||2;
  const scaMod=S[C.sca||'int']||0;
  const spCD=8+pb+scaMod;

  // Se non c'è scaling, tira direttamente senza chiedere il livello
  // (e se è un incantesimo livellato, consuma comunque lo slot base se disponibile)
  if(!daHigher || !dmgDice){
    let consumed=null;
    let consumedPactNS=null;
    let pactLvNS=null;
    if(!isCantrip && baseLv>0){
      const wlNS=getWarlockLevel();
      const pactAvNS=wlNS>0?Math.max(0,(C.pactMagic?.m||0)-(C.pactMagic?.u||0)):0;
      const pactLvNS2=C.pactMagic?.lv||1;
      const normalAvail=(C.ss[baseLv]?.m||0)-(C.ss[baseLv]?.u||0);
      const pactUsableNS=pactAvNS>0 && pactLvNS2>=baseLv;
      if(normalAvail>0){consumeSlotIfAvailable(baseLv);consumed=baseLv;}
      else if(pactUsableNS){C.pactMagic.u=(C.pactMagic.u||0)+1;save();consumedPactNS='pact';pactLvNS=pactLvNS2;}
    }
    renderSpellRollResult(spellName, dmgDice, saveAttr, spCD, pb, scaMod, consumed, consumedPactNS, pactLvNS);
    return;
  }

  // Per incantesimi livellati: trova quali slot normali e slot patto disponibili
  let availableLevels=[];
  const wlLvPopup=getWarlockLevel();
  const pactAvailPopup=wlLvPopup>0?Math.max(0,(C.pactMagic?.m||0)-(C.pactMagic?.u||0)):0;
  const pactLvPopup=C.pactMagic?.lv||1;

  if(!isCantrip){
    const minLv=baseLv||1;
    for(let l=minLv;l<=9;l++){
      const s=C.ss[l]||{m:0,u:0};
      const avail=(s.m||0)-(s.u||0);
      if(avail>0)availableLevels.push(l);
    }
    // Controlla se lo slot patto è utilizzabile (livello patto >= livello base incantesimo)
    const pactUsable=pactAvailPopup>0 && pactLvPopup>=(baseLv||1);
    const hasNormalSlots=availableLevels.length>0;

    if(!hasNormalSlots && !pactUsable){
      // Nessuno slot disponibile — avvisa
      const p=document.getElementById('rpop');
      p.innerHTML='';
      p.appendChild(mk('div',{style:{color:'var(--td)',fontFamily:'var(--ft)',fontSize:'11px',marginBottom:'6px',letterSpacing:'1px'}},[spellName]));
      p.appendChild(mk('div',{style:{color:'var(--rl)',fontSize:'12px',marginBottom:'8px'}},['Nessuno slot disponibile di livello '+(baseLv||1)+'° o superiore.']));
      p.appendChild(BTN('Chiudi',()=>{p.style.display='none';},'ghost',{style:{width:'100%'}}));
      addRpopCloseBtn(p);
      p.style.display='block';
      clearTimeout(rpt);
      return;
    }

    // Se entrambi disponibili → chiedi quale usare (con scelta nel selettore)
    // Se solo patto → usa automaticamente patto senza chiedere
    // Se solo normali → comportamento normale
    if(!hasNormalSlots && pactUsable){
      // Solo slot patto disponibili — usa direttamente
      let finalDice=dmgDice;
      if(daHigher){
        const extraLevels=Math.max(0,pactLvPopup-(baseLv||1));
        if(extraLevels>0){
          const hm=daHigher.match(/^(\d+)(d\d+)$/i);
          const bm=(dmgDice||'').match(/^(\d+)(d\d+)(.*)$/i);
          if(hm&&bm&&hm[2]===bm[2]){
            finalDice=(parseInt(bm[1])+parseInt(hm[1])*extraLevels)+bm[2]+(bm[3]||'');
          }
        }
      }
      C.pactMagic.u=(C.pactMagic.u||0)+1;save();
      renderSpellRollResult(spellName,finalDice,saveAttr,spCD,pb,scaMod,null,'pact',pactLvPopup);
      return;
    }

    // Costruisce il selettore con eventuale slot patto in cima (se disponibile)
    const p=document.getElementById('rpop');
    p.innerHTML='';
    p.appendChild(mk('div',{style:{color:'var(--td)',fontFamily:'var(--ft)',fontSize:'11px',marginBottom:'6px',letterSpacing:'1px'}},[spellName]));
    p.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'4px'}},['Con che slot lo lanci?']));

    const lvSel=mk('select',{style:{background:'var(--card)',border:'1px solid var(--gold)',color:'var(--gl)',borderRadius:'4px',padding:'4px 8px',fontSize:'13px',width:'100%',marginBottom:'6px'}});

    // Slot patto (se disponibile e compatibile) — prima opzione viola
    if(pactUsable){
      const o=mk('option',{value:'pact'},['Slot Patto '+pactLvPopup+'° (Warlock) — '+pactAvailPopup+' disp.']);
      o.style.color='var(--purl)';
      lvSel.appendChild(o);
    }
    // Slot normali
    availableLevels.forEach(l=>{
      const s=C.ss[l]||{m:0,u:0};
      const avail=(s.m||0)-(s.u||0);
      const o=mk('option',{value:String(l)},['Slot '+l+'° livello'+(l===baseLv?' (base)':'')+' — '+avail+' disp.']);
      if(l===baseLv && !pactUsable)o.selected=true;
      lvSel.appendChild(o);
    });
    p.appendChild(lvSel);

    const confirmBtn=BTN('⚄ Tira',()=>{
      const chosenVal=lvSel.value;
      const isPact=chosenVal==='pact';
      const chosenLv=isPact?pactLvPopup:Number(chosenVal);
      let finalDice=dmgDice;
      const extraLevels=Math.max(0,chosenLv-(baseLv||1));
      if(extraLevels>0&&daHigher){
        const hm=daHigher.match(/^(\d+)(d\d+)$/i);
        const bm=(dmgDice||'').match(/^(\d+)(d\d+)(.*)$/i);
        if(hm&&bm&&hm[2]===bm[2]){
          finalDice=(parseInt(bm[1])+parseInt(hm[1])*extraLevels)+bm[2]+(bm[3]||'');
        }
      }
      if(isPact){C.pactMagic.u=(C.pactMagic.u||0)+1;save();}
      else{consumeSlotIfAvailable(chosenLv);}
      renderSpellRollResult(spellName,finalDice,saveAttr,spCD,pb,scaMod,isPact?null:chosenLv,isPact?'pact':null,isPact?pactLvPopup:null);
    },'gold',{style:{width:'100%'}});
    p.appendChild(confirmBtn);
    addRpopCloseBtn(p);
    p.style.display='block';
    clearTimeout(rpt);
    return;
  }

  // Percorso trucchetti (isCantrip) — invariato
  const p=document.getElementById('rpop');
  p.innerHTML='';
  p.appendChild(mk('div',{style:{color:'var(--td)',fontFamily:'var(--ft)',fontSize:'11px',marginBottom:'6px',letterSpacing:'1px'}},[spellName]));
  p.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'4px'}},['A che livello sei?']));

  const lvSel=mk('select',{style:{background:'var(--card)',border:'1px solid var(--gold)',color:'var(--gl)',borderRadius:'4px',padding:'4px 8px',fontSize:'13px',width:'100%',marginBottom:'6px'}});
  [[1,'Liv. 1-4 (base)'],[5,'Liv. 5-10'],[11,'Liv. 11-16'],[17,'Liv. 17-20']].forEach(([v,l])=>{
    const o=mk('option',{value:v},[l]);
    if((C.lv||1)>=v && (C.lv||1) < (v===1?5:v===5?11:v===11?17:99)) o.selected=true;
    lvSel.appendChild(o);
  });
  p.appendChild(lvSel);

  const confirmBtn=BTN('⚄ Tira',()=>{
    const chosenLv=Number(lvSel.value);
    let finalDice=dmgDice;
    const tier=chosenLv>=17?3:chosenLv>=11?2:chosenLv>=5?1:0;
    if(tier>0&&daHigher){
      const dm=dmgDice.match(/^(\d+)(d\d+.*)$/i);
      if(dm){const baseNum=parseInt(dm[1]);finalDice=(baseNum*(tier+1))+dm[2];}
    }
    renderSpellRollResult(spellName,finalDice,saveAttr,spCD,pb,scaMod,null,null,null);
  },'gold',{style:{width:'100%'}});
  p.appendChild(confirmBtn);
  addRpopCloseBtn(p);
  p.style.display='block';
  clearTimeout(rpt);
}

// Consuma uno slot incantesimo di un dato livello, se disponibile
function consumeSlotIfAvailable(level){
  if(!C.ss[level])return;
  const s=C.ss[level];
  if((s.u||0)<(s.m||0)){
    s.u=(s.u||0)+1;
    save();
    // Aggiorna la UI se siamo su una pagina che mostra gli slot
    if(typeof render==='function'){
      // Non richiamiamo render() completo per non chiudere il popup dadi,
      // ma salviamo i dati: la prossima apertura della pagina mostrerà lo slot aggiornato
    }
  }
}

function renderSpellRollResult(spellName, dmgDice, saveAttr, spCD, pb, scaMod, consumedSlot, consumedPact, pactLv){
  const p=document.getElementById('rpop');
  p.innerHTML='';
  p.appendChild(mk('div',{style:{color:'var(--td)',fontFamily:'var(--ft)',fontSize:'11px',marginBottom:'6px',letterSpacing:'1px'}},[spellName]));

  const row=mk('div',{style:{display:'flex',gap:'10px',alignItems:'flex-start'}});

  if(saveAttr){
    const cdCol=mk('div',{style:{textAlign:'center',flex:'1'}});
    cdCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},['CD TS']));
    cdCol.appendChild(mk('div',{style:{color:'var(--purl)',fontFamily:'var(--ft)',fontSize:'24px',lineHeight:'1'}},[String(spCD)]));
    cdCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',marginTop:'2px'}},['8+'+pb+'(comp)+'+scaMod+'('+((C.sca||'int').toUpperCase())+')']));
    row.appendChild(cdCol);
    row.appendChild(mk('div',{style:{width:'1px',background:'var(--border)',alignSelf:'stretch'}}));
  }

  if(dmgDice){
    const dmgResult=roll(dmgDice);
    const dmgCol=mk('div',{style:{textAlign:'center',flex:'1'}});
    dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},['DANNI']));
    dmgCol.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'24px',lineHeight:'1'}},[String(dmgResult.t)]));
    dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',marginTop:'2px'}},[dmgDice+' → ['+dmgResult.r.join(',')+']']));
    row.appendChild(dmgCol);
  }

  p.appendChild(row);
  if(consumedSlot){
    p.appendChild(mk('div',{style:{color:'var(--bluel)',fontSize:'9px',marginTop:'6px',textAlign:'center'}},['Slot '+consumedSlot+'° livello consumato']));
  }
  if(consumedPact==='pact'){
    p.appendChild(mk('div',{style:{color:'var(--purl)',fontSize:'9px',marginTop:'6px',textAlign:'center'}},['Slot Patto '+pactLv+'° consumato (si ricarica col Riposo Breve)']));
  }
  addRpopCloseBtn(p);
  p.style.display='block';
  clearTimeout(rpt);rpt=setTimeout(()=>p.style.display='none',6000);
}

// DOM builder — NEVER causes re-render
function mk(tag,attr,children){
  const el=document.createElement(tag);
  if(attr){
    for(const[k,v] of Object.entries(attr)){
      if(v==null)continue;
      if(k==='style'){if(typeof v==='object')Object.assign(el.style,v);}
      else if(k.startsWith('on')){el.addEventListener(k.slice(2).toLowerCase(),v);}
      else if(k==='cls'){el.className=v;}
      else{el.setAttribute(k,v);}
    }
  }
  if(children){
    for(const c of (Array.isArray(children)?children:[children])){
      if(c==null||c===false||c===undefined)continue;
      if(c instanceof Node)el.appendChild(c);
      else el.appendChild(document.createTextNode(String(c)));
    }
  }
  return el;
}

// ── CRITICAL: inputs NEVER trigger render ──
// They only update state and save. render() is only called from buttons/nav.

function TI(val,cb,ph,st){
  // Text input - updates C via cb, NO render
  const el=mk('input',{type:'text',value:val||'',placeholder:ph||'',style:st||{}});
  el.addEventListener('input',ev=>cb(ev.target.value));
  return el;
}
function TA(val,cb,ph,st){
  // Textarea - NO render
  const el=mk('textarea',{placeholder:ph||'',style:st||{}},[val||'']);
  el.addEventListener('input',ev=>cb(ev.target.value));
  return el;
}
function NI(val,cb,mn,mx,st){
  // Number input custom con pulsanti − + per evitare problemi con frecce native su mobile
  const wrap=mk('div',{cls:'ni-wrap'});
  // Applica eventuali stili personalizzati al wrapper (width, ecc.)
  if(st){
    const wrapSt={};
    const inpSt={};
    // Separa gli stili: width/flex/etc vanno al wrapper, font/color vanno all'input
    for(const[k,v] of Object.entries(st)){
      if(['fontSize','color','fontFamily','textAlign'].includes(k))inpSt[k]=v;
      else wrapSt[k]=v;
    }
    Object.assign(wrap.style,wrapSt);
    var extraInpSt=inpSt;
  } else { var extraInpSt={}; }

  const minusBtn=mk('button',{cls:'ni-btn',title:'Diminuisci'},['−']);
  const el=mk('input',{type:'number',value:val??0,style:{...extraInpSt}});
  const plusBtn=mk('button',{cls:'ni-btn',title:'Aumenta'},['+']);

  if(mn!=null)el.min=mn;
  if(mx!=null)el.max=mx;

  function clamp(v){
    if(mn!=null&&v<mn)v=mn;
    if(mx!=null&&v>mx)v=mx;
    return v;
  }
  minusBtn.addEventListener('click',ev=>{
    ev.preventDefault();ev.stopPropagation();
    const v=clamp((Number(el.value)||0)-1);
    el.value=v;cb(v);
  });
  plusBtn.addEventListener('click',ev=>{
    ev.preventDefault();ev.stopPropagation();
    const v=clamp((Number(el.value)||0)+1);
    el.value=v;cb(v);
  });
  el.addEventListener('input',ev=>cb(clamp(Number(ev.target.value)||0)));

  wrap.appendChild(minusBtn);
  wrap.appendChild(el);
  wrap.appendChild(plusBtn);
  return wrap;
}
function SEL(val,opts,cb,st){
  // Select - triggers render after change (layout may change)
  const el=mk('select',{style:{background:'var(--card)',border:'1px solid var(--border)',color:'var(--text)',borderRadius:'4px',padding:'4px',fontSize:'12px',...(st||{})}});
  for(const[v,label] of opts){
    const o=mk('option',{value:v},[label]);
    if(v===val)o.selected=true;
    el.appendChild(o);
  }
  el.addEventListener('change',ev=>{cb(ev.target.value);render();});
  return el;
}
function CHK(checked,cb,label){
  // Checkbox - triggers render (affects layout/computed values)
  const box=mk('span',{cls:'chkb'+(checked?' on':'')},checked?['✦']:[]);
  box.addEventListener('click',()=>{cb(!checked);render();});
  if(!label)return box;
  const w=mk('label',{style:{display:'flex',alignItems:'center',gap:'4px',cursor:'pointer'}});
  w.appendChild(box);
  w.appendChild(mk('span',{style:{color:'var(--td)',fontFamily:'var(--fb)',fontSize:'12px'}},[label]));
  return w;
}
function BTN(label,cb,cls,st){
  const el=mk('button',{cls:cls||'',style:st||{}},[label]);
  el.addEventListener('click',cb);
  return el;
}
function LBL(t,st){return mk('div',{cls:'lbl',style:st||{}},[t]);}
function DIV(children,st){
  const d=mk('div',{style:st||{}});
  for(const c of (Array.isArray(children)?children:[children])){
    if(c==null||c===false)continue;
    d.appendChild(c instanceof Node?c:mk('span',null,[String(c)]));
  }
  return d;
}
function ROW(children,st){
  const d=mk('div',{cls:'row',style:st||{}});
  for(const c of (Array.isArray(children)?children:[children])){
    if(c==null||c===false)continue;
    d.appendChild(c instanceof Node?c:mk('span',null,[String(c)]));
  }
  return d;
}
function GRID(children,cols,gap,st){
  const d=mk('div',{style:{display:'grid',gridTemplateColumns:cols||'1fr 1fr',gap:(gap||6)+'px',...(st||{})}});
  for(const c of (Array.isArray(children)?children:[children])){
    if(c==null||c===false)continue;
    d.appendChild(c instanceof Node?c:mk('span',null,[String(c)]));
  }
  return d;
}
function CARD(children,st){
  const d=mk('div',{cls:'card',style:st||{}});
  for(const c of (Array.isArray(children)?children:[children])){
    if(c==null||c===false)continue;
    d.appendChild(c instanceof Node?c:mk('span',null,[String(c)]));
  }
  return d;
}
function STATSEL(val,cb){
  return SEL(val,[['str','FOR'],['dex','DES'],['con','COS'],['int','INT'],['wis','SAG'],['cha','CAR']],cb,{width:'100%'});
}
function STATSEL_DMG(val,cb){
  return SEL(val,[['none','—'],['str','FOR'],['dex','DES'],['con','COS'],['int','INT'],['wis','SAG'],['cha','CAR']],cb,{width:'100%'});
}

// ── ROLL POPUP ──
let rpt=null;
function showRoll(formula,label){
  const ed=C.baseEdition||'2014';
  const hasIns=(C.ins||0)>0;
  const is1d20=formula.startsWith('1d20');

  // 2014: ispirazione = vantaggio immediato (solo su 1d20)
  let r, usedAdv=false;
  if(is1d20 && hasIns && ed==='2014'){
    const r1=roll(formula);const r2=roll(formula);
    r=r1.t>=r2.t?r1:r2;
    C.ins=Math.max(0,(C.ins||0)-1);save();
    usedAdv=true;
  } else {
    r=roll(formula);
  }

  const p=document.getElementById('rpop');
  p.innerHTML='';
  p.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},[label+(usedAdv?' Vantaggio':'')]));
  const totEl=mk('div',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'26px',textAlign:'center'}},[String(r.t)]);
  p.appendChild(totEl);
  p.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',textAlign:'center'}},[r.f+' → ['+r.r.join(',')+']']));

  // 2024: offri Ispirazione Eroica dopo aver visto il risultato (solo su 1d20)
  if(is1d20 && hasIns && ed==='2024' && !usedAdv){
    const insBtn=BTN('✧ Usa Ispirazione Eroica — Ritira',()=>{
      C.ins=Math.max(0,(C.ins||0)-1);save();
      const r2=roll(formula);
      totEl.textContent=String(r2.t);
      p.querySelector('div:nth-child(3)').textContent=r2.f+' → ['+r2.r.join(',')+'] ← Ritiro';
      insBtn.replaceWith(mk('div',{style:{color:'var(--gold)',fontSize:'10px',textAlign:'center',marginTop:'4px'}},
        ['❆ Ispirazione usata — nuovo risultato: '+r2.t]));
    },'gold sm',{style:{width:'100%',marginTop:'6px',fontSize:'11px'}});
    p.appendChild(insBtn);
  }

  addRpopCloseBtn(p);
  p.style.display='block';
  // Timer più lungo se c'è il pulsante ispirazione, altrimenti breve
  const timeout=(is1d20 && hasIns && ed==='2024')?10000:3000;
  clearTimeout(rpt);rpt=setTimeout(()=>p.style.display='none',timeout);
}

// ── MODAL ──
function showModal(content){
  const root=document.getElementById('modal-root');
  root.innerHTML='';
  const ov=mk('div',{cls:'ov'});
  ov.addEventListener('click',ev=>{if(ev.target===ov)closeModal();});
  // Le schede (CARD) non hanno di loro una larghezza massima — su schermi larghi
  // (es. desktop/27") finivano larghe quanto l'intera finestra, leggibili solo
  // girando la testa da un lato all'altro. .mbox esisteva già in CSS proprio per
  // questo ma non veniva più applicata da nessuna parte: qui si avvolge il
  // contenuto in un box di larghezza fissa e centrata, comune a ogni modale
  // (incantesimi, oggetti magici, dadi, condizioni, ecc.) con un solo intervento.
  const wrap=mk('div',{cls:'mbox-wrap'});
  wrap.appendChild(content);
  ov.appendChild(wrap);
  root.appendChild(ov);
}
function closeModal(){document.getElementById('modal-root').innerHTML='';}

function showDiceModal(){
  let f='1d20';
  const quick=['1d4','1d6','1d8','1d10','1d12','1d20','1d100','2d6'];
  const resDiv=mk('div',{style:{textAlign:'center',padding:'10px 0',display:'none'}});
  const histDiv=mk('div',{style:{borderTop:'1px solid var(--border)',paddingTop:'6px',marginTop:'4px'}});
  const hist=[];
  const fInp=mk('input',{type:'text',value:f,style:{flex:'1'}});
  fInp.addEventListener('input',ev=>f=ev.target.value);
  function doRoll(){
    const r=roll(f);
    resDiv.style.display='block';resDiv.innerHTML='';
    resDiv.appendChild(mk('div',{style:{fontSize:'42px',color:'var(--gl)',fontFamily:'var(--ft)',lineHeight:'1'}},[String(r.t)]));
    resDiv.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'11px',marginTop:'3px'}},[r.f+' → ['+r.r.join(',')+']']));
    hist.unshift(r);if(hist.length>8)hist.pop();
    histDiv.innerHTML='';
    hist.forEach(h=>{
      const row=mk('div',{cls:'row',style:{justifyContent:'space-between'}});
      row.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px'}},[h.f]));
      row.appendChild(mk('span',{style:{color:'var(--text)',fontSize:'11px'}},[String(h.t)]));
      histDiv.appendChild(row);
    });
  }
  const box=CARD([
    ROW([mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'13px'}},['⚄ Dadi']),BTN('✕',closeModal,'ghost sm')],{justifyContent:'space-between',marginBottom:'10px'}),
    DIV(quick.map(d=>{const b=BTN(d,()=>{f=d;fInp.value=d;},'sm');return b;})   ,{display:'flex',flexWrap:'wrap',gap:'4px',marginBottom:'8px'}),
    ROW([fInp,BTN('Lancia',doRoll,'gold')],{gap:'6px',marginBottom:'8px'}),
    resDiv,histDiv
  ]);
  showModal(box);
}


function showConditionModal(name){
  const ed=C.conditionEdition||'2014';
  const data=CONDITIONS[name];
  if(!data)return;
  const text=data[ed]||data['2014']||'Nessun dato disponibile.';
  const box=CARD([
    ROW([
      mk('span',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'13px'}},[name]),
      BTN('✕',closeModal,'ghost sm')
    ],{justifyContent:'space-between',marginBottom:'10px'}),
    mk('div',{style:{color:'var(--td)',fontSize:'11px',marginBottom:'8px'}},['Edizione '+ed]),
    ...text.split('\n').map(line=>mk('div',{style:{color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px',lineHeight:'1.7',paddingLeft:line.startsWith('•')?'4px':'0'}},[line]))
  ]);
  showModal(box);
}

function showSpellModal(name,viewOnly){
  const db=lkS(name);
  const cu=(C.csp||{})[name?.toLowerCase()]||null;
  const data=cu||db;
  // Per incantesimi non SRD: apri direttamente in modalità modifica (a meno che viewOnly)
  let editing=viewOnly?false:!db;
  let dr={...(cu||db||{it:name||'',lv:0,sc:'',ca:'A',ra:'',du:'',co:'',cm:'',ta:'',de:''})};
  // Normalizza lv come numero (può arrivare come stringa da salvataggi precedenti)
  dr.lv=Number(dr.lv)||0;
  // Pre-popola il nome se mancante
  if(!dr.it&&name)dr.it=name;

  function renderSpellModal(){
    const show=editing?dr:(cu||db||{});
    const showLv=Number(show.lv)||0;
    const title=(show.it||name||'')+(showLv===0?' (Trucchetto)':' (Lv '+showLv+')');
    let content;
    if(editing){
      function mChkBox(checked,label,onChange){
        const box=mk('span',{cls:'chkb'+(checked?' on':'')},checked?['✦']:[]);
        box.addEventListener('click',()=>{const v=!box.classList.contains('on');box.classList.toggle('on',v);box.textContent=v?'✦':'';onChange(v);});
        const w=mk('label',{style:{display:'flex',alignItems:'center',gap:'6px',cursor:'pointer'}});
        w.appendChild(box);
        w.appendChild(mk('span',{style:{color:'var(--td)',fontFamily:'var(--fb)',fontSize:'13px'}},[label]));
        return w;
      }
      let compV=!!(dr.co&&dr.co.includes('V'));
      let compS=!!(dr.co&&dr.co.includes('S'));
      let compM=!!(dr.co&&dr.co.includes('M'));
      function syncComponents(){dr.co=[compV?'V':'',compS?'S':'',compM?'M':''].filter(Boolean).join(',');}
      const concChk=mChkBox(!!(dr.du&&dr.du.includes('Conc')),'Concentrazione',v=>{
        if(v){if(!(dr.du||'').includes('Conc'))dr.du='Conc. 1 min';}
        else{dr.du=(dr.du||'').replace(/Conc\.\s*/,'').trim()||'Istantanea';}
      });
      const rituChk=mChkBox(!!dr.rituale,'Rituale',v=>{dr.rituale=v;});
      const matFieldWrap=mk('div',{style:{display:compM?'block':'none',marginTop:'4px'}});
      matFieldWrap.appendChild(TI(dr.cm||'',v=>{dr.cm=v;},'Cosa serve come componente materiale...'));
      content=DIV([
        DIV([LBL('Nome'),TI(dr.it||'',v=>{dr.it=v;})]),
        GRID([
          DIV([LBL('Livello'),SEL(String(dr.lv),[['0','Trucchetto'],['1','1°'],['2','2°'],['3','3°'],['4','4°'],['5','5°'],['6','6°'],['7','7°'],['8','8°'],['9','9°']],v=>{dr.lv=Number(v);},{width:'100%'})]),
          DIV([LBL('Scuola'),SEL(dr.sc||'',[['','—'],['Abiurazione','Abiurazione'],['Ammaliamento','Ammaliamento'],['Divinazione','Divinazione'],['Evocazione','Evocazione'],['Illusione','Illusione'],['Incantamento','Incantamento'],['Invocazione','Invocazione'],['Necromanzia','Necromanzia'],['Trasmutazione','Trasmutazione']],v=>{dr.sc=v;},{width:'100%'})]),
        ],'1fr 1fr',6),
        DIV([LBL('Tipo Azione'),SEL(dr.ca||'A',[['A','Azione'],['AB','Azione Bonus'],['R','Reazione'],['special','Speciale']],v=>{dr.ca=v;},{width:'100%'})]),
        ROW([concChk,rituChk],{gap:'16px'}),
        GRID([
          DIV([LBL('Durata'),TI(dr.du||'',v=>{dr.du=v;})]),
          DIV([LBL('Gittata'),TI(dr.ra||'',v=>{dr.ra=v;})]),
        ],'1fr 1fr',6),
        DIV([LBL('Bersaglio'),TI(dr.ta||'',v=>{dr.ta=v;},'Es. una creatura, voi stessi, un punto entro gittata...')]),
        DIV([LBL('Componenti'),ROW([
          mChkBox(compV,'V',v=>{compV=v;syncComponents();}),
          mChkBox(compS,'S',v=>{compS=v;syncComponents();}),
          mChkBox(compM,'M',v=>{compM=v;syncComponents();matFieldWrap.style.display=v?'block':'none';}),
        ],{gap:'16px'}),matFieldWrap]),
        DIV([LBL('Descrizione'),TA(dr.de||'',v=>{dr.de=v;})]),
        mk('div',{style:{height:'1px',background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'4px 0'}}),
        mk('div',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px'}},['PER IL TIRO DEI DADI (opzionale)']),
        GRID([
          DIV([LBL('Dado Danno/Cura'),TI(dr.da||'',v=>{dr.da=v;},'Es. 2d6, 1d8+1...')]),
          DIV([LBL('Tiro Salvezza'),SEL(dr.sv||'',[['','— Nessuno —'],['str','Forza'],['dex','Destrezza'],['con','Costituzione'],['int','Intelligenza'],['wis','Saggezza'],['cha','Carisma']],v=>{dr.sv=v;},{width:'100%'})]),
        ],'1fr 1fr',6),
        DIV([LBL('Scaling ai Livelli Superiori'),TI(dr.daHigher||'',v=>{dr.daHigher=v;},'Es. 1d6 (quanto aggiungere per ogni livello extra)')]),
        ROW([BTN('Salva',()=>{
          if(!C.csp)C.csp={};
          C.csp[name.toLowerCase()]={...dr};
          // Aggiorna s.n in tutti gli array degli incantesimi se il nome è cambiato
          if(dr.it&&dr.it!==name){
            (C.cn||[]).forEach(s=>{if(s.n===name)s.n=dr.it;});
            [1,2,3,4,5,6,7,8,9].forEach(l=>{(C.sl[l]||[]).forEach(s=>{if(s.n===name)s.n=dr.it;});});
            // Sposta la chiave nel csp al nuovo nome
            C.csp[dr.it.toLowerCase()]={...dr};
            delete C.csp[name.toLowerCase()];
          }
          save();closeModal();render();
        },'gold'),BTN('Annulla',()=>{editing=false;renderSpellModal();},'')],{gap:'6px',marginTop:'8px'})
      ],{display:'flex',flexDirection:'column',gap:'8px'});
    } else {
      // Try to get from SRD with current edition
      const srdData=lkS(name,C.spellEdition||'2014');
      const show2=cu||srdData||db||{};
      const caMap={A:'Azione',AB:'Azione Bonus',R:'Reazione',special:'Speciale'};
      const caCls={A:'cbA',AB:'cbAB',R:'cbR',special:'cbA'};
      const isConc2=!!(show2.du&&show2.du.includes('Conc'));
      // Build badge row: action + conc + components
      const badgeRow=mk('div',{style:{display:'flex',gap:'6px',flexWrap:'wrap',marginBottom:'10px'}});
      if(show2.ca)badgeRow.appendChild(mk('span',{cls:caCls[show2.ca]||'cbA'},[caMap[show2.ca]||show2.ca]));
      if(isConc2)badgeRow.appendChild(mk('span',{style:{background:'rgba(26,58,107,0.3)',border:'1px solid var(--blue)',color:'var(--bluel)',borderRadius:'3px',padding:'0 5px',fontSize:'10px',fontFamily:'monospace'}},['C Concentrazione']));
      if(show2.co){
        show2.co.split(',').map(c=>c.trim().replace(/\s*\(.*\)/,'')).filter(Boolean).forEach(c=>{
          const compBadge=mk('span',{style:{background:'rgba(90,62,27,0.2)',border:'1px solid var(--border)',color:'var(--td)',borderRadius:'3px',padding:'0 5px',fontSize:'10px',fontFamily:'monospace'}},[c]);
          if(c==='M'&&show2.cm)compBadge.title=show2.cm;
          badgeRow.appendChild(compBadge);
        });
      }
      // Edition switcher if spell is in SRD
      const srdOther=lkS(name,C.spellEdition==='2024'?'2014':'2024');
      const edRow=srdOther?ROW([
        mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['Edizione: '+( C.spellEdition||'2014')]),
        BTN('Cambia →'+(C.spellEdition==='2024'?'2014':'2024'),()=>{C.spellEdition=C.spellEdition==='2024'?'2014':'2024';save();renderSpellModal();},'sm ghost',{fontSize:'10px',padding:'1px 6px'})
      ],{gap:'6px',marginBottom:'6px'}):null;
      content=DIV([
        edRow,
        badgeRow,
        GRID([
          show2.sc&&DIV([LBL('Scuola'),mk('div',{style:{color:'var(--text)',fontSize:'13px'}},[show2.sc])]),
          show2.ra&&DIV([LBL('Gittata'),mk('div',{style:{color:'var(--text)',fontSize:'13px'}},[show2.ra])]),
          show2.du&&DIV([LBL('Durata'),mk('div',{style:{color:'var(--text)',fontSize:'13px'}},[show2.du])]),
          show2.ta&&DIV([LBL('Bersaglio'),mk('div',{style:{color:'var(--text)',fontSize:'13px'}},[show2.ta])]),
          show2.rituale&&DIV([mk('span',{style:{color:'var(--gold)',fontSize:'11px'}},['✦ Rituale'])]),
        ].filter(Boolean),'1fr 1fr',6,{marginBottom:'10px'}),
        show2.cm&&DIV([LBL('Componente Materiale'),mk('div',{style:{color:'var(--td)',fontSize:'12px',fontStyle:'italic'}},[show2.cm])]),
        mk('div',{style:{color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px',lineHeight:'1.7',whiteSpace:'pre-wrap'}},[show2.de||'Nessuna descrizione.']),
        (show2.da||show2.sv)&&mk('div',{style:{marginTop:'8px',padding:'6px 8px',background:'rgba(201,168,76,0.06)',border:'1px solid rgba(201,168,76,0.2)',borderRadius:'5px',fontSize:'11px',color:'var(--td)'}},[
          show2.da?'Dado: '+show2.da+(show2.daHigher?' (+'+show2.daHigher+'/livello)':''):'',
          show2.da&&show2.sv?' · ':'',
          show2.sv?'TS: '+({str:'Forza',dex:'Destrezza',con:'Costituzione',int:'Intelligenza',wis:'Saggezza',cha:'Carisma'}[show2.sv]||show2.sv):''
        ].join('')),
        !viewOnly&&BTN('Modifica manuale',()=>{dr={...show2};editing=true;renderSpellModal();},'sm ghost',{marginTop:'10px'})
      ].filter(Boolean),{display:'flex',flexDirection:'column',gap:'6px'});
    }
    const box=CARD([
      ROW([mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'12px'}},[title]),BTN('✕',closeModal,'ghost sm')],{justifyContent:'space-between',marginBottom:'10px'}),
      content
    ]);
    showModal(box);
  }
  renderSpellModal();
}

function showMagicModal(idx){
  const item=C.mi[idx];
  if(!item)return;
  // Open in edit mode if new item (no name yet)
  let editing=!item.name;
  let dr={...item};
  const rarC={comune:'var(--text)',non_comune:'var(--greenl)',raro:'var(--bluel)','molto raro':'var(--purl)',leggendario:'var(--gl)'};

  function renderMagicModal(){
    const show=editing?dr:item;
    let content;
    if(editing){
      // Build form fields - inputs don't cause re-render
      const nameI=TI(dr.name||'',v=>{dr.name=v;},'Nome oggetto magico',{width:'100%'});
      const rarS=SEL(dr.rarity||'',[['','—'],['comune','Comune'],['non_comune','Non comune'],['raro','Raro'],['molto raro','Molto raro'],['leggendario','Leggendario']],v=>{dr.rarity=v;},{width:'100%'});
      const typeI=TI(dr.type||'',v=>{dr.type=v;},'Arma, Armatura, Oggetto meraviglioso...',{width:'100%'});
      const descA=TA(dr.desc||'',v=>{dr.desc=v;},'Proprietà, effetti, cariche...',{width:'100%',minHeight:'80px'});
      // Manual checkbox - does NOT call render(), just updates dr
      const attBox=mk('span',{cls:'chkb'+(dr.requiresAttunement?' on':'')},dr.requiresAttunement?['✦']:[]);
      attBox.addEventListener('click',()=>{
        dr.requiresAttunement=!dr.requiresAttunement;
        attBox.className='chkb'+(dr.requiresAttunement?' on':'');
        attBox.textContent=dr.requiresAttunement?'✦':'';
      });

      content=DIV([
        DIV([LBL('Nome'),nameI]),
        DIV([LBL('Rarità'),rarS]),
        DIV([LBL('Tipo'),typeI]),
        ROW([attBox,mk('span',{style:{color:'var(--td)',fontSize:'12px'}},['Richiede Sintonizzazione'])],{gap:'6px',margin:'4px 0'}),
        DIV([LBL('Descrizione / Effetti'),descA]),
        ROW([
          BTN('Salva',()=>{C.mi[idx]={...dr};save();closeModal();render();},'gold'),
          BTN('Annulla',()=>{editing=false;renderMagicModal();},'')
        ],{gap:'6px',marginTop:'8px'})
      ],{display:'flex',flexDirection:'column',gap:'8px'});
    } else {
      const rarity=show.rarity||'';
      // Manual toggle - updates C directly and re-renders modal inline
      let attRow;
      if(show.requiresAttunement){
        const attBox=mk('span',{cls:'chkb'+(show.attuned?' on':'')},show.attuned?['✦']:[]);
        const attLbl=mk('span',{style:{color:'var(--td)',fontSize:'12px'}},[show.attuned?'✦ Sintonizzato':'Non sintonizzato']);
        attBox.addEventListener('click',()=>{
          C.mi[idx].attuned=!C.mi[idx].attuned;save();
          const isNowOn=C.mi[idx].attuned;
          attBox.className='chkb'+(isNowOn?' on':'');
          attBox.textContent=isNowOn?'✦':'';
          attLbl.textContent=isNowOn?'✦ Sintonizzato':'Non sintonizzato';
          // Update dot in main page without full render
          render();
        });
        attRow=ROW([attBox,attLbl],{gap:'6px'});
      } else {
        attRow=mk('div',{style:{color:'var(--td)',fontSize:'12px'}},['Nessuna sintonizzazione richiesta']);
      }

      content=DIV([
        rarity&&DIV([LBL('Rarità'),mk('span',{style:{color:rarC[rarity]||'var(--text)',fontSize:'13px',textTransform:'capitalize'}},[rarity.replace('_',' ')])]),
        show.type&&DIV([LBL('Tipo'),mk('span',{style:{color:'var(--text)',fontSize:'13px'}},[show.type])]),
        DIV([LBL('Sintonizzazione'),attRow]),
        show.desc&&DIV([LBL('Descrizione'),mk('div',{style:{color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px',lineHeight:'1.6'}},[show.desc])]),
        ROW([
          BTN('Modifica',()=>{dr={...show};editing=true;renderMagicModal();},'sm'),
          CHK(!!show.bagOfHolding,v=>{C.mi[idx].bagOfHolding=v;save();closeModal();render();}),
          mk('span',{style:{color:'var(--td)',fontSize:'12px'}},['Borsa Conservante'])
        ],{gap:'8px',marginTop:'10px',flexWrap:'wrap'})
      ].filter(Boolean),{display:'flex',flexDirection:'column',gap:'8px'});
    }
    const box=CARD([
      ROW([mk('span',{style:{color:'var(--purl)',fontFamily:'var(--ft)',fontSize:'12px'}},[(show.name||'Oggetto Magico')]),BTN('✕',closeModal,'ghost sm')],{justifyContent:'space-between',marginBottom:'10px'}),
      content
    ]);
    box.classList.add('mpur');
    showModal(box);
  }
  renderMagicModal();
}

// ══ PAGES ══

function pgMain(){
  const pb=C.prof||2;
  const S={str:sm(C.str),dex:sm(C.dex),con:sm(C.con),int:sm(C.int),wis:sm(C.wis),cha:sm(C.cha)};
  const SK=['str','dex','con','int','wis','cha'];
  const SN={str:'For',dex:'Des',con:'Cos',int:'Int',wis:'Sag',cha:'Car'};
  function skB(k){const s=C.sk[k];return(S[s.s]||0)+(s.e?pb*2:s.p?pb:0)+(Number((C.skBonus||{})[k])||0);}
  // Se è equipaggiata un'armatura reale (non "Personalizzata"), la CA base dipende dal DES
  // e va ricalcolata a ogni render — altrimenti restava quella calcolata al momento della
  // scelta dall'elenco, e un cambio di DES successivo (es. level-up) non si rifletteva più
  // in CA/Iniziativa finché non si riselezionava l'armatura o si cambiava pagina.
  if(C.equip&&C.equip.armor){
    const recalcBac=calcArmorAc(C.equip.armor,S.dex);
    if(recalcBac!==null)C.bac=recalcBac;
  }
  const acT=(C.bac||10)+(C.acm||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);

  const p=mk('div',{cls:'page'});

  // Mappa dado vita per classe
  const CLASS_HD={
    'Barbaro':'1d12','Bardo':'1d8','Chierico':'1d8','Druido':'1d8',
    'Guerriero':'1d10','Ladro':'1d8','Mago':'1d6','Warlock':'1d8',
    'Stregone':'1d6','Paladino':'1d10','Ranger':'1d10','Monaco':'1d8',
    'Artefice':'1d8','Personalizzata':'1d8',
  };
  const CLASS_LIST=Object.keys(CLASS_HD);

  // ── Sezione Classi / Multiclasse ──
  if(!C.classes)C.classes=[];
  // Calcola livello totale dalle classi se presente, altrimenti usa C.lv
  const totalLv=C.classes.length>0?C.classes.reduce((s,cl)=>s+(Number(cl.lv)||0),0):C.lv||1;
  if(C.classes.length>0&&C.lv!==totalLv){C.lv=totalLv;}

  const classCard=CARD([]);
  classCard.appendChild(ROW([
    LBL('Classe / Multiclasse',{marginBottom:'0'}),
    BTN('+ Classe',()=>{
      const newCls={name:'Guerriero',sub:'',lv:1,hdType:'1d10',hdUsed:0};
      // Se è la prima classe, migra i dati esistenti
      if(C.classes.length===0&&C.cls){
        const matchedCls=CLASS_LIST.find(cn=>cn.toLowerCase()===C.cls.toLowerCase());
        newCls.name=matchedCls||'Personalizzata';
        if(!matchedCls)newCls.customName=C.cls;
        newCls.sub=C.sub||'';newCls.lv=C.lv||1;
        newCls.hdType=CLASS_HD[newCls.name]||C.hdType||'1d8';
      }
      C.classes.push(newCls);
      if(newCls.name==='Druido')C.showWildshape=true;
      save();render();
    },'sm gold')
  ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}));

  if(C.classes.length===0){
    // Modalità singola classe (legacy)
    classCard.appendChild(GRID([
      DIV([LBL('Classe'),(()=>{
        const clsInp=TI(C.cls||'',v=>{
          const oldCls=(C.cls||'').toLowerCase().trim();
          const newCls=v.toLowerCase().trim();
          // Se il nome classe viene rimosso o cambiato, elimina i features taggati con la vecchia classe
          if(oldCls && oldCls!==newCls && C.classFeatures){
            C.classFeatures=C.classFeatures.filter(f=>{
              const ftag=(f.tag||'').toLowerCase().trim();
              return !ftag || ftag!==oldCls;
            });
          }
          // Disattiva Forma Selvatica se si rimuove Druido in modalità singola classe
          if(oldCls==='druido' && newCls!=='druido' && (!C.classes||C.classes.length===0)){
            C.showWildshape=false;C.wsUses={cur:2,max:2};
          }
          if(newCls==='druido')C.showWildshape=true;
          C.cls=v;save();
        },'',{fontSize:'12px'});
        return clsInp;
      })()]),
      DIV([LBL('Livello'),NI(C.lv,v=>{C.lv=Math.max(1,Math.min(20,v));if(!C.profManual)C.prof=profByLevel(C.lv);save();render();},1,20,{width:'100%'})]),
      DIV([LBL('Sottoclasse'),TI(C.sub||'',v=>{C.sub=v;save();},'',{fontSize:'12px'})]),
    ],'1fr 1fr 1fr',4));
  } else {
    // Modalità multiclasse
    C.classes.forEach((cl,ci)=>{
      const row=mk('div',{cls:'cls-riga',style:{display:'flex',alignItems:'center',gap:'6px',padding:'6px 0',borderBottom:'1px solid rgba(90,62,27,0.2)'}});
      // Tendina classe
      const clsSel=mk('select',{cls:'cls-sel',style:{flex:'1',fontSize:'12px',fontFamily:'var(--ft)',color:'var(--gl)',background:'var(--card)',border:'none',borderBottom:'1px solid var(--border)',outline:'none',minWidth:0}});
      CLASS_LIST.forEach(cn=>{const o=mk('option',{value:cn},[cn]);if(cl.name===cn)o.selected=true;clsSel.appendChild(o);});
      clsSel.addEventListener('change',ev=>{
        const oldName=(C.classes[ci].customName||C.classes[ci].name||'').toLowerCase().trim();
        const newName=ev.target.value.toLowerCase().trim();
        if(oldName && oldName!==newName && C.classFeatures){
          C.classFeatures=C.classFeatures.filter(f=>{
            const ftag=(f.tag||'').toLowerCase().trim();
            return !ftag || ftag!==oldName;
          });
        }
        const prevName=(C.classes[ci].customName||C.classes[ci].name||'').toLowerCase().trim();
        C.classes[ci].name=ev.target.value;
        C.classes[ci].hdType=CLASS_HD[ev.target.value]||'1d8';
        if(ci===0){C.cls=ev.target.value;}
        if(ev.target.value==='Druido'){C.showWildshape=true;}
        else if(prevName==='druido'){
          // Controllare se altri slot hanno ancora Druido
          const stillHas=C.classes.some(c=>(c.name||'').toLowerCase()==='druido'||(c.customName||'').toLowerCase()==='druido');
          if(!stillHas){C.showWildshape=false;C.wsUses={cur:2,max:2};}
        }
        save();render();
      });
      row.appendChild(clsSel);
      // Campo nome personalizzato (solo se Personalizzata)
      if(cl.name==='Personalizzata'||(!CLASS_LIST.includes(cl.name)&&cl.name)){
        const custInp=mk('input',{type:'text',value:cl.customName||cl.name||'',placeholder:'Nome classe...',style:{width:'80px',fontSize:'11px',color:'var(--gl)',background:'transparent',border:'none',borderBottom:'1px solid rgba(90,62,27,0.4)',outline:'none'}});
        custInp.addEventListener('change',ev=>{C.classes[ci].customName=ev.target.value;if(ci===0)C.cls=ev.target.value;save();});
        row.appendChild(custInp);
      }
      // Sottoclasse
      const subInp=mk('input',{cls:'cls-sub',type:'text',value:cl.sub||'',placeholder:'Sottoclasse',style:{width:'80px',fontSize:'11px',color:'var(--td)',background:'transparent',border:'none',borderBottom:'1px solid rgba(90,62,27,0.3)',outline:'none'}});
      subInp.addEventListener('change',ev=>{C.classes[ci].sub=ev.target.value;if(ci===0)C.sub=ev.target.value;save();});
      row.appendChild(subInp);
      // Livello
      const lvInp=mk('input',{type:'number',value:String(cl.lv||1),min:'1',max:'20',style:{width:'40px',textAlign:'center',fontSize:'13px',color:'var(--text)',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',padding:'2px 4px',outline:'none'}});
      lvInp.addEventListener('change',ev=>{
        const newLv=Math.max(1,Math.min(20,Number(ev.target.value)||1));
        C.classes[ci].lv=newLv;
        const tot=C.classes.reduce((s,c)=>s+(Number(c.lv)||0),0);
        C.lv=tot;
        if(!C.profManual)C.prof=profByLevel(C.lv);
        save();render();
      });
      row.appendChild(mk('span',{style:{color:'var(--tk)',fontSize:'11px',flexShrink:0}},['Lv']));
      row.appendChild(lvInp);
      // Dado vita auto
      const hdSel=SEL(cl.hdType||'1d8',[['1d6','1d6'],['1d8','1d8'],['1d10','1d10'],['1d12','1d12']],v=>{C.classes[ci].hdType=v;save();},{fontSize:'11px',width:'54px'});
      row.appendChild(hdSel);
      // Elimina
      row.appendChild(BTN('✕',()=>{
        const removedName=(cl.customName||cl.name||'').toLowerCase().trim();
        C.classes.splice(ci,1);
        // Rimuovi i privilegi di classe con tag corrispondente alla classe rimossa
        if(removedName && C.classFeatures){
          C.classFeatures=C.classFeatures.filter(f=>{
            const ftag=(f.tag||'').toLowerCase().trim();
            return !ftag || ftag!==removedName;
          });
        }
        // Disattiva Forma Selvatica se non ci sono più Druidi
        const stillHasDruido=C.classes.some(c=>(c.name||'').toLowerCase()==='druido'||(c.customName||'').toLowerCase()==='druido');
        if(!stillHasDruido && removedName==='druido'){C.showWildshape=false;C.wsUses={cur:2,max:2};}
        if(C.classes.length===0){C.lv=1;}else{C.lv=C.classes.reduce((s,c)=>s+(Number(c.lv)||0),0);}
        if(!C.profManual)C.prof=profByLevel(C.lv);
        save();render();
      },'ghost sm'));
      classCard.appendChild(row);
    });
    classCard.appendChild(mk('div',{style:{display:'flex',justifyContent:'flex-end',marginTop:'6px',gap:'8px',alignItems:'center'}},[ mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['Livello Totale:']), mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'16px'}},[String(totalLv)]) ]));
  }

  const hCard=CARD([
    TI(C.name||'',v=>{C.name=v;save();document.getElementById('hn').textContent=v||'Nuovo Personaggio';},'Nome Personaggio',{fontSize:'16px',fontFamily:'var(--ft)',color:'var(--gl)',background:'transparent',border:'none',borderBottom:'1px solid var(--border)',borderRadius:'0',marginBottom:'12px',width:'100%'}),
    classCard,
    mk('div',{style:{height:'10px'}}),
    GRID([
      DIV([LBL('Razza'),TI(C.race||'',v=>{C.race=v;save();},'',{fontSize:'12px'})]),
      DIV([LBL('Background'),TI(C.bg||'',v=>{C.bg=v;save();},'',{fontSize:'12px'})]),
      DIV([LBL('Allineamento'),TI(C.align||'',v=>{C.align=v;save();},'',{fontSize:'12px'})]),
    ],'1fr 1fr 1fr',4),
    ROW([
      DIV([LBL('XP'),(()=>{
        const i=mk('input',{type:'text',value:String(C.xp||0),style:{width:'100%'}});
        i.addEventListener('change',ev=>{C.xp=Number(ev.target.value)||0;save();render();});
        return i;
      })()],{style:{flex:'1'}}),
      DIV([LBL('Comp.'),(()=>{const i=mk('input',{type:'text',value:String(C.prof||2),style:{width:'100%'}});i.addEventListener('change',ev=>{C.prof=Number(ev.target.value)||2;save();});return i;})()],{style:{flex:'1'}}),
      DIV([LBL('Vel.'),(()=>{const i=mk('input',{type:'text',value:String(C.spd||30),style:{width:'100%'}});i.addEventListener('change',ev=>{C.spd=Number(ev.target.value)||30;save();});return i;})()],{style:{flex:'1'}}),
      BTN('⚄',showDiceModal,'gold',{padding:'5px 10px'})
    ],{marginTop:'6px',alignItems:'flex-end'})
  ]);
  p.appendChild(hCard);

  // ── Tracker XP (se attivato) ──
  if(C.showXpTracker){
    const XP_TABLE=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
    const currentLv=Math.min(20,C.lv||1);
    const xpCurrent=C.xp||0;
    const xpForThisLv=XP_TABLE[currentLv-1]||0;
    const xpForNextLv=XP_TABLE[currentLv]||XP_TABLE[19];
    const xpInLevel=xpCurrent-xpForThisLv;
    const xpNeeded=xpForNextLv-xpForThisLv;
    const pct=currentLv>=20?1:Math.min(1,Math.max(0,xpInLevel/xpNeeded));
    const barColor=pct>=1?'var(--gl)':'var(--gold)';
    const xpCard=CARD([
      ROW([
        mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'11px',letterSpacing:'1px'}},['PROGRESSIONE XP']),
        currentLv<20?mk('span',{style:{color:'var(--td)',fontSize:'11px'}},[xpInLevel+' / '+xpNeeded+' XP (prossimo: '+xpForNextLv+')']):mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'11px'}},['LIVELLO MASSIMO'])
      ],{justifyContent:'space-between',alignItems:'center',marginBottom:'6px'}),
      mk('div',{style:{height:'8px',background:'var(--border)',borderRadius:'4px',overflow:'hidden'}},[
        mk('div',{style:{height:'100%',width:(pct*100).toFixed(1)+'%',background:barColor,borderRadius:'4px',transition:'width 0.4s'}})
      ]),
      ROW([
        mk('span',{style:{color:'var(--tk)',fontSize:'10px'}},['Lv '+currentLv]),
        currentLv<20?mk('span',{style:{color:'var(--tk)',fontSize:'10px'}},['Lv '+(currentLv+1)]):mk('span',{},['']),
      ],{justifyContent:'space-between',marginTop:'2px'})
    ]);
    p.appendChild(xpCard);
  }

  // Caratteristiche — solo input testo, niente +/-
  const statsGrid=GRID(SK.map(k=>{
    const modDiv=mk('div',{style:{fontSize:'24px',color:'var(--gl)',fontFamily:'var(--ft)',cursor:'pointer',lineHeight:'1',textAlign:'center'}},[fm(S[k])]);
    const inp=mk('input',{type:'text',value:String(C[k]),style:{width:'100%',fontSize:'12px',marginTop:'2px',textAlign:'center'}});
    inp.addEventListener('change',ev=>{C[k]=Math.max(1,Math.min(30,Number(ev.target.value)||10));save();render();});
    modDiv.addEventListener('click',()=>showRoll('1d20'+fm(sm(C[k])),SN[k]));
    const card=CARD([LBL(SN[k]),modDiv,inp],{textAlign:'center',padding:'8px'});
    return card;
  }),'repeat(3,1fr)',6);
  p.appendChild(statsGrid);

  // PF con cap
  function makePfCard(){
    const hpCol=C.hp<=0?'var(--rl)':C.hp<(C.maxHp*.5)?'#e8a030':'var(--greenl)';
    const hpGrid=GRID([
      CARD([LBL('PF Max'),(()=>{
        const i=mk('input',{type:'text',value:String(Math.max(0,C.maxHp||0)),style:{width:'100%',fontSize:'18px',textAlign:'center',color:'var(--text)'}});
        i.addEventListener('change',ev=>{C.maxHp=Math.max(0,Number(ev.target.value)||0);if(C.hp>C.maxHp)C.hp=C.maxHp;save();render();});
        return i;
      })()],{textAlign:'center',padding:'8px'}),
      CARD([LBL('PF Attuali'),(()=>{
        const i=mk('input',{type:'text',value:String(C.hp||0),style:{width:'100%',fontSize:'18px',textAlign:'center',color:hpCol}});
        i.addEventListener('change',ev=>{C.hp=Math.min(C.maxHp||0,Math.max(-999,Number(ev.target.value)||0));i.style.color=C.hp<=0?'var(--rl)':C.hp<(C.maxHp*.5)?'#e8a030':'var(--greenl)';save();});
        return i;
      })()],{textAlign:'center',padding:'8px'}),
      CARD([LBL('PF Temp.'),(()=>{
        const i=mk('input',{type:'text',value:String(C.thp||0),style:{width:'100%',fontSize:'18px',textAlign:'center',color:'var(--bluel)'}});
        i.addEventListener('change',ev=>{C.thp=Math.max(0,Number(ev.target.value)||0);save();});
        return i;
      })()],{textAlign:'center',padding:'8px'}),
    ],'1fr 1fr 1fr',6);
    return hpGrid;
  }
  p.appendChild(makePfCard());

  // ── Equipaggiamento (armatura + scudo → aggiorna CA base) ──
  if(!C.equip)C.equip={armor:'',shield:false};
  (()=>{
    const equipCard=CARD([]);
    equipCard.appendChild(LBL('Equipaggiato'));

    // Selettore armatura
    const armRow=ROW([
      mk('span',{style:{color:'var(--td)',fontSize:'12px',flexShrink:0,minWidth:'64px'}},['Armatura:']),
      (()=>{
        const sel=mk('select',{style:{flex:'1',background:'var(--card)',border:'1px solid var(--border)',color:'var(--text)',borderRadius:'var(--r)',padding:'4px 6px',fontSize:'13px'}});
        sel.appendChild(mk('option',{value:''},'Nessuna / Personalizzata'));
        ARMOR_DB.forEach(a=>{
          const o=mk('option',{value:a.name},[a.name+' (CA '+(a.type==='light'?a.ca+'+DES':a.type==='medium'?a.ca+'+DES≤2':a.type==='mage'?a.ca+'+DES':String(a.ca))+')']);
          if((C.equip.armor||'')===a.name)o.selected=true;
          sel.appendChild(o);
        });
        sel.addEventListener('change',ev=>{
          C.equip.armor=ev.target.value;
          if(ev.target.value){
            const newBac=calcArmorAc(ev.target.value,S.dex);
            if(newBac!==null){C.bac=newBac;}
          }
          save();render();
        });
        return sel;
      })()
    ],{gap:'8px',alignItems:'center',marginTop:'6px'});
    equipCard.appendChild(armRow);

    // Scudo
    const shieldRow=ROW([
      mk('span',{style:{color:'var(--td)',fontSize:'12px',flexShrink:0,minWidth:'64px'}},['Scudo:']),
      (()=>{
        const chk=CHK(!!C.equip.shield,v=>{
          C.equip.shield=v;
          // Aggiorna/rimuovi il modificatore scudo in acm
          const shieldIdx=(C.acm||[]).findIndex(m=>m._shieldAuto);
          if(v){
            if(shieldIdx<0){
              if(!C.acm)C.acm=[];
              C.acm.push({n:'Scudo',v:2,on:true,_shieldAuto:true});
            } else {C.acm[shieldIdx].on=true;}
          } else {
            if(shieldIdx>=0)C.acm[shieldIdx].on=false;
          }
          save();render();
        });
        return chk;
      })(),
      mk('span',{style:{color:'var(--td)',fontSize:'12px'}},['(+2 CA automatico)']),
    ],{gap:'8px',alignItems:'center',marginTop:'6px'});
    equipCard.appendChild(shieldRow);

    if(C.equip.armor){
      const arm=ARMOR_DB.find(a=>a.name===C.equip.armor);
      if(arm){
        const info=arm.type==='light'?'Leggera · CA '+arm.ca+'+DES':
          arm.type==='medium'?'Media · CA '+arm.ca+'+DES (max +2)':
          arm.type==='heavy'?'Pesante · CA '+arm.ca+' fisso':
          arm.type==='mage'?'Magia · CA '+arm.ca+'+DES':'CA '+arm.ca;
        const stealth=arm.stealth?'  ·  Svantaggio Furtività':'';
        equipCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'11px',marginTop:'4px',fontFamily:'var(--fb)'}},[info+stealth]));
      }
    }
    p.appendChild(equipCard);
  })();

  // CA
  const caCard=CARD([ROW([
    DIV([LBL('CA'),mk('div',{id:'ac-total',style:{fontSize:'26px',color:'var(--gl)',fontFamily:'var(--ft)',textAlign:'center'}},[String(acT)]),LBL('Base',{marginTop:'2px'}),(()=>{const i=mk('input',{type:'text',value:String(C.bac||10),style:{width:'100%',textAlign:'center'}});i.addEventListener('change',ev=>{C.bac=Number(ev.target.value)||10;const t=(C.bac||10)+(C.acm||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);const el=document.getElementById('ac-total');if(el)el.textContent=String(t);save();});return i;})()],{style:{textAlign:'center',minWidth:'65px'}}),
    DIV([
      ROW([LBL('Mod CA'),BTN('+',()=>{C.acm.push({n:'Scudo',v:2,on:false});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'}),
      ...(C.acm||[]).map((m,i)=>{
        const calcAc=()=>{const t=(C.bac||10)+(C.acm||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);const el=document.getElementById('ac-total');if(el)el.textContent=String(t);};
        const acvInp=mk('input',{type:'number',value:String(m.v||0),style:{width:'56px',textAlign:'center',padding:'6px 4px',border:'1px solid var(--border)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--text)',fontSize:'15px',boxSizing:'border-box',flexShrink:'0'}});
        acvInp.addEventListener('input',ev=>{C.acm[i].v=Number(ev.target.value)||0;save();calcAc();});
        const wrap=mk('div',{style:{marginTop:'6px'}});
        wrap.appendChild(TI(m.n||'',v=>{C.acm[i].n=v;save();},'Nome modificatore',{width:'100%',fontSize:'14px',marginBottom:'4px',display:'block'}));
        wrap.appendChild(ROW([
          CHK(!!m.on,v=>{C.acm[i].on=v;save();calcAc();}),
          mk('span',{style:{color:'var(--td)',fontSize:'12px',flex:'1'}},['Valore:']),
          acvInp,
          BTN('✕',()=>{C.acm.splice(i,1);save();render();},'ghost sm')
        ],{gap:'6px',alignItems:'center'}));
        return wrap;
      })
    ],{style:{flex:'1',marginLeft:'10px'}})
  ],{alignItems:'flex-start'})]);
  p.appendChild(caCard);

  // Init / Passive / Darkvision
  const initGrid=GRID([
    CARD([LBL('Iniziativa'),DIV([fm(S.dex+(C.featInitBonus||0))],{style:{fontSize:'20px',color:'var(--gold)',fontFamily:'var(--ft)',cursor:'pointer',textAlign:'center'}})],{textAlign:'center',padding:'8px'}),
    CARD([LBL('Scurovisione'),(()=>{const i=mk('input',{type:'text',value:String(C.dkv||0),style:{width:'100%',textAlign:'center'}});i.addEventListener('change',ev=>{C.dkv=Number(ev.target.value)||0;save();});return i;})()],{textAlign:'center',padding:'8px'}),
  ],'1fr 1fr',6);
  initGrid.children[0].querySelector('div div').addEventListener('click',()=>showRoll('1d20'+fm(S.dex+(C.featInitBonus||0)),'Iniziativa'));
  p.appendChild(initGrid);

  // Abilità Passive
  const passiveGrid=GRID([
    CARD([(()=>{
      if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};
      const bonus=C.passBonus['perc']||0;
      const featB=(C.featPassBonus||{}).perc||0;
      const total=10+skB('percezione')+bonus+featB;
      const wrap=mk('div',{style:{textAlign:'center',padding:'6px'}});
      wrap.appendChild(LBL('Perc. Passiva'));
      wrap.appendChild(mk('div',{style:{fontSize:'20px',color:'var(--gold)',fontFamily:'var(--ft)',lineHeight:'1.1',marginBottom:'2px'}},[String(total)]));
      const bonInp=mk('input',{type:'number',value:String(bonus),style:{width:'48px',textAlign:'center',fontSize:'11px',padding:'2px',border:'1px solid var(--bluel)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--bluel)',boxSizing:'border-box'},placeholder:'+0',title:'Bonus extra (es. Observant +5)'});
      bonInp.addEventListener('change',ev=>{if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};C.passBonus['perc']=Number(ev.target.value)||0;save();render();});
      wrap.appendChild(bonInp);
      return wrap;
    })()],{textAlign:'center',padding:'6px'}),
    CARD([(()=>{
      if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};
      const bonus=C.passBonus['intu']||0;
      const featB=(C.featPassBonus||{}).intu||0;
      const total=10+skB('intuizione')+bonus+featB;
      const wrap=mk('div',{style:{textAlign:'center',padding:'6px'}});
      wrap.appendChild(LBL('Intuiz. Passiva'));
      wrap.appendChild(mk('div',{style:{fontSize:'20px',color:'var(--gold)',fontFamily:'var(--ft)',lineHeight:'1.1',marginBottom:'2px'}},[String(total)]));
      const bonInp=mk('input',{type:'number',value:String(bonus),style:{width:'48px',textAlign:'center',fontSize:'11px',padding:'2px',border:'1px solid var(--bluel)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--bluel)',boxSizing:'border-box'},placeholder:'+0',title:'Bonus extra (es. Observant +5)'});
      bonInp.addEventListener('change',ev=>{if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};C.passBonus['intu']=Number(ev.target.value)||0;save();render();});
      wrap.appendChild(bonInp);
      return wrap;
    })()],{textAlign:'center',padding:'6px'}),
    CARD([(()=>{
      if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};
      const bonus=C.passBonus['indag']||0;
      const featB=(C.featPassBonus||{}).indag||0;
      const total=10+skB('indagare')+bonus+featB;
      const wrap=mk('div',{style:{textAlign:'center',padding:'6px'}});
      wrap.appendChild(LBL('Indag. Passivo'));
      wrap.appendChild(mk('div',{style:{fontSize:'20px',color:'var(--gold)',fontFamily:'var(--ft)',lineHeight:'1.1',marginBottom:'2px'}},[String(total)]));
      const bonInp=mk('input',{type:'number',value:String(bonus),style:{width:'48px',textAlign:'center',fontSize:'11px',padding:'2px',border:'1px solid var(--bluel)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--bluel)',boxSizing:'border-box'},placeholder:'+0',title:'Bonus extra (es. Observant +5)'});
      bonInp.addEventListener('change',ev=>{if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};C.passBonus['indag']=Number(ev.target.value)||0;save();render();});
      wrap.appendChild(bonInp);
      return wrap;
    })()],{textAlign:'center',padding:'6px'}),
  ],'1fr 1fr 1fr',6,{marginTop:'8px'});
  p.appendChild(passiveGrid);

  // Ispirazione — solo input, niente spinner
  const insRow=ROW([LBL('Ispirazione',{marginBottom:'0'}),
    DIV(Array.from({length:C.maxIns||1}).map((_,i)=>{
      const d=mk('div',{cls:'ic2'+(i<(C.ins||0)?' on':'')});
      if(i<(C.ins||0))d.textContent='✦';
      d.addEventListener('click',()=>{C.ins=(C.ins||0)>i?i:i+1;save();render();});
      return d;
    }),{display:'flex',gap:'4px'}),
    mk('span',{style:{color:'var(--td)',fontSize:'10px'}},['max']),
    (()=>{const i=mk('input',{type:'text',value:String(C.maxIns||1),style:{width:'36px',textAlign:'center'}});i.addEventListener('change',ev=>{C.maxIns=Math.max(1,Number(ev.target.value)||1);save();render();});return i;})()
  ]);
  p.appendChild(CARD([insRow]));

  // Tiri morte
  const dmCard=CARD([LBL('Tiri Salvezza Morte'),
    ROW([
      DIV([LBL('Successi',{color:'var(--greenl)'}),DIV([0,1,2].map(i=>{const d=mk('div',{cls:'dc'+(i<(C.ds||0)?' on':'')});d.addEventListener('click',()=>{C.ds=(C.ds||0)>i?i:i+1;save();render();});return d;}),{display:'flex',gap:'4px'})]),
      DIV([LBL('Fallimenti',{color:'var(--rl)'}),DIV([0,1,2].map(i=>{const d=mk('div',{cls:'dc f'+(i<(C.df||0)?' on':'')});d.addEventListener('click',()=>{C.df=(C.df||0)>i?i:i+1;save();render();});return d;}),{display:'flex',gap:'4px'})])
    ],{gap:'12px',marginTop:'4px'})
  ]);
  p.appendChild(dmCard);

  // Dado vita — multiclasse o singola classe
  const hdCard=CARD([]);
  hdCard.appendChild(LBL('Dadi Vita'));

  if(C.classes&&C.classes.length>0){
    // Multiclasse: una riga per classe
    C.classes.forEach((cl,ci)=>{
      const hdUsed=Number(cl.hdUsed)||0;
      const hdMax=Number(cl.lv)||1;
      const hdAvail=Math.max(0,hdMax-hdUsed);
      const clRow=ROW([
        mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'12px',flex:'1',minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},[cl.customName||cl.name||'Classe '+(ci+1)]),
        mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'12px',flexShrink:0}},[String(hdAvail)+'/'+String(hdMax)]),
        mk('span',{style:{color:'var(--td)',fontSize:'11px',flexShrink:0}},[cl.hdType||'1d8']),
        BTN('Usa',()=>{
          if(hdUsed>=hdMax)return;
          const cm=sm(C.con);const r=roll((cl.hdType||'1d8')+(cm>=0?'+'+cm:String(cm)));
          C.hp=Math.min(C.maxHp||0,(C.hp||0)+Math.max(1,r.t));
          C.classes[ci].hdUsed=(C.classes[ci].hdUsed||0)+1;save();render();
        },'gold sm',{style:{fontSize:'10px',padding:'2px 8px'}}),
      ],{gap:'6px',marginTop:'5px',alignItems:'center'});
      hdCard.appendChild(clRow);
    });
    // Riepilogo totale
    const totAvail=C.classes.reduce((s,cl)=>s+Math.max(0,(Number(cl.lv)||1)-(Number(cl.hdUsed)||0)),0);
    const totMax=C.classes.reduce((s,cl)=>s+(Number(cl.lv)||1),0);
    hdCard.appendChild(ROW([
      mk('span',{style:{color:'var(--td)',fontSize:'10px',flex:'1'}},['Totale disponibili:']),
      mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'13px'}},[String(totAvail)+'/'+String(totMax)]),
    ],{marginTop:'6px',justifyContent:'space-between'}));
  } else {
    // Singola classe
    const hdUsed=Number(C.hdUsed)||0;
    const hdMax=C.lv||1;
    const hdAvail=Math.max(0,hdMax-hdUsed);
    hdCard.appendChild(ROW([
      mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'13px'}},[String(hdAvail)+'/'+String(hdMax)]),
      SEL(C.hdType||'1d8',[['1d6','1d6'],['1d8','1d8'],['1d10','1d10'],['1d12','1d12']],v=>{C.hdType=v;save();render();},{fontSize:'12px',width:'70px'}),
    ],{gap:'8px',marginBottom:'8px',alignItems:'center'}));
    hdCard.appendChild(BTN('Usa Dado',()=>{
      if(hdUsed>=hdMax)return;
      const cm=sm(C.con);const r=roll((C.hdType||'1d8')+(cm>=0?'+'+cm:String(cm)));
      C.hp=Math.min(C.maxHp||0,(C.hp||0)+Math.max(1,r.t));
      C.hdUsed=(C.hdUsed||0)+1;save();render();
    },'gold sm'));
  }

  hdCard.appendChild(ROW([
    BTN('Riposo Breve',()=>{
      if(C.classes&&C.classes.length>0){
        C.classes.forEach((_,ci)=>{const toR=Math.ceil((Number(C.classes[ci].lv)||1)/2);C.classes[ci].hdUsed=Math.max(0,(Number(C.classes[ci].hdUsed)||0)-toR);});
      } else {C.hdUsed=Math.max(0,(C.hdUsed||0)-Math.ceil((C.lv||1)/2));}
      rechargeResources('short');
      if(C.pactMagic)C.pactMagic.u=0;
      if(C.wsUses){C.wsUses.cur=C.wsUses.max||2;} // Riposo Breve recupera usi Forma Selvatica
      save();render();
    },'sm',{style:{flex:'1',borderColor:'var(--bluel)',color:'var(--bluel)'}}),
    BTN('Riposo Lungo',()=>{
      C.hp=C.maxHp||0;C.thp=0;C.ds=0;C.df=0;
      if(C.classes&&C.classes.length>0){
        C.classes.forEach((_,ci)=>{const toR=Math.max(1,Math.floor((Number(C.classes[ci].lv)||1)/2));C.classes[ci].hdUsed=Math.max(0,(Number(C.classes[ci].hdUsed)||0)-toR);});
      } else {C.hdUsed=Math.max(0,(C.hdUsed||0)-Math.max(1,Math.floor((C.lv||1)/2)));}
      for(let l=1;l<=9;l++){if(C.ss[l])C.ss[l].u=0;}
      C.exhaustion=Math.max(0,(C.exhaustion||0)-1);
      rechargeResources('long');
      if(C.pactMagic)C.pactMagic.u=0;
      if(C.wsUses){C.wsUses.cur=C.wsUses.max||2;}
      save();render();
    },'sm',{style:{flex:'1',borderColor:'var(--greenl)',color:'var(--greenl)'}})
  ],{gap:'6px',marginTop:'8px',flexWrap:'wrap'}));
  p.appendChild(hdCard);

  // Slot Patto Warlock spostati in pgSpells e pgCombat

  // Esaurimento
  const exLevels2014=[
    'Nessun effetto',
    'Svantaggio alle prove di caratteristica',
    'Velocità dimezzata',
    'Svantaggio a tiri per colpire e TS',
    'Velocità massima 5 piedi',
    'Svantaggio a tiri per colpire, TS e prove',
    'Morte'
  ];
  const exLevels2024=[
    'Nessun effetto',
    '-2 a d20 test',
    '-4 a d20 test',
    '-6 a d20 test, velocità dimezzata',
    '-8 a d20 test',
    '-10 a d20 test, velocità 5 piedi',
    'Morte'
  ];
  const exEd=C.exhaustionEdition||'2014';
  const exLvl=C.exhaustion||0;
  const exDesc=(exEd==='2014'?exLevels2014:exLevels2024)[exLvl]||'';
  const exCard=CARD([
    ROW([
      LBL('Esaurimento',{marginBottom:'0'}),
      ROW([
        mk('button',{cls:'sm ghost',style:{padding:'2px 8px',fontSize:'11px'}},[' 2014 ']),
        mk('button',{cls:'sm ghost',style:{padding:'2px 8px',fontSize:'11px'}},[' 2024 '])
      ],{gap:'4px'})
    ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}),
    ROW([
      BTN('▼',()=>{C.exhaustion=Math.max(0,(C.exhaustion||0)-1);save();render();},'ghost sm'),
      mk('div',{style:{flex:'1',textAlign:'center'}},[ mk('span',{style:{color:exLvl===0?'var(--greenl)':exLvl>=5?'var(--rl)':'#e8a030',fontFamily:'var(--ft)',fontSize:'18px'}},[String(exLvl)]),mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['/ 5']) ]),
      BTN('▲',()=>{C.exhaustion=Math.min(5,(C.exhaustion||0)+1);save();render();},'ghost sm'),
    ],{marginBottom:'6px'}),
    mk('div',{style:{color:'var(--td)',fontSize:'12px',fontFamily:'var(--fb)',textAlign:'center',fontStyle:'italic'}},[exDesc])
  ]);
  // Bottoni edizione esaurimento
  const exBtns=exCard.querySelectorAll('button');
  if(exBtns[0]){exBtns[0].className='sm'+(exEd==='2014'?' gold':'');exBtns[0].addEventListener('click',()=>{C.exhaustionEdition='2014';save();render();});}
  if(exBtns[1]){exBtns[1].className='sm'+(exEd==='2024'?' gold':'');exBtns[1].addEventListener('click',()=>{C.exhaustionEdition='2024';save();render();});}
  p.appendChild(exCard);

  // ── Auto-gestione risorse con dado scalabile (Ispirazione Bardica, Dadi Superiorità) ──
  // classLv: livello SPECIFICO nella classe (non il totale del personaggio)
  function ensureScalingResource(key, name, classLv, dieByLevel, maxByLevel){
    if(!C.res)C.res=[];
    const die=dieByLevel(classLv);
    let r=C.res.find(rr=>rr._scalingKey===key);
    if(!r){
      const initialMax=maxByLevel?maxByLevel(classLv):1;
      r={n:name,max:initialMax,cur:initialMax,recharge:'long',die:die,_scalingKey:key,auto:true};
      C.res.push(r);
    } else {
      r.die=die; // aggiorna il dado in base al livello di classe corrente
      r.max=maxByLevel?maxByLevel(classLv):r.max;
      if(r.cur>r.max)r.cur=r.max;
      if(!r.n)r.n=name;
    }
  }
  const SM_cha=sm(C.cha);
  // getClassLevel è ora globale
  const bardLv=getClassLevel('Bardo');
  const isBardo=bardLv>0;
  // Cerca la classe Guerriero (in qualunque posizione nel multiclasse) e legge la SUA sottoclasse
  function normalizeSubclass(s){return (s||'').toLowerCase().trim().replace(/\s+/g,' ');}
  const fighterClassObj=(C.classes&&C.classes.length>0)?C.classes.find(cl=>cl.name==='Guerriero'):null;
  const fighterSub=fighterClassObj?normalizeSubclass(fighterClassObj.sub):((C.cls||'').toLowerCase()==='guerriero'?normalizeSubclass(C.sub):'');
  const fighterLv=getClassLevel('Guerriero');
  const isBattleMaster=!!fighterSub && (
    fighterSub.includes('battle master')||fighterSub.includes('battlemaster')||
    fighterSub.includes('maestro di battaglia')||fighterSub.includes('maestro battaglia')
  );
  if(isBardo){
    ensureScalingResource('bardic','Ispirazione Bardica',bardLv,lv=>lv>=15?'1d12':lv>=10?'1d10':lv>=5?'1d8':'1d6',lv=>Math.max(1,SM_cha));
  }
  if(isBattleMaster){
    ensureScalingResource('superiority','Dadi Superiorità',fighterLv,lv=>lv>=18?'1d12':lv>=10?'1d10':'1d8',lv=>lv>=15?6:lv>=7?5:4);
  }

  // ── Edizione corrente ──
  const ed=C.baseEdition||'2014';

  // helper generico per aggiornare/creare una risorsa auto
  function upsertRes(key,name,maxVal,recharge,die){
    if(!C.res)C.res=[];
    let r=C.res.find(rr=>rr._scalingKey===key);
    if(!r){
      r={n:name,max:maxVal,cur:maxVal,recharge:recharge,die:die||'',_scalingKey:key,auto:true};
      C.res.push(r);
    } else {
      // aggiorna max/dado ma rispetta eventuali modifiche manuali al nome
      const oldMax=r.max||0;
      r.max=maxVal;
      r.die=die||r.die||'';
      // Se il max aumenta e cur era uguale al vecchio max (risorsa piena),
      // aggiorna cur al nuovo max (risorsa ancora piena dopo level-up)
      if(maxVal>oldMax && r.cur>=oldMax)r.cur=maxVal;
      if(r.cur>r.max)r.cur=r.max;
      if(!r.n)r.n=name;
    }
  }

  // ── Stregone: Punti Stregoneria ──
  // 2014: 0 al lv1, poi = livello dal lv2
  // 2024: = livello dal lv1 (in pratica identico perché al lv1 non esistono opzioni da comprare)
  // Entrambe le edizioni: max = livello classe
  const sorcLv=getClassLevel('Stregone');
  if(sorcLv>0){
    const sorcMax=sorcLv; // uguale in entrambe le edizioni
    upsertRes('sorcery','Punti Stregoneria',sorcMax,'long','');
  }

  // ── Chierico: Channel Divinity ──
  // [2014] 1 uso lv2-5 | 2 usi lv6-17 | 3 usi lv18+ — ricarica Riposo Breve O Lungo
  // [2024] 2 usi lv2-5 | 3 usi lv6-17 | 4 usi lv18+ — ricarica 1 uso Riposo Breve, tutti Riposo Lungo
  // Nota: CD si ottiene al lv2 in entrambe le edizioni
  const chiericoLv=getClassLevel('Chierico');
  if(chiericoLv>=2){
    let cdcMax;
    if(ed==='2024'){
      cdcMax=chiericoLv>=18?4:chiericoLv>=6?3:2;
    } else {
      cdcMax=chiericoLv>=18?3:chiericoLv>=6?2:1;
    }
    upsertRes('channel_cleric','Channel Divinity (Chierico)',cdcMax,'short','');
  }

  // ── Paladino: Channel Divinity ──
  // [2014] 1 uso sempre (lv1-20) — ricarica Riposo Breve O Lungo
  // [2024] 2 usi lv3+ | 3 usi lv11+ — ricarica 1 uso Riposo Breve, tutti Riposo Lungo
  // Nota: CD si ottiene al lv3 in entrambe le edizioni
  const paladinoLv=getClassLevel('Paladino');
  if(paladinoLv>=3){
    let cdpMax;
    if(ed==='2024'){
      cdpMax=paladinoLv>=11?3:2;
    } else {
      cdpMax=1; // 2014: sempre 1 uso
    }
    upsertRes('channel_paladin','Channel Divinity (Paladino)',cdpMax,'short','');
  }

  // ── Monaco: Punti Ki / Disciplina ──
  // Identici in entrambe le edizioni: = livello Monaco, ricarica Riposo Breve
  const monacoLv=getClassLevel('Monaco');
  if(monacoLv>0){
    const kiName=ed==='2024'?'Punti Disciplina':'Punti Ki';
    upsertRes('ki',kiName,monacoLv,'short','');
  }

  // ── Guerriero: Second Wind ──
  // 2014: cura 1d10 (dado fisso, nessun bonus livello)
  // 2024: cura 1d10 + livello Guerriero
  // Ricarica Riposo Breve in entrambe. 1 uso sempre.
  if(fighterLv>0){
    const swDie=ed==='2024'?'1d10+'+fighterLv:'1d10';
    upsertRes('second_wind','Second Wind',1,'short',swDie);

    // ── Guerriero: Action Surge ──
    // Identica in entrambe: 1 uso (2 al lv20), ricarica Riposo Breve
    const asMax=fighterLv>=20?2:1;
    upsertRes('action_surge','Action Surge',asMax,'short','');
  }

  // ── Barbaro: Furia (Rage) ──
  // Usi: 2@lv1 | 3@lv3 | 4@lv6 | 5@lv12 | 6@lv17 | illimitati@lv20
  // Bonus danno: +2 lv1-8 | +3 lv9-15 | +4 lv16+ (identico 2014 e 2024)
  // 2024: Rage aggiunge anche resistenza ai danni da Freddo — meccanica narrativa, no tracker
  const barbaroLv=getClassLevel('Barbaro');
  if(barbaroLv>0){
    const rageUses=barbaroLv>=20?999:barbaroLv>=17?6:barbaroLv>=12?5:barbaroLv>=6?4:barbaroLv>=3?3:2;
    const rageDmg=barbaroLv>=16?4:barbaroLv>=9?3:2;
    // Il "dado" lo usiamo per mostrare il bonus danno corrente
    const rageDie='+'+rageDmg+' danno (Furia)';
    const rageName=ed==='2024'?'Furia (Rage) 2024':'Furia (Rage)';
    // Per lv20 (usi illimitati) impostiamo max alto ma modificabile
    const rageMax=rageUses===999?99:rageUses;
    upsertRes('rage',rageName,rageMax,'long',rageDie);
  }

  // ── Paladino: Lay on Hands ──
  // Pool PF = 5 × livello Paladino, ricarica Riposo Lungo (identico 2014 e 2024)
  // Gestito come risorsa con max scalabile; il dado mostra "PF pool"
  if(paladinoLv>0){
    const lohMax=paladinoLv*5;
    // Usiamo una risorsa speciale: max = pool totale, cur = PF rimasti
    if(!C.res)C.res=[];
    let loh=C.res.find(rr=>rr._scalingKey==='lay_on_hands');
    if(!loh){
      loh={n:'Lay on Hands (pool PF)',max:lohMax,cur:lohMax,recharge:'long',die:'',_scalingKey:'lay_on_hands',auto:true};
      C.res.push(loh);
    } else {
      // Aggiorna solo se il pool è cambiato (es. cambio livello)
      if(loh.max!==lohMax){
        const diff=lohMax-loh.max;
        loh.max=lohMax;
        loh.cur=Math.min(lohMax,Math.max(0,(loh.cur||0)+diff));
      }
      if(!loh.n)loh.n='Lay on Hands (pool PF)';
    }
  }

  // ── Rimozione risorse auto quando la classe non è più presente ──
  const autoKeyClassMap={
    'sorcery':'Stregone','channel_cleric':'Chierico','channel_paladin':'Paladino',
    'ki':'Monaco','second_wind':'Guerriero','action_surge':'Guerriero',
    'bardic':'Bardo','superiority':'Guerriero',
    'rage':'Barbaro','lay_on_hands':'Paladino'
  };
  if(C.res){
    C.res=C.res.filter(r=>{
      if(!r._scalingKey||!r.auto)return true;
      const requiredClass=autoKeyClassMap[r._scalingKey];
      if(!requiredClass)return true;
      return getClassLevel(requiredClass)>0;
    });
  }

  // Risorse
  const resCard=CARD([
    ROW([LBL('Risorse'),BTN('+ Risorsa',()=>{C.res.push({n:'',max:1,cur:1,recharge:'long',die:''});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'}),
    ...(C.res||[]).map((r,i)=>mk('div',{style:{marginTop:'6px',display:'flex',flexDirection:'column',gap:'3px'}},[
      ROW([
        TI(r.n||'',v=>{C.res[i].n=v;save();},'Channel Divinity...',{flex:'1',fontSize:'12px'}),
        BTN('▼',()=>{C.res[i].cur=Math.max(0,(r.cur||0)-1);save();render();},'ghost sm'),
        mk('span',{style:{color:'var(--text)',fontFamily:'var(--ft)',fontSize:'14px',minWidth:'16px',textAlign:'center'}},[String(r.cur||0)]),
        mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['/']),
        (()=>{const inp=mk('input',{type:'number',value:String(r.max||1),style:{width:'48px',textAlign:'center',fontSize:'14px',padding:'3px 2px',border:'1px solid var(--border)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C.res[i].max=Math.max(1,Number(ev.target.value)||1);if(C.res[i].cur>C.res[i].max)C.res[i].cur=C.res[i].max;save();render();});return inp;})(),
        BTN('▲',()=>{C.res[i].cur=Math.min(r.max||1,(r.cur||0)+1);save();render();},'ghost sm'),
        BTN('✕',()=>{C.res.splice(i,1);save();render();},'ghost sm')
      ]),
      ROW([
        mk('span',{style:{color:'var(--tk)',fontSize:'10px',flexShrink:0}},['Ricarica:']),
        SEL(r.recharge||'long',[['long','Riposo Lungo'],['short','Riposo Breve'],['none','Manuale']],v=>{C.res[i].recharge=v;save();},{fontSize:'10px',width:'105px'}),
        r.auto?mk('span',{style:{color:'var(--bluel)',fontSize:'9px',marginLeft:'2px'}},['Auto']):mk('span',{},['']),
      ]),
      ROW([
        mk('span',{style:{color:'var(--tk)',fontSize:'10px',flexShrink:0}},['Dado:']),
        r.auto
          ? mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'12px'}},[r.die||'—'])
          : TI(r.die||'',v=>{C.res[i].die=v;save();},'es. 1d6',{width:'56px',fontSize:'11px'}),
        (r.die||r.auto)?BTN('⚄ Tira',()=>showRoll(r.die||'1d6',r.n||'Risorsa'),'gold sm',{style:{padding:'1px 8px',fontSize:'10px'}}):mk('span',{},['']),
      ],{alignItems:'center'})
    ]))
  ]);
  p.appendChild(resCard);

  // ── Flexible Casting (Stregone) ──
  if(getClassLevel('Stregone')>0){
    const sorcRes=C.res&&C.res.find(r=>r._scalingKey==='sorcery');
    const sorcPts=sorcRes?Math.max(0,sorcRes.cur||0):0;
    const sorcMax=sorcRes?sorcRes.max||0:0;

    // Costo slot in punti (identico 2014/2024)
    const slotCost={1:2,2:3,3:5,4:6,5:7};
    // Punti ottenuti consumando uno slot
    const slotGain={1:2,2:3,3:5,4:6,5:7};

    const fcCard=CARD([
      ROW([
        mk('span',{style:{color:'var(--purl)',fontFamily:'var(--ft)',fontSize:'11px',letterSpacing:'1px'}},['✦ FLEXIBLE CASTING']),
        mk('span',{style:{color:'var(--purl)',fontFamily:'var(--ft)',fontSize:'12px'}},[sorcPts+'/'+sorcMax+' pt']),
      ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}),

      // Slot → Punti
      mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'4px'}},['Converti slot in punti:']),
      mk('div',{style:{display:'flex',gap:'4px',flexWrap:'wrap',marginBottom:'8px'}},
        [1,2,3,4,5].map(lv=>{
          const s=C.ss[lv]||{m:0,u:0};
          const avail=Math.max(0,s.m-s.u);
          const gain=slotGain[lv];
          const btn=mk('button',{
            cls:'sm'+(avail===0?' ghost':''),
            style:{fontSize:'10px',padding:'2px 6px',opacity:avail===0?'0.4':'1',
                   borderColor:avail>0?'var(--purl)':'',color:avail>0?'var(--purl)':''}
          },[lv+'° (+'+gain+'pt)']);
          btn.disabled=avail===0;
          btn.addEventListener('click',()=>{
            if(C.ss[lv]&&C.ss[lv].u<C.ss[lv].m){
              C.ss[lv].u++;
              if(!C.res)C.res=[];
              const sr=C.res.find(r=>r._scalingKey==='sorcery');
              if(sr){sr.cur=Math.min(sr.max,(sr.cur||0)+gain);}
              save();render();
            }
          });
          return btn;
        })
      ),

      // Punti → Slot
      mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'4px'}},['Crea slot da punti:']),
      mk('div',{style:{display:'flex',gap:'4px',flexWrap:'wrap'}},
        [1,2,3,4,5].map(lv=>{
          const cost=slotCost[lv];
          const canAfford=sorcPts>=cost;
          const btn=mk('button',{
            cls:'sm'+(canAfford?'':' ghost'),
            style:{fontSize:'10px',padding:'2px 6px',opacity:canAfford?'1':'0.4',
                   borderColor:canAfford?'var(--gold)':'',color:canAfford?'var(--gold)':''}
          },[lv+'° (-'+cost+'pt)']);
          btn.disabled=!canAfford;
          btn.addEventListener('click',()=>{
            if(!C.res)return;
            const sr=C.res.find(r=>r._scalingKey==='sorcery');
            if(sr&&(sr.cur||0)>=cost){
              sr.cur-=cost;
              // Aggiungi uno slot temporaneo (aumenta max e lo lascia disponibile)
              if(!C.ss[lv])C.ss[lv]={m:0,u:0};
              C.ss[lv].m++;
              save();render();
            }
          });
          return btn;
        })
      ),
      mk('div',{style:{color:'var(--tk)',fontSize:'9px',marginTop:'6px'}},['I slot creati vengono aggiunti a quelli normali e si perdono col Riposo Lungo.']),
    ],{border:'1px solid rgba(138,80,192,0.4)',marginTop:'8px'});
    p.appendChild(fcCard);
  }

  // Effetti temporanei
  const teCard=CARD([
    ROW([LBL('Effetti Temporanei'),BTN('+ Effetto',()=>{C.te.push({n:'',d:'',dur:''});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'}),
    ...(C.te||[]).map((ef,i)=>mk('div',{style:{marginTop:'6px',background:'rgba(74,32,128,.15)',border:'1px solid var(--pur)',borderRadius:'4px',padding:'6px'}},[
      ROW([TI(ef.n||'',v=>{C.te[i].n=v;save();},'Scudo, Bless...',{flex:'1',fontSize:'12px'}),TI(ef.dur||'',v=>{C.te[i].dur=v;save();},'Durata',{width:'68px',fontSize:'11px'}),BTN('✕',()=>{C.te.splice(i,1);save();render();},'ghost sm')]),
      TI(ef.d||'',v=>{C.te[i].d=v;save();},'Descrizione',{marginTop:'4px',fontSize:'11px',width:'100%'})
    ]))
  ]);
  p.appendChild(teCard);

  return p;
}

function pgSkills(){
  const pb=C.prof||2;
  const S={str:sm(C.str),dex:sm(C.dex),con:sm(C.con),int:sm(C.int),wis:sm(C.wis),cha:sm(C.cha)};
  const SL={str:'FOR',dex:'DES',con:'COS',int:'INT',wis:'SAG',cha:'CAR'};
  if(!C.spBonus)C.spBonus={str:0,dex:0,con:0,int:0,wis:0,cha:0};
  if(!C.skBonus)C.skBonus={};
  function skB(k){const s=C.sk[k];return(S[s.s]||0)+(s.e?pb*2:s.p?pb:0)+(Number((C.skBonus||{})[k])||0);}
  const p=mk('div',{cls:'page'});

  // Tiri salvezza con modificatore
  const svCard=CARD([LBL('Tiri Salvezza'),
    GRID(['str','dex','con','int','wis','cha'].map(s=>{
      const total=S[s]+((C.sp||{})[s]?pb:0)+((C.spBonus||{})[s]||0);
      return ROW([
        CHK(!!(C.sp||{})[s],v=>{C.sp[s]=v;save();render();}),
        mk('span',{style:{color:'var(--td)',fontFamily:'var(--fb)',fontSize:'12px',flex:'1'}},[SL[s]]),
        (()=>{const bv=(C.spBonus||{})[s]||0;const inp=mk('input',{type:'number',value:String(bv),title:'Bonus extra',style:{width:'32px',textAlign:'center',fontSize:'10px',padding:'2px 1px',border:'1px solid '+(bv!==0?'var(--bluel)':'var(--border)'),borderRadius:'var(--r)',background:'var(--card)',color:'var(--bluel)',boxSizing:'border-box',opacity:bv!==0?'1':'0.5'}});inp.addEventListener('change',ev=>{if(!C.spBonus)C.spBonus={};C.spBonus[s]=Number(ev.target.value)||0;save();render();});return inp;})(),
        (()=>{const btn=BTN(fm(total),()=>showRoll('1d20'+fm(total),'TS '+SL[s]),'gold sm',{style:{minWidth:'42px',padding:'3px 6px',fontFamily:'var(--ft)',fontSize:'13px'}});return btn;})()
      ]);
    }),'1fr 1fr',4,{marginTop:'6px'})
  ]);
  p.appendChild(svCard);

  // Abilità con modificatore manuale
  const skList=mk('div',{style:{marginTop:'6px'}});
  Object.entries(C.sk||{}).sort(([a],[b])=>a.localeCompare(b,'it')).forEach(([name,s])=>{
    const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',padding:'4px 0',borderBottom:'1px solid rgba(90,62,27,.2)'}});
    row.appendChild(CHK(!!s.p,v=>{C.sk[name].p=v;save();render();}));
    row.appendChild(CHK(!!s.e,v=>{C.sk[name].e=v;save();render();}));
    const nm=mk('span',{style:{color:s.e?'var(--gl)':s.p?'var(--text)':'var(--td)',fontFamily:'var(--fb)',fontSize:'13px',flex:'1',textTransform:'capitalize'}});
    nm.textContent=name+' ('+SL[s.s]+')';
    row.appendChild(nm);
    const total=skB(name);
    const bonVal=(C.skBonus||{})[name]||0;
    // Campo bonus: piccolo, visibile solo con bordo se non zero
    const bonI=(()=>{const inp=mk('input',{type:'number',value:String(bonVal),title:'Bonus extra',style:{width:'32px',textAlign:'center',fontSize:'10px',padding:'2px 1px',border:'1px solid '+(bonVal!==0?'var(--bluel)':'var(--border)'),borderRadius:'var(--r)',background:'var(--card)',color:'var(--bluel)',boxSizing:'border-box',opacity:bonVal!==0?'1':'0.5'}});inp.addEventListener('change',ev=>{if(!C.skBonus)C.skBonus={};C.skBonus[name]=Number(ev.target.value)||0;save();render();});return inp;})();
    row.appendChild(bonI);
    const rollBtn=BTN(fm(total),()=>showRoll('1d20'+fm(total),name.charAt(0).toUpperCase()+name.slice(1)),'gold sm',{style:{minWidth:'44px',padding:'3px 6px',fontFamily:'var(--ft)',fontSize:'14px'}});
    row.appendChild(rollBtn);
    skList.appendChild(row);
  });
  p.appendChild(CARD([LBL('Abilità  ·  ✦=competenza  ✦✦=maestria  ·  campo blu=bonus extra  ·  tasto=tira'),skList]));

  // Competenze
  p.appendChild(CARD([LBL('Lingue & Competenze'),
    DIV([DIV([LBL('Lingue'),TA(C.lang||'',v=>{C.lang=v;save();})]),DIV([LBL('Armi'),TA(C.wprof||'',v=>{C.wprof=v;save();})]),DIV([LBL('Armature'),TA(C.aprof||'',v=>{C.aprof=v;save();})]),DIV([LBL('Strumenti'),TA(C.tprof||'',v=>{C.tprof=v;save();})])],{display:'flex',flexDirection:'column',gap:'6px',marginTop:'6px'})
  ]));
  return p;
}

function pgCombat(){
  const pb=C.prof||2;
  const S={str:sm(C.str),dex:sm(C.dex),con:sm(C.con),int:sm(C.int),wis:sm(C.wis),cha:sm(C.cha)};
  // Stessa sincronizzazione CA/DES di pgMain — vedi commento li' per il perche'.
  if(C.equip&&C.equip.armor){
    const recalcBac=calcArmorAc(C.equip.armor,S.dex);
    if(recalcBac!==null)C.bac=recalcBac;
  }
  const p=mk('div',{cls:'page'});
  const rp=document.getElementById('rpop');
  function skB(k){const s=C.sk[k];return(S[s.s]||0)+(s.e?pb*2:s.p?pb:0)+(Number((C.skBonus||{})[k])||0);}

  if(!C.concentration)C.concentration=null;
  if(!C.resistances)C.resistances=[];
  if(!C.immunities)C.immunities=[];
  if(!C.vulnerabilities)C.vulnerabilities=[];

  // ── Rilevamento automatico Druido: mostra pulsante Forma Selvatica ──
  const hasDruido=(C.classes&&C.classes.length>0)
    ? C.classes.some(cl=>cl.name==='Druido')
    : (C.cls||'').toLowerCase()==='druido';
  if(hasDruido && !C.showWildshape){C.showWildshape=true;save();}
  if(hasDruido){
    const wsBtn=BTN('Vai a Forma Selvatica',()=>{PG='wildshape';C._lastPage='wildshape';save();render();},'gold sm',{style:{width:'100%',marginBottom:'8px'}});
    p.appendChild(wsBtn);
  }

  // ── Concentrazione ──
  const concCard=mk('div',{style:{
    marginBottom:'8px',
    border:'1px solid '+(C.concentration?'var(--bluel)':'rgba(90,62,27,0.3)'),
    borderRadius:'8px',padding:'8px 12px',
    background:C.concentration?'rgba(26,58,107,0.2)':'var(--card)',
    display:'flex',alignItems:'center',gap:'8px',
  }});
  concCard.appendChild(mk('span',{style:{color:'var(--bluel)',fontSize:'14px',flexShrink:0}},['●']));
  if(C.concentration){
    const concInfo=mk('div',{style:{flex:'1',minWidth:0}});
    concInfo.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',letterSpacing:'1px',fontFamily:'var(--ft)'}},[' CONCENTRAZIONE']));
    concInfo.appendChild(mk('div',{style:{color:'var(--bluel)',fontFamily:'var(--ft)',fontSize:'13px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},[C.concentration.name||'']));
    if(C.concentration.dur)concInfo.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'10px'}},[C.concentration.dur]));
    concCard.appendChild(concInfo);
    concCard.appendChild(BTN('Rompi',()=>{C.concentration=null;save();render();},'ghost sm',{style:{color:'var(--rl)',borderColor:'var(--rl)',flexShrink:0}}));
  } else {
    concCard.appendChild(mk('span',{style:{flex:'1',color:'var(--tk)',fontSize:'12px',fontFamily:'var(--fb)'}},[' Nessuna concentrazione attiva']));
    // Selettore rapido da incantesimi con Conc.
    const concSpells=[...(C.cn||[]),...[1,2,3,4,5,6,7,8,9].flatMap(l=>(C.sl[l]||[]))]
      .filter(s=>{const d=lkS(s.n);return d?.du&&d.du.includes('Conc');});
    if(concSpells.length>0){
      const cSel=mk('select',{style:{fontSize:'11px',background:'var(--card)',border:'1px solid var(--border)',color:'var(--td)',borderRadius:'4px',padding:'2px 4px',maxWidth:'140px'}});
      cSel.appendChild(mk('option',{value:''},[' Attiva...']));
      concSpells.forEach(s=>{const d=lkS(s.n);cSel.appendChild(mk('option',{value:s.n},[d?.it||s.n]));});
      cSel.addEventListener('change',ev=>{
        if(!ev.target.value)return;
        const d=lkS(ev.target.value);
        C.concentration={name:d?.it||ev.target.value,dur:d?.du||''};
        save();render();
      });
      concCard.appendChild(cSel);
    }
  }
  p.appendChild(concCard);

  // ── PF con Danno / Cura ──
  function makePfPanel(){
    const hpCol=C.hp<=0?'var(--rl)':C.hp<(C.maxHp||0)*.5?'#e8a030':'var(--greenl)';

    // PF Max — modificabile
    const maxInp=mk('input',{type:'text',value:String(C.maxHp||0),style:{fontSize:'18px',color:'var(--text)',textAlign:'center',width:'100%',background:'transparent',border:'none',borderBottom:'1px solid var(--border)',borderRadius:'0'}});
    maxInp.addEventListener('change',ev=>{C.maxHp=Math.max(0,Number(ev.target.value)||0);if(C.hp>C.maxHp)C.hp=C.maxHp;save();render();});

    // PF Temp — modificabile
    const thpInp=mk('input',{type:'text',value:String(C.thp||0),style:{fontSize:'18px',color:'var(--bluel)',textAlign:'center',width:'100%',background:'transparent',border:'none',borderBottom:'1px solid var(--border)',borderRadius:'0'}});
    thpInp.addEventListener('change',ev=>{C.thp=Math.max(0,Number(ev.target.value)||0);save();});

    // PF Attuali — solo display, non modificabile
    const hpEl=mk('div',{style:{fontSize:'28px',color:hpCol,fontFamily:'var(--ft)',textAlign:'center',lineHeight:'1.2',userSelect:'none'}},[String(C.hp||0)]);

    // Come le schede del gruppo in Pocket GM Screen: PF grandi, barra, temporanei a parte
    const pct=Math.max(0,Math.min(100,Math.round(((C.hp||0)/(C.maxHp||1))*100)));
    maxInp.className='pf-campo';thpInp.className='pf-campo';maxInp.removeAttribute('style');thpInp.removeAttribute('style');
    maxInp.setAttribute('aria-label','PF massimi');thpInp.setAttribute('aria-label','PF temporanei');
    const pfRow=mk('div',{cls:'pf'},[
      mk('div',{cls:'pf-testa'},[
        mk('span',{cls:'pf-tit'},['Punti ferita']),
        mk('span',{cls:'pf-num',style:{color:hpCol}},[String(C.hp||0),mk('small',{},[' / '+(C.maxHp||0)])]),
        (C.thp||0)>0?mk('span',{cls:'pf-temp'},['+'+C.thp+' temporanei']):null,
      ]),
      mk('div',{cls:'pf-barra',role:'img','aria-label':'Punti ferita al '+pct+'%'},[mk('span',{style:{width:pct+'%',background:hpCol}})]),
      mk('div',{cls:'pf-campi'},[
        mk('label',{},[mk('span',{},['Massimi']),maxInp]),
        mk('label',{},[mk('span',{},['Temporanei']),thpInp]),
      ]),
    ]);

    // Input numero — SOLO numeri interi, niente dadi
    const dInp=mk('input',{type:'number',placeholder:'Quanti PF?',min:'0',cls:'pf-quanti','aria-label':'Punti ferita da togliere o aggiungere',inputmode:'numeric'});

    function applyDamage(){
      const v=parseInt(dInp.value)||0;
      if(v<=0)return;
      let rem=v;
      const thpOld=C.thp||0;
      if(thpOld>0){const used=Math.min(thpOld,rem);C.thp=thpOld-used;rem-=used;}
      C.hp=Math.max(-999,Math.min(C.maxHp||0,(C.hp||0)-rem));
      // ── Se scende a 0 PF, rompi concentrazione automaticamente ──
      if(C.hp<=0 && C.concentration){
        C.concentration=null;
        // Il render successivo aggiornerà il banner
      }
      dInp.value='';save();render();
      // ── Promemoria concentrazione (solo se ancora vivi e in concentrazione) ──
      if(C.concentration && C.concentration.name){
        const dmgTaken=v;
        const conSave=Math.max(10,Math.floor(dmgTaken/2));
        const pb=C.prof||2;
        const conMod=Math.floor(((C.con||10)-10)/2);
        const rpop=document.getElementById('rpop');
        if(rpop){
          rpop.innerHTML='';
          rpop.appendChild(mk('div',{style:{color:'var(--bluel)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',marginBottom:'4px'}},['CONCENTRAZIONE']));
          rpop.appendChild(mk('div',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'13px',marginBottom:'4px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},[C.concentration.name]));
          rpop.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'11px',marginBottom:'6px'}},['Danno subito: '+dmgTaken+' → TS Costituzione CD '+conSave]));
          const modStr=(conMod>=0?'+':'')+conMod+'(COS)+('+pb+' se comp.)';
          rpop.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'10px',marginBottom:'8px'}},[modStr]));
          // Funzione che mostra il risultato finale e gestisce successo/fallimento
          function showConcResult(r1, usedInspiration){
            const tot=r1+conMod;
            const success=tot>=conSave;
            const ed2=C.baseEdition||'2014';
            const hasIns2=(C.ins||0)>0;
            rpop.innerHTML='';
            rpop.appendChild(mk('div',{style:{color:'var(--bluel)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',marginBottom:'4px'}},['TS CONCENTRAZIONE'+(usedInspiration?' ❆':'')]));
            rpop.appendChild(mk('div',{style:{color:success?'var(--greenl)':'var(--rl)',fontFamily:'var(--ft)',fontSize:'28px',lineHeight:'1',textAlign:'center'}},[String(tot)]));
            rpop.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',textAlign:'center',marginTop:'2px'}},['d20('+r1+')'+(conMod>=0?'+':'')+conMod+' vs CD '+conSave+(usedInspiration?' (Ispirazione)':'')]));
            if(!success){
              C.concentration=null;save();
              setTimeout(()=>{if(typeof render==='function')render();},300);
            }
            rpop.appendChild(mk('div',{style:{color:success?'var(--greenl)':'var(--rl)',fontFamily:'var(--ft)',fontSize:'13px',textAlign:'center',marginTop:'6px'}},[success?'✓ Concentrazione mantenuta':'✗ Concentrazione persa']));
            if(!success){
              rpop.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'10px',textAlign:'center',marginTop:'4px'}},['L’incantesimo è stato interrotto automaticamente.']));
              // 2024: offri Ispirazione Eroica (ritira) solo se non ancora usata
              if(!usedInspiration && hasIns2 && ed2==='2024'){
                const rerollBtn=BTN('✧ Usa Ispirazione Eroica — Ritira',()=>{
                  C.ins=Math.max(0,(C.ins||0)-1);save();
                  const r2=Math.floor(Math.random()*20)+1;
                  showConcResult(r2,true);
                },'gold sm',{style:{width:'100%',marginTop:'8px'}});
                rpop.appendChild(rerollBtn);
              }
            }
            addRpopCloseBtn(rpop);
            rpop.style.display='block';
            clearTimeout(window._rpt);window._rpt=setTimeout(()=>{rpop.style.display='none';},10000);
          }

          const rollBtn=BTN('Tira TS (1d20'+(conMod>=0?'+':'')+conMod+')',()=>{
            const ed=C.baseEdition||'2014';
            const hasIns=(C.ins||0)>0;
            if(hasIns && ed==='2014'){
              // 2014: ispirazione = vantaggio immediato, tira 2d20 prendi il migliore
              const r1=Math.floor(Math.random()*20)+1;
              const r2=Math.floor(Math.random()*20)+1;
              const best=Math.max(r1,r2);
              C.ins=Math.max(0,(C.ins||0)-1);save();
              rpop.innerHTML='';
              rpop.appendChild(mk('div',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',marginBottom:'4px'}},['TS CONCENTRAZIONE VANTAGGIO (Ispirazione 2014)']));
              rpop.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'11px',marginBottom:'6px',textAlign:'center'}},['['+r1+', '+r2+'] → migliore: '+best]));
              showConcResult(best,true);
            } else {
              // Tiro singolo; la 2024 offrirà la Heroic Inspiration dopo se fallisce
              const r1=Math.floor(Math.random()*20)+1;
              showConcResult(r1,false);
            }
          },'gold',{style:{width:'100%'}});
          rpop.appendChild(rollBtn);
          addRpopCloseBtn(rpop);
          rpop.style.display='block';
          clearTimeout(window._rpt);window._rpt=setTimeout(()=>rpop.style.display='none',10000);
        }
      }
    }
    function applyHeal(){
      const v=parseInt(dInp.value)||0;
      if(v<=0)return;
      C.hp=Math.min(C.maxHp||0,(C.hp||0)+v);
      dInp.value='';save();render();
    }

    const bD=mk('button',{cls:'pf-danno'},['Danno']);bD.addEventListener('click',applyDamage);
    const bC=mk('button',{cls:'pf-cura'},['Cura']);bC.addEventListener('click',applyHeal);
    const dcRow=mk('div',{cls:'pf-dc'},[dInp,bD,bC]);
    dInp.addEventListener('keydown',ev=>{if(ev.key==='Enter')applyHeal();});

    // Long Rest rapido
    const lrBtn=BTN('Riposo Lungo',()=>{
      C.hp=C.maxHp||0;C.thp=0;C.ds=0;C.df=0;
      if(C.classes&&C.classes.length>0){
        C.classes.forEach((_,ci)=>{const toR=Math.max(1,Math.floor((Number(C.classes[ci].lv)||1)/2));C.classes[ci].hdUsed=Math.max(0,(Number(C.classes[ci].hdUsed)||0)-toR);});
      } else {
        const hdMax=C.lv||1;
        C.hdUsed=Math.max(0,(C.hdUsed||0)-Math.max(1,Math.floor(hdMax/2)));
      }
      for(let l=1;l<=9;l++){if(C.ss[l])C.ss[l].u=0;}
      C.exhaustion=Math.max(0,(C.exhaustion||0)-1);
      rechargeResources('long');
      if(C.pactMagic)C.pactMagic.u=0;
      if(C.wsUses){C.wsUses.cur=C.wsUses.max||2;}
      C.turnActions={a:false,ab:false,r:false,m:false};
      save();render();
    },'ghost pf-riposo');

    return CARD([pfRow,dcRow,lrBtn]);
  }
  p.appendChild(makePfPanel());

  // ── CA + Iniziativa + Velocità ──
  const acT=(C.bac||10)+(C.acm||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);
  const acModsDiv=mk('div',{style:{flex:'1',marginLeft:'10px'}});
  const acTotalEl=mk('div',{id:'cbt-ac',style:{fontSize:'28px',color:'var(--gl)',fontFamily:'var(--ft)',textAlign:'center'}},[String(acT)]);
  function refreshAcPanel(){const t=(C.bac||10)+(C.acm||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);acTotalEl.textContent=String(t);}
  function refreshAcMods(){
    acModsDiv.innerHTML='';
    acModsDiv.appendChild(ROW([LBL('Modificatori CA'),BTN('+',()=>{C.acm.push({n:'Scudo',v:2,on:false});save();refreshAcPanel();refreshAcMods();},'sm')],{justifyContent:'space-between',alignItems:'center'}));
    (C.acm||[]).forEach((m,i)=>{
      const acvInp=mk('input',{type:'number',value:String(m.v||0),style:{width:'56px',textAlign:'center',padding:'6px 4px',border:'1px solid var(--border)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--text)',fontSize:'15px',boxSizing:'border-box',flexShrink:'0'}});
      acvInp.addEventListener('input',ev=>{C.acm[i].v=Number(ev.target.value)||0;save();refreshAcPanel();});
      // Due righe: nome (piena larghezza) sopra, check+valore+✕ sotto
      const wrap=mk('div',{style:{marginTop:'6px'}});
      wrap.appendChild(TI(m.n||'',v=>{C.acm[i].n=v;save();},'Nome modificatore',{width:'100%',fontSize:'14px',marginBottom:'4px',display:'block'}));
      wrap.appendChild(ROW([
        CHK(!!m.on,v=>{C.acm[i].on=v;save();refreshAcPanel();}),
        mk('span',{style:{color:'var(--td)',fontSize:'12px',flex:'1'}},['Valore:']),
        acvInp,
        BTN('✕',()=>{C.acm.splice(i,1);save();refreshAcPanel();refreshAcMods();},'ghost sm')
      ],{gap:'6px',alignItems:'center'}));
      acModsDiv.appendChild(wrap);
    });
  }
  // Difesa e sensi in una tessera sola, a numeri grandi come i valori di Pocket GM Screen.
  // Base della CA, modificatori e bonus dei sensi passivi si cambiano con Modifica.
  if(!C.passBonus)C.passBonus={perc:0,intu:0,indag:0};
  const iniz=S.dex+(C.featInitBonus||0);
  const pass=k=>10+skB({perc:'percezione',intu:'intuizione',indag:'indagare'}[k])+(C.passBonus[k]||0)+((C.featPassBonus||{})[k]||0);
  const val=(et,v,extra)=>mk('div',{cls:'ds-val'+(extra?' '+extra:'')},[mk('span',{cls:'ds-et'},[et]),mk('span',{cls:'ds-num'},[v])]);
  const caVal=val('Classe armatura','');caVal.querySelector('.ds-num').appendChild(acTotalEl);acTotalEl.removeAttribute('style');
  const inizVal=mk('button',{cls:'ds-val ds-tira',title:'Tira l\'iniziativa'},[mk('span',{cls:'ds-et'},['Iniziativa']),mk('span',{cls:'ds-num'},[fm(iniz)])]);
  inizVal.addEventListener('click',()=>showRoll('1d20'+fm(iniz),'Iniziativa'));
  const dsGriglia=mk('div',{cls:'ds-griglia'},[
    caVal,inizVal,
    val('Velocità',String((C.spd||C.speed||30)+(C.featSpeedBonus||0))+' m'),
    val('Percezione passiva',String(pass('perc'))),
    val('Intuizione passiva',String(pass('intu'))),
    val('Indagare passivo',String(pass('indag'))),
  ]);
  const dsAperta=!!C._dsMod;
  const dsBtn=mk('button',{cls:'ghost sm'},[dsAperta?'Fatto':'Modifica']);
  dsBtn.addEventListener('click',()=>{C._dsMod=!dsAperta;save();render();});
  const dsCard=CARD([ROW([LBL('Difesa e sensi'),dsBtn],{justifyContent:'space-between',alignItems:'center'}),dsGriglia]);
  if(dsAperta){
    const bonusPass=(k,et)=>mk('label',{cls:'ds-campo'},[mk('span',{},[et]),(()=>{const i=mk('input',{type:'number',value:String(C.passBonus[k]||0)});i.addEventListener('change',ev=>{C.passBonus[k]=Number(ev.target.value)||0;save();render();});return i;})()]);
    dsCard.appendChild(mk('div',{cls:'ds-modifica'},[
      mk('label',{cls:'ds-campo'},[mk('span',{},['CA base']),NI(C.bac||10,v=>{C.bac=v;save();refreshAcPanel();},undefined,undefined,{})]),
      bonusPass('perc','Bonus percezione passiva'),bonusPass('intu','Bonus intuizione passiva'),bonusPass('indag','Bonus indagare passivo'),
    ]));
    dsCard.appendChild(acModsDiv);
  } else {
    const attivi=(C.acm||[]).filter(m=>m.on);
    if(attivi.length)dsCard.appendChild(mk('div',{cls:'ds-note'},['CA: base '+(C.bac||10)+attivi.map(m=>' + '+(m.n||'bonus')+' '+(Number(m.v)||0)).join('')]));
  }
  refreshAcMods();
  acModsDiv.removeAttribute('style');acModsDiv.className='ds-mods';
  p.appendChild(dsCard);

  // ── Slot Incantesimo in Combat (on/off per personaggio) ──
  const slotToggleRow=ROW([
    LBL('Slot Incantesimo',{marginBottom:'0'}),
    (()=>{
      const btn=mk('button',{cls:'sm '+(C.showSlotsInCombat?'gold':'ghost')},[C.showSlotsInCombat?'Visibili':'Nascosti']);
      btn.addEventListener('click',()=>{C.showSlotsInCombat=!C.showSlotsInCombat;save();render();});
      return btn;
    })()
  ],{justifyContent:'space-between',alignItems:'center'});

  const _haSlot=[1,2,3,4,5,6,7,8,9].some(l=>(C.ss[l]&&C.ss[l].m>0))||(C.pactMagic&&C.pactMagic.m>0);
  if(!_haSlot){ /* chi non lancia incantesimi non vede gli slot */ }
  else if(C.showSlotsInCombat){
    const slotCard=CARD([slotToggleRow]);
    const slotGrid=mk('div',{style:{marginTop:'8px',overflowX:'auto'}});
    // Header livelli
    const headerRow=mk('div',{style:{display:'flex',gap:'4px',minWidth:'max-content'}});
    headerRow.appendChild(mk('div',{style:{width:'28px'}}));
    for(let l=1;l<=9;l++){
      const hasSlots=(C.ss[l]?.m||0)>0;
      if(!hasSlots)continue;
      headerRow.appendChild(mk('div',{style:{width:'44px',textAlign:'center',color:'var(--td)',fontSize:'10px',fontFamily:'var(--ft)'}},[String(l)+'°']));
    }
    slotGrid.appendChild(headerRow);

    // Riga disponibili/totali
    const availRow=mk('div',{style:{display:'flex',gap:'4px',minWidth:'max-content',marginTop:'3px'}});
    availRow.appendChild(mk('div',{style:{width:'28px',fontSize:'9px',color:'var(--tk)',display:'flex',alignItems:'center'}},['slot']));
    for(let l=1;l<=9;l++){
      const s=C.ss[l]||{m:0,u:0};
      if(!s.m)continue;
      const avail=Math.max(0,s.m-s.u);
      const col=avail===0&&s.m>0?'var(--rl)':avail<s.m?'#e8a030':'var(--greenl)';
      availRow.appendChild(mk('div',{style:{width:'44px',textAlign:'center',color:col,fontFamily:'var(--ft)',fontSize:'13px'}},[String(avail)+'/'+String(s.m)]));
    }
    slotGrid.appendChild(availRow);

    // Riga pulsanti usa/recupera
    const btnRow=mk('div',{style:{display:'flex',gap:'4px',minWidth:'max-content',marginTop:'3px'}});
    btnRow.appendChild(mk('div',{style:{width:'28px'}}));
    for(let l=1;l<=9;l++){
      const s=C.ss[l]||{m:0,u:0};
      if(!s.m)continue;
      const avail=Math.max(0,s.m-s.u);
      const col=mk('div',{style:{width:'44px',display:'flex',flexDirection:'column',gap:'2px',alignItems:'center'}});
      const usaB=mk('button',{cls:'sm',style:{fontSize:'9px',padding:'1px 3px',width:'100%',opacity:avail===0?0.4:1}},['Usa']);
      usaB.addEventListener('click',()=>{if(C.ss[l].u<C.ss[l].m){C.ss[l].u++;save();render();}});
      const recB=mk('button',{cls:'sm ghost',style:{fontSize:'11px',padding:'0 3px',width:'100%',opacity:s.u===0?0.3:1}},['↺']);
      recB.addEventListener('click',()=>{if(C.ss[l].u>0){C.ss[l].u--;save();render();}});
      col.appendChild(usaB);col.appendChild(recB);
      btnRow.appendChild(col);
    }
    slotGrid.appendChild(btnRow);
    slotCard.appendChild(slotGrid);

    // ── Slot Patto Warlock in Combat ──
    const wlLvC=getWarlockLevel();
    if(wlLvC>0){
      const ptC=pactMagicTable(wlLvC);
      if(!C.pactMagic)C.pactMagic={lv:1,m:0,u:0};
      C.pactMagic.m=ptC.m; C.pactMagic.lv=ptC.lv;
      if(C.pactMagic.u>C.pactMagic.m)C.pactMagic.u=C.pactMagic.m;
      const pAvail=Math.max(0,C.pactMagic.m-C.pactMagic.u);

      const pHdr=mk('div',{style:{display:'flex',gap:'4px',minWidth:'max-content',marginTop:'8px',borderTop:'1px solid rgba(138,80,192,0.3)',paddingTop:'6px'}});
      pHdr.appendChild(mk('div',{style:{width:'28px',fontSize:'9px',color:'var(--purl)',display:'flex',alignItems:'center'}},['◆']));
      pHdr.appendChild(mk('div',{style:{flex:'1',textAlign:'left',color:'var(--purl)',fontFamily:'var(--ft)',fontSize:'10px',display:'flex',alignItems:'center'}},['Patto Lv '+C.pactMagic.lv]));
      slotGrid.appendChild(pHdr);

      const pAvailRow=mk('div',{style:{display:'flex',gap:'4px',minWidth:'max-content',marginTop:'3px'}});
      pAvailRow.appendChild(mk('div',{style:{width:'28px'}}));
      const pColC=pAvail===0&&C.pactMagic.m>0?'var(--rl)':pAvail<C.pactMagic.m?'#e8a030':'var(--purl)';
      pAvailRow.appendChild(mk('div',{style:{textAlign:'center',color:pColC,fontFamily:'var(--ft)',fontSize:'13px',flex:'1'}},[String(pAvail)+'/'+String(C.pactMagic.m)]));
      slotGrid.appendChild(pAvailRow);

      const pBtnRow=mk('div',{style:{display:'flex',gap:'4px',minWidth:'max-content',marginTop:'3px'}});
      pBtnRow.appendChild(mk('div',{style:{width:'28px'}}));
      const pCol2=mk('div',{style:{flex:'1',display:'flex',flexDirection:'column',gap:'2px',alignItems:'center'}});
      const pUsaB=mk('button',{cls:'sm',style:{fontSize:'9px',padding:'1px 3px',width:'80px',opacity:pAvail===0?0.4:1,borderColor:'var(--pur)',color:'var(--purl)'}},['Usa']);
      pUsaB.addEventListener('click',()=>{if(C.pactMagic.u<C.pactMagic.m){C.pactMagic.u++;save();render();}});
      const pRecB=mk('button',{cls:'sm ghost',style:{fontSize:'11px',padding:'0 3px',width:'80px',opacity:C.pactMagic.u===0?0.3:1,color:'var(--purl)'}},['↺']);
      pRecB.addEventListener('click',()=>{if(C.pactMagic.u>0){C.pactMagic.u--;save();render();}});
      pCol2.appendChild(pUsaB);pCol2.appendChild(pRecB);
      pBtnRow.appendChild(pCol2);
      slotGrid.appendChild(pBtnRow);
    }

    p.appendChild(slotCard);
  } else {
    p.appendChild(CARD([slotToggleRow]));
  }

  // ── Attacchi con Armi ──
  function atkSection(list,key,title){
    const sec=mk('div',{cls:'card'});
    const hdr=ROW([LBL(title),BTN('+ Aggiungi',()=>{C[key].push({n:'',stat:'str',pr:true,dmg:'1d6',dt:'',ex:0,cd:'',nt:'',_open:true});save();render();},'sm')],{justifyContent:'space-between',marginBottom:'4px'});
    sec.appendChild(hdr);
    // Ogni attacco è una riga compatta, come gli elenchi di Pocket GM Screen: nome, colpire, danno,
    // padronanza e il pulsante per tirare; i campi si aprono solo con Modifica.
    (list||[]).forEach((a,i)=>{
      const bon=(S[a.stat]||0)+(a.pr?pb:0)+(Number(a.ex)||0);
      const isOpen=a._open===true;
      const dk=a.dmgStat||a.stat||'str', dm=dk==='none'?0:(S[dk]||0), dx=Number(a.ex)||0;
      const danno=(a.dmg||'1d6')+(dm?(dm>0?'+':'')+dm:'')+(dx?(dx>0?'+':'')+dx:'');
      const card=mk('div',{cls:'atk'+(isOpen?' aperto':'')});
      const tira=mk('button',{cls:'atk-tira',title:'Tira per colpire e il danno','aria-label':'Tira '+(a.n||'attacco')},[
        mk('span',{cls:'atk-bon'},[fm(bon)]),mk('span',{cls:'atk-bon-et'},['tira'])]);
      tira.addEventListener('click',()=>showAttackRoll(a,false));
      const info=mk('div',{cls:'atk-info'},[
        mk('div',{cls:'atk-nome'},[a.n||'Attacco senza nome']),
        mk('div',{cls:'atk-dati'},[
          mk('span',{},[danno+(a.dt?' '+a.dt.toLowerCase():'')]),
          a.range?mk('span',{},[a.range]):null,
          a.mastery?mk('span',{cls:'atk-padr',title:'Padronanza'},[PADR_IT[a.mastery]||a.mastery]):null,
          !a.pr?mk('span',{cls:'atk-nocomp'},['senza competenza']):null,
        ]),
      ]);
      const mod=mk('button',{cls:'atk-mod ghost',title:isOpen?'Chiudi':'Modifica l\'attacco'},[isOpen?'Fatto':'Modifica']);
      mod.addEventListener('click',()=>{C[key][i]._open=!isOpen;save();render();});
      card.appendChild(mk('div',{cls:'atk-riga'},[tira,info,mod]));
      if(isOpen){
        const corpo=mk('div',{cls:'atk-corpo'});
        corpo.appendChild(DIV([LBL('Nome'),TI(a.n||'',v=>{C[key][i].n=v;save();},'Nome attacco',{width:'100%'})]));
        corpo.appendChild(GRID([
          DIV([LBL('Caratteristica per colpire'),STATSEL(a.stat||'str',v=>{C[key][i].stat=v;save();render();})]),
          DIV([LBL('Bonus extra'),(()=>{let t;return NI(a.ex||0,v=>{C[key][i].ex=v;save();clearTimeout(t);t=setTimeout(render,700);},undefined,undefined,{width:'100%'});})()]),
          DIV([LBL('Portata'),TI(a.range||'',v=>{C[key][i].range=v;save();},'1,5 m',{})]),
          DIV([LBL('Dado del danno'),TI(a.dmg||'',v=>{C[key][i].dmg=v;save();},'1d8',{})]),
          DIV([LBL('Caratteristica al danno'),STATSEL_DMG(a.dmgStat||a.stat||'str',v=>{C[key][i].dmgStat=v;save();})]),
          DIV([LBL('Tipo di danno'),TI(a.dt||'',v=>{C[key][i].dt=v;save();},'Perforanti',{})]),
          DIV([LBL('Dadi del critico'),TI(a.cd||'',v=>{C[key][i].cd=v;save();},'2d8',{})]),
          DIV([LBL('Padronanza (2024)'),SEL(PADR_IT[a.mastery]||a.mastery||'',[['','Nessuna'],...Object.values(PADR_IT).map(n=>[n,n])],v=>{C[key][i].mastery=v;save();},{width:'100%'})]),
        ],'repeat(auto-fill,minmax(150px,1fr))',10));
        corpo.appendChild(ROW([CHK(!!a.pr,v=>{C[key][i].pr=v;save();render();},'Competenza'),TI(a.nt||'',v=>{C[key][i].nt=v;save();},'Note (proprietà, effetti)',{flex:'1'})],{marginTop:'4px'}));
        const el=mk('button',{cls:'ghost atk-elimina'},['Elimina l\'attacco']);
        el.addEventListener('click',()=>{C[key].splice(i,1);save();render();});
        corpo.appendChild(el);
        card.appendChild(corpo);
      }
      sec.appendChild(card);
    });
    return sec;
  }
  // ── Rage toggle (solo Barbaro) ──
  if(getClassLevel('Barbaro')>0){
    const rageRes=C.res&&C.res.find(r=>r._scalingKey==='rage');
    const rageDmg=rageRes?parseInt((rageRes.die||'+2').replace(/[^0-9]/g,''))||2:2;
    const isRaging=!!C.raging;
    const rageUsesLeft=rageRes?rageRes.cur||0:0;
    const rageMax=rageRes?rageRes.max||2:2;

    const rageCard=CARD([
      ROW([
        mk('span',{style:{color:isRaging?'var(--rl)':'var(--td)',fontFamily:'var(--ft)',fontSize:'12px',letterSpacing:'1px',flex:'1'}},
          [isRaging?'IN FURIA':'FURIA']),
        mk('span',{style:{color:'var(--tk)',fontSize:'10px',marginRight:'8px'}},[rageUsesLeft+'/'+rageMax+' usi']),
        BTN(isRaging?'Termina':'Entra in Furia',()=>{
          if(!isRaging){
            if(rageRes&&rageRes.cur>0){rageRes.cur--;save();}
          }
          C.raging=!isRaging;save();render();
        },isRaging?'sm':'gold sm'),
      ],{justifyContent:'space-between',alignItems:'center',gap:'6px'}),
      isRaging?ROW([
        mk('span',{style:{color:'var(--rl)',fontSize:'10px'}},
          ['+'+rageDmg+' danno corpo a corpo']),
        mk('span',{style:{color:'var(--tk)',fontSize:'10px'}},
          ['Res.: Contundente · Perforante · Tagliente']),
      ],{gap:'12px',marginTop:'6px',flexWrap:'wrap'}):mk('span',{},[]),
    ],{
      border:isRaging?'1px solid var(--rl)':'1px solid var(--border)',
      background:isRaging?'rgba(180,30,30,0.08)':'',
      marginBottom:'8px'
    });
    p.appendChild(rageCard);
  }

  p.appendChild(atkSection(C.wa,'wa','Attacchi'));

  // ── Sezioni Incantesimi (fisse + categorie custom) — solo se hanno incantesimi dentro ──
  if(!C.spellCategories)C.spellCategories=[];
  const ALL_SPELL_CATS=[
    {key:'attack',label:'Incantesimi di Attacco',icon:'',color:'var(--gold)',borderColor:'var(--gd)',empty:'Nessun incantesimo di attacco preparato. Segna la categoria su un incantesimo nella pagina.'},
    {key:'buff',label:'Incantesimi di Buff e Debuff',icon:'',color:'var(--purl)',borderColor:'var(--purl)',empty:'Nessun incantesimo Buff/Debuff preparato. Segna la categoria su un incantesimo nella pagina.'},
    {key:'heal',label:'Incantesimi di Cura',icon:'',color:'var(--greenl)',borderColor:'var(--green)',empty:'Nessun incantesimo di cura preparato. Segna la categoria su un incantesimo nella pagina.'},
    ...C.spellCategories.map(cat=>({key:cat.key,label:'Incantesimi: '+cat.label,icon:'',color:cat.color||'var(--bluel)',borderColor:cat.color||'var(--blue)',empty:null})),
  ];

  let _catMostrate=0;
  const _haIncantesimi=(C.cn||[]).length>0||[1,2,3,4,5,6,7,8,9].some(l=>(C.sl[l]||[]).some(x=>x.pr));
  ALL_SPELL_CATS.forEach(catDef=>{
    const catSpells=[
      ...(C.cn||[]).filter(s=>s.cat===catDef.key),
      ...[1,2,3,4,5,6,7,8,9].flatMap(l=>(C.sl[l]||[])).filter(s=>s.pr&&s.cat===catDef.key)
    ];
    // Si mostrano solo le categorie con incantesimi dentro; se il personaggio ne ha ma nessuno è
    // segnato, una sola tessera spiega come farli comparire qui (vedi sotto).
    if(catSpells.length===0)return;
    _catMostrate++;
    const sec=mk('div',{cls:'card'});
    sec.appendChild(ROW([LBL(catDef.icon+' '+catDef.label,{color:catDef.color})],{marginBottom:'4px'}));
    if(catSpells.length===0){
      sec.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',fontFamily:'var(--fb)',padding:'4px 0'}},[catDef.empty]));
    } else {
      catSpells.forEach(s=>{
        const d=lkS(s.n);const cu=(C.csp||{})[(s.n||'').toLowerCase()]||null;let info=cu||d||{};
        if(cu&&!info.da&&!info.sv&&info.de){const auto=autoDetectSpellDice(info.de);info={...info,da:info.da||auto.da,daHigher:info.daHigher||auto.daHigher,sv:info.sv||auto.sv};}
        const row=mk('div',{cls:'card',style:{marginTop:'6px',padding:'8px',cursor:'pointer',borderColor:catDef.borderColor}});
        row.appendChild(ROW([
          mk('span',{style:{color:catDef.color,fontFamily:'var(--ft)',fontSize:'13px',flex:'1'}},[info.it||s.n]),
          info.lv!==undefined?mk('span',{style:{color:'var(--td)',fontSize:'11px'}},[info.lv===0?'Trucchetto':'Lv '+info.lv]):mk('span',{},['']),
        ]));
        if(info.rituale)row.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'10px',marginTop:'2px',display:'inline-block'}},['✦ Rituale']));
        if(info.da||info.sv){
          const diceBtn=BTN('⚄ Tira',(ev)=>{ev.stopPropagation();showSpellRollPopup(info.it||s.n,info.da||null,info.sv||null,info.lv||0,info.daHigher||null,info.lv===0);},'gold sm',{style:{marginTop:'6px',padding:'2px 10px',fontSize:'11px'}});
          row.appendChild(diceBtn);
        }
        if(info.du)row.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'11px',marginTop:'4px'}},['Durata: '+info.du]));
        row.addEventListener('click',()=>showSpellModal(s.n,true));
        sec.appendChild(row);
      });
    }
    p.appendChild(sec);
  });
  // Incantesimi con usi senza slot (specie, talenti, oggetti, doni del master): sempre qui, anche per chi non ha slot
  const _lvPg=(C.classes||[]).reduce((t,c)=>t+(Number(c.lv)||0),0)||C.lv||1;
  const _pronto=x=>x.usi&&x.usi.max>0&&!(x.dalLiv&&_lvPg<x.dalLiv);
  const _senzaSlot=[];
  (C.cn||[]).forEach((x,i)=>{if(_pronto(x))_senzaSlot.push([x,0,C.cn,i]);});
  [1,2,3,4,5,6,7,8,9].forEach(l=>(C.sl[l]||[]).forEach((x,i)=>{if(_pronto(x))_senzaSlot.push([x,l,C.sl[l],i]);}));
  if(_senzaSlot.length){
    const c=CARD([LBL('Incantesimi senza slot')]);
    _senzaSlot.forEach(([x,l,arr,i])=>c.appendChild(rigaIncantesimo(x,l,arr,i)));
    p.appendChild(c);
  }
  if(_haIncantesimi&&_catMostrate===0)p.appendChild(CARD([LBL('Incantesimi in combattimento'),mk('p',{style:{margin:'0',color:'var(--td)'}},['Nella pagina Incantesimi segna su ogni incantesimo se è di attacco, di cura o di supporto: qui compaiono divisi così, pronti da tirare.'])]));

  // ── Talenti (consultazione) ──
  const selFeats=(C.selectedFeats||[]);
  if(selFeats.length>0){
    p.appendChild(mk('div',{style:{height:'1px',background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'8px 0'}}));
    const featSec=CARD([LBL('Talenti')]);
    const chipsDiv=mk('div',{style:{display:'flex',flexWrap:'wrap',gap:'5px',marginBottom:'4px'}});
    selFeats.forEach(ft=>{
      const chip=mk('div',{style:{display:'inline-flex',alignItems:'center',gap:'4px',border:'1px solid rgba(201,168,76,0.4)',borderRadius:'5px',padding:'3px 8px',cursor:'pointer',background:'rgba(201,168,76,0.06)',fontSize:'12px',fontFamily:'var(--fb)',color:'var(--gl)',userSelect:'none'}});
      chip.appendChild(mk('span',null,[ft.name]));
      if(ft.ed&&ft.ed!=='Custom')chip.appendChild(mk('span',{style:{fontSize:'9px',color:'var(--td)',fontFamily:'monospace',borderLeft:'1px solid var(--border)',paddingLeft:'4px',marginLeft:'2px'}},[ft.ed]));
      chip.addEventListener('click',()=>{
        const box=CARD([
          ROW([mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'13px'}},[ft.name]),BTN('✕',closeModal,'ghost sm')],{justifyContent:'space-between',marginBottom:'8px'}),
          ft.ed?mk('span',{style:{fontSize:'10px',color:'var(--td)',fontFamily:'monospace'}},[ft.ed]):mk('span',{},['']),
          mk('div',{style:{color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px',lineHeight:'1.6',marginTop:'8px'}},[ft.desc||''])
        ]);
        showModal(box);
      });
      chipsDiv.appendChild(chip);
    });
    featSec.appendChild(chipsDiv);
    featSec.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'10px',fontFamily:'var(--fb)'}},[selFeats.length+' talento/i — clicca per i dettagli']));
    p.appendChild(featSec);
  }

  // ── Condizioni ──
  p.appendChild(mk('div',{style:{height:'1px',background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'8px 0'}}));
  function showConditionModal(name){
    const ed=C.conditionEdition||'2014';const data=CONDITIONS[name];if(!data)return;
    const text=data[ed]||'Nessuna informazione disponibile.';const lines=text.split('\n');
    const edBadge=mk('span',{style:{background:ed==='2024'?'rgba(74,32,128,0.3)':'rgba(42,107,58,0.3)',border:'1px solid '+(ed==='2024'?'var(--purl)':'var(--green)'),color:ed==='2024'?'var(--purl)':'var(--greenl)',borderRadius:'3px',padding:'0 6px',fontSize:'10px',fontFamily:'monospace'}},[ed]);
    const listEl=mk('ul',{style:{listStyle:'none',padding:'0',margin:'10px 0 0',display:'flex',flexDirection:'column',gap:'5px'}});
    lines.forEach(line=>{const clean=line.replace(/^[•\-]\s*/,'').trim();if(!clean)return;const li=mk('li',{style:{display:'flex',gap:'6px',alignItems:'flex-start',color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px',lineHeight:'1.5'}});li.appendChild(mk('span',{style:{color:'var(--gold)',flexShrink:'0',marginTop:'1px'}},['•']));li.appendChild(mk('span',null,[clean]));listEl.appendChild(li);});
    showModal(CARD([ROW([ROW([mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'13px'}},[name]),edBadge],{gap:'6px'}),BTN('✕',closeModal,'ghost sm')],{justifyContent:'space-between',marginBottom:'8px'}),listEl]));
  }
  function buildConditionsCard(){
    const condCard=CARD([]);condCard.innerHTML='';
    const ed=C.conditionEdition||'2014';
    const hdrRow=ROW([LBL('Condizioni',{marginBottom:'0'}),ROW([mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['Edizione:']),(()=>{const b14=mk('button',{cls:'sm'+(ed==='2014'?' gold':''),style:{padding:'2px 8px',fontSize:'11px'}},[' 2014 ']);const b24=mk('button',{cls:'sm'+(ed==='2024'?' gold':''),style:{padding:'2px 8px',fontSize:'11px'}},[' 2024 ']);b14.addEventListener('click',()=>{C.conditionEdition='2014';save();const nc=buildConditionsCard();condCard.parentNode.replaceChild(nc,condCard);});b24.addEventListener('click',()=>{C.conditionEdition='2024';save();const nc=buildConditionsCard();condCard.parentNode.replaceChild(nc,condCard);});return ROW([b14,b24],{gap:'4px'});})()],{gap:'6px'})],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'});
    condCard.appendChild(hdrRow);
    const allConds=Object.keys(CONDITIONS);const active=C.conditions||[];
    const grid=mk('div',{style:{display:'flex',flexWrap:'wrap',gap:'5px',marginBottom:'8px'}});
    allConds.forEach(name=>{const isActive=active.includes(name);const chip=mk('div',{style:{display:'inline-flex',alignItems:'center',gap:'4px',border:'1px solid '+(isActive?'var(--rl)':'var(--border)'),borderRadius:'5px',padding:'3px 8px',cursor:'pointer',background:isActive?'rgba(139,32,32,0.25)':'rgba(0,0,0,0.2)',fontSize:'12px',fontFamily:'var(--fb)',color:isActive?'var(--rl)':'var(--td)',transition:'all 0.15s',userSelect:'none'}});if(isActive)chip.appendChild(mk('span',{style:{fontSize:'10px'}},['✦']));chip.appendChild(mk('span',null,[name]));chip.addEventListener('click',()=>{const idx=(C.conditions||[]).indexOf(name);if(idx>=0)C.conditions.splice(idx,1);else{if(!C.conditions)C.conditions=[];C.conditions.push(name);}save();const nc=buildConditionsCard();condCard.parentNode.replaceChild(nc,condCard);});grid.appendChild(chip);});
    condCard.appendChild(grid);
    if(active.length>0){condCard.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',fontFamily:'var(--ft)',letterSpacing:'1.5px',textTransform:'uppercase',marginBottom:'5px'}},['Attive — clicca per effetti']));const activeList=mk('div',{style:{display:'flex',flexDirection:'column',gap:'4px'}});active.forEach(name=>{const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',background:'rgba(139,32,32,0.15)',border:'1px solid var(--rl)',borderRadius:'5px',padding:'5px 8px',cursor:'pointer'}});row.appendChild(mk('span',{style:{color:'var(--rl)',fontSize:'14px'}},['!']));row.appendChild(mk('span',{style:{color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px',flex:'1'}},[name]));row.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['ℹ']));row.addEventListener('click',()=>showConditionModal(name));activeList.appendChild(row);});condCard.appendChild(activeList);}
    else{condCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',fontFamily:'var(--fb)',textAlign:'center',padding:'4px 0'}},['Nessuna condizione attiva']));}
    return condCard;
  }
  p.appendChild(buildConditionsCard());

  // ── Resistenze, Immunità, Vulnerabilità ──
  const DAMAGE_TYPES=['Acido','Freddo','Fuoco','Fulmine','Forza','Necrotici','Radianti','Psichici','Sonoro','Tuono','Veleno','Perforanti','Taglienti','Contundenti','Non magici P/T/C','Veleno Psichico'];
  const CONDITION_TYPES=['Accecato','Affascinato','Afferrato','Ammaliato','Assordato','Avvelenato','Esaurito','Incapacitato','Incaprettato','Invisibile','Paralizzato','Paura','Pietrificato','Privo di Sensi','Prono','Rallentato','Spaventato','Stupefatto','Trattenuto'];
  function buildResCard(){
    const card=CARD([]);
    card.appendChild(LBL('Resistenze e immunità'));
    [
      {key:'resistances',label:'Resistenze',color:'var(--greenl)',bg:'rgba(42,107,58,0.15)'},
      {key:'immunities',label:'Immunità',color:'var(--gold)',bg:'rgba(201,168,76,0.1)'},
      {key:'vulnerabilities',label:'Vulnerabilità',color:'var(--rl)',bg:'rgba(139,32,32,0.15)'},
    ].forEach(({key,label,color,bg})=>{
      const section=mk('div',{style:{marginTop:'8px'}});
      section.appendChild(mk('div',{style:{color:color,fontSize:'10px',fontFamily:'var(--ft)',letterSpacing:'1px',marginBottom:'4px'}},[label.toUpperCase()]));
      const chips=mk('div',{style:{display:'flex',flexWrap:'wrap',gap:'4px',marginBottom:'4px'}});
      (C[key]||[]).forEach((dtype,di)=>{
        const chip=mk('span',{style:{fontSize:'11px',padding:'2px 8px',borderRadius:'8px',border:'1px solid '+color,color:color,background:bg,display:'inline-flex',alignItems:'center',gap:'4px',cursor:'pointer',userSelect:'none'}});
        chip.appendChild(mk('span',null,[dtype]));
        const x=mk('span',{style:{fontSize:'9px',opacity:'0.7'}},['✕']);
        x.addEventListener('click',()=>{C[key].splice(di,1);save();render();});
        chip.appendChild(x);
        chips.appendChild(chip);
      });
      // Aggiunta tipo danno
      const addSel=mk('select',{style:{fontSize:'11px',background:'var(--card)',border:'1px solid var(--border)',color:'var(--td)',borderRadius:'4px',padding:'2px 4px'}});
      addSel.appendChild(mk('option',{value:''},['+']));
      DAMAGE_TYPES.filter(d=>!(C[key]||[]).includes(d)).forEach(d=>{addSel.appendChild(mk('option',{value:d},[d]));});
      addSel.appendChild(mk('option',{value:'__custom__'},['Personalizzato...']));
      addSel.addEventListener('change',ev=>{
        if(!ev.target.value)return;
        if(ev.target.value==='__custom__'){
          const v=prompt('Tipo di danno personalizzato:');
          if(v){if(!C[key])C[key]=[];C[key].push(v);save();render();}
        } else {
          if(!C[key])C[key]=[];C[key].push(ev.target.value);save();render();
        }
        ev.target.value='';
      });
      chips.appendChild(addSel);
      section.appendChild(chips);
      card.appendChild(section);
    });
    // Sezione immunità condizioni
    const condImmSec=mk('div',{style:{marginTop:'8px'}});
    condImmSec.appendChild(mk('div',{style:{color:'var(--gold)',fontSize:'10px',fontFamily:'var(--ft)',letterSpacing:'1px',marginBottom:'4px'}},['IMMUNITÀ CONDIZIONI']));
    const condChips=mk('div',{style:{display:'flex',flexWrap:'wrap',gap:'4px',marginBottom:'4px'}});
    if(!C.condImmunities)C.condImmunities=[];
  if(!C.equip)C.equip={armor:'',shield:false};
    (C.condImmunities||[]).forEach((cond,ci2)=>{
      const chip=mk('span',{style:{fontSize:'11px',padding:'2px 8px',borderRadius:'8px',border:'1px solid var(--gold)',color:'var(--gold)',background:'rgba(201,168,76,0.1)',display:'inline-flex',alignItems:'center',gap:'4px',cursor:'pointer'}});
      chip.appendChild(mk('span',null,[cond]));
      const x=mk('span',{style:{fontSize:'9px',opacity:'0.7'}},['✕']);
      x.addEventListener('click',()=>{C.condImmunities.splice(ci2,1);save();render();});
      chip.appendChild(x);
      condChips.appendChild(chip);
    });
    const condSel=mk('select',{style:{fontSize:'11px',background:'var(--card)',border:'1px solid var(--border)',color:'var(--td)',borderRadius:'4px',padding:'2px 4px'}});
    condSel.appendChild(mk('option',{value:''},['+']));
    CONDITION_TYPES.filter(c=>!(C.condImmunities||[]).includes(c)).forEach(c=>{condSel.appendChild(mk('option',{value:c},[c]));});
    condSel.addEventListener('change',ev=>{
      if(!ev.target.value)return;
      if(!C.condImmunities)C.condImmunities=[];
      C.condImmunities.push(ev.target.value);save();render();
      ev.target.value='';
    });
    condChips.appendChild(condSel);
    condImmSec.appendChild(condChips);
    card.appendChild(condImmSec);
    return card;
  }
  p.appendChild(buildResCard());

  return p;
}

// Costruisce le opzioni categoria per gli incantesimi: fisse + custom create dall'utente
function buildSpellCatOptions(currentVal, selectEl){
  if(!C.spellCategories)C.spellCategories=[];
  const fixed=[['','—'],['attack','Attacco'],['buff','Buff e Debuff'],['heal','Cura']];
  const custom=C.spellCategories.map(cat=>[cat.key,cat.label]);
  [...fixed,...custom,['__new__','+ Nuova categoria...']].forEach(([v,lb])=>{
    const o=mk('option',{value:v},[lb]);
    if(currentVal===v)o.selected=true;
    selectEl.appendChild(o);
  });
}
function promptNewSpellCategory(onCreated){
  const label=prompt('Nome della nuova categoria (es. "Controllo", "Tiro Salvezza"):');
  if(!label||!label.trim())return null;
  const key='custom_'+label.trim().toLowerCase().replace(/[^a-z0-9]+/g,'_');
  if(!C.spellCategories)C.spellCategories=[];
  if(!C.spellCategories.find(c=>c.key===key)){
    const colors=['var(--bluel)','var(--purl)','var(--greenl)','#e8a030','var(--rl)'];
    const color=colors[C.spellCategories.length%colors.length];
    C.spellCategories.push({key,label:label.trim(),color});
  }
  save();
  if(onCreated)onCreated(key);
  return key;
}

// Usi gratuiti degli incantesimi che non vengono dalla classe (specie, talento, oggetto, dono del master):
// s.usi={max,u,ric} con ric 'lungo' | 'breve' (torna anche col lungo) | 'alba' (col riposo lungo) | 'mai' (cariche finite)
function ricaricaUsiIncantesimi(restType){
  const tutti=[...(C.cn||[]),...[1,2,3,4,5,6,7,8,9].flatMap(l=>(C.sl&&C.sl[l])||[])];
  tutti.forEach(x=>{
    if(!x.usi||!x.usi.max)return;
    const r=x.usi.ric||'lungo';
    if(r==='mai')return;
    if(restType==='long'||(restType==='short'&&r==='breve'))x.usi.u=0;
  });
}
const FONTI_INC=['Classe','Specie','Talento','Oggetto magico','Dono del master','Altro'];
const RIC_INC={lungo:'per riposo lungo',breve:'per riposo breve',alba:'all\'alba',mai:'cariche, non tornano'};
// Una riga di incantesimo, come gli elenchi di Pocket GM Screen: a sinistra "preparato",
// al centro nome e dati in chiaro (tempo, gittata, concentrazione, componenti),
// a destra Tira e la categoria per la pagina Combattimento.
const TEMPO_LANCIO={A:'1 azione',AB:'azione bonus',R:'reazione'};
function rigaIncantesimo(s,l,arr,i){
  const db=lkS(s.n);const cu=(C.csp||{})[(s.n||'').toLowerCase()]||null;let d=cu||db;
  if(cu&&!d.da&&!d.sv&&d.de){const auto=autoDetectSpellDice(d.de);d={...d,da:d.da||auto.da,daHigher:d.daHigher||auto.daHigher,sv:d.sv||auto.sv};}
  const nome=cu?.it||d?.it||s.n;
  const row=mk('div',{cls:'inc'+(l>0&&!s.pr?' non-pronto':'')});
  if(l>0){
    const pr=mk('button',{cls:'inc-pr'+(s.pr?' on':''),title:s.pr?'Preparato: tocca per toglierlo':'Non preparato: tocca per prepararlo','aria-pressed':s.pr?'true':'false','aria-label':'Preparato'});
    pr.addEventListener('click',()=>{arr[i].pr=!s.pr;save();render();});
    row.appendChild(pr);
  } else row.appendChild(mk('span',{cls:'inc-pr fisso',title:'I trucchetti sono sempre pronti','aria-hidden':'true'}));
  const centro=mk('div',{cls:'inc-centro'});
  const nm=mk('button',{cls:'inc-nome',title:'Apri la descrizione'},[nome]);
  nm.addEventListener('click',()=>showSpellModal(s.n));
  centro.appendChild(nm);
  const dati=[];
  if(d?.ca)dati.push(TEMPO_LANCIO[d.ca]||d.ca);
  if(d?.ra)dati.push(d.ra);
  if(d?.du&&d.du.includes('Conc'))dati.push(mk('span',{cls:'inc-conc'},['concentrazione']));
  if(d?.rituale)dati.push(mk('span',{cls:'inc-conc'},['rituale']));
  if(d?.co)dati.push(d.co.split(',').map(c=>c.trim().split(' ')[0]).filter(Boolean).join(', '));
  if(!d)dati.push('fuori dall\'elenco SRD');
  centro.appendChild(mk('div',{cls:'inc-dati'},dati.map(x=>x instanceof Node?x:mk('span',{},[x]))));
  const lvPg=(C.classes||[]).reduce((a,c)=>a+(Number(c.lv)||0),0)||C.lv||1;
  const extra=[];
  if(s.fonte&&s.fonte!=='Classe')extra.push(mk('span',{cls:'inc-fonte'},[s.da?s.fonte+': '+s.da:s.fonte]));
  if(s.dalLiv&&lvPg<s.dalLiv)extra.push(mk('span',{cls:'inc-attesa'},['dal '+s.dalLiv+'° livello']));
  if(s.usi&&s.usi.max>0){
    const usi=mk('span',{cls:'inc-usi',title:'Usi senza slot: tocca un cerchio quando lo lanci'});
    for(let k=0;k<s.usi.max;k++){
      const pieno=k>=(s.usi.u||0);
      const c=mk('button',{cls:'inc-uso'+(pieno?'':' usato'),'aria-label':pieno?'Uso disponibile':'Uso speso'});
      c.addEventListener('click',()=>{arr[i].usi.u=pieno?(s.usi.u||0)+1:Math.max(0,(s.usi.u||0)-1);save();render();});
      usi.appendChild(c);
    }
    usi.appendChild(mk('span',{},[(s.usi.max===1?'1 volta ':s.usi.max+' volte ')+'senza slot '+(RIC_INC[s.usi.ric||'lungo']||'')]));
    extra.push(usi);
  }
  if(extra.length)centro.appendChild(mk('div',{cls:'inc-extra'},extra));
  if(s._apri){
    const det=mk('div',{cls:'inc-det'});
    const fSel=SEL(s.fonte||'Classe',FONTI_INC.map(f=>[f,f]),v=>{arr[i].fonte=v;save();render();},{});
    det.appendChild(mk('label',{},[mk('span',{},['Da dove viene']),fSel]));
    det.appendChild(mk('label',{},[mk('span',{},['Nome (oggetto, talento…)']),TI(s.da||'',v=>{arr[i].da=v;save();},'Anello di…',{})]));
    det.appendChild(mk('label',{},[mk('span',{},['Usi senza slot']),NI(s.usi?.max||0,v=>{arr[i].usi={max:Math.max(0,v),u:Math.min(s.usi?.u||0,Math.max(0,v)),ric:s.usi?.ric||'lungo'};save();render();},0,20,{})]));
    det.appendChild(mk('label',{},[mk('span',{},['Gli usi tornano']),SEL(s.usi?.ric||'lungo',Object.entries(RIC_INC).map(([k,v])=>[k,v]),v=>{arr[i].usi={...(s.usi||{max:1,u:0}),ric:v};save();render();},{})]));
    det.appendChild(mk('label',{},[mk('span',{},['Dal livello']),NI(s.dalLiv||1,v=>{arr[i].dalLiv=v>1?v:undefined;save();},1,20,{})]));
    centro.appendChild(det);
  }
  row.appendChild(centro);
  const destra=mk('div',{cls:'inc-destra'});
  if(d?.da||d?.sv){const t=mk('button',{cls:'inc-tira'},['Tira']);t.addEventListener('click',()=>showSpellRollPopup(nome,d?.da||null,d?.sv||null,l,d?.daHigher||null,l===0));destra.appendChild(t);}
  const catSel=mk('select',{cls:'inc-cat','aria-label':'Dove compare in Combattimento',title:'Dove compare in Combattimento'});
  buildSpellCatOptions(s.cat||'',catSel);
  if(catSel.options[0])catSel.options[0].textContent='Categoria';
  catSel.addEventListener('change',ev=>{
    if(ev.target.value==='__new__'){const k=promptNewSpellCategory();if(k){arr[i].cat=k;render();}else{ev.target.value=s.cat||'';}return;}
    arr[i].cat=ev.target.value;save();
  });
  destra.appendChild(catSel);
  const ap=mk('button',{cls:'inc-via ghost',title:'Da dove viene e usi senza slot','aria-label':'Dettagli di '+nome,'aria-expanded':s._apri?'true':'false'},[s._apri?'Fatto':'Dettagli']);
  ap.addEventListener('click',()=>{arr[i]._apri=!s._apri;save();render();});
  destra.appendChild(ap);
  const x=mk('button',{cls:'inc-via ghost',title:'Togli dalla scheda','aria-label':'Togli '+nome},['×']);
  x.addEventListener('click',()=>{arr.splice(i,1);save();render();});
  destra.appendChild(x);
  row.appendChild(destra);
  return row;
}
function pgSpells(){
  const spMod=sm(C[C.sca]||10);
  const p=mk('div',{cls:'page'});
  const caMap={A:'A',AB:'AB',R:'R'};
  const caCls={A:'cbA',AB:'cbAB',R:'cbR'};
  // Stato ricerca incantesimi
  if(!C._spellSearch)C._spellSearch='';
  const spSearchInp=mk('input',{type:'text',id:'spell-search-inp',placeholder:'Cerca incantesimo...',value:C._spellSearch||'',style:{width:'100%',fontSize:'13px',padding:'5px 8px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'6px',color:'var(--text)',marginBottom:'8px'}});
  const spHint=mk('div',{style:{color:'var(--tk)',fontSize:'10px',marginBottom:'8px',lineHeight:'1.5',padding:'4px 6px',background:'rgba(201,168,76,0.06)',borderRadius:'4px',border:'1px solid rgba(201,168,76,0.15)'}},
    ['Il cerchio a sinistra dice se è preparato. Per vederlo anche in Combattimento scegli una categoria (Attacco, Buff e Debuff, Cura). Con Dettagli dici da dove viene (specie, talento, oggetto, dono del master) e quante volte si lancia senza slot.']
  );
  spSearchInp.addEventListener('input',ev=>{
    C._spellSearch=ev.target.value;
    // Non chiamare render() — aggiorna solo i risultati
    clearTimeout(window._spSearchTimer);
    window._spSearchTimer=setTimeout(()=>{
      const cur=document.activeElement;
      const curSel=[cur?.selectionStart,cur?.selectionEnd];
      render();
      // Riporta focus e cursore
      const newInp=document.querySelector('#spell-search-inp');
      if(newInp){newInp.focus();try{newInp.setSelectionRange(curSel[0],curSel[1]);}catch(e){}}
    },300);
  });
  const spQ=(C._spellSearch||'').toLowerCase().trim();

  // Incantatore - DC e bonus attacco con modificatori addizionali
  if(!C.dcMods)C.dcMods=[];
  if(!C.attMods)C.attMods=[];
  const dcBase=8+(C.prof||2)+spMod;
  const dcTotal=dcBase+(C.dcMods||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);
  const attBase=(C.prof||2)+spMod;
  const attTotal=attBase+(C.attMods||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);
  const scaOpts=[['str','FOR'],['dex','DES'],['con','COS'],['int','INT'],['wis','SAG'],['cha','CAR']];

  function modSection(label,mods,key,total,baseVal){
    const modsDiv=mk('div',{style:{flex:'1',minWidth:'0'}});
    function refresh(){
      modsDiv.innerHTML='';
      const t=baseVal+(C[key]||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);
      modsDiv.appendChild(ROW([
        LBL(label,{flex:'1',minWidth:'0',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}),
        mk('div',{id:'spell-'+key+'-total',style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'20px',lineHeight:'1',flexShrink:'0'}},[String(t)]),
        BTN('+',()=>{C[key].push({n:'',v:0,on:false});save();refresh();},'sm ghost',{style:{flexShrink:'0',marginLeft:'4px'}})
      ],{alignItems:'center',gap:'4px',marginBottom:'4px'}));
      (C[key]||[]).forEach((m,i)=>{
        // Campo nome + valore su una riga, con nome che prende tutto lo spazio
        const vInp=mk('input',{type:'number',value:String(m.v||0),style:{width:'48px',textAlign:'center',padding:'4px 2px',border:'1px solid var(--border)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--text)',fontSize:'13px',boxSizing:'border-box',flexShrink:'0'}});
        vInp.addEventListener('input',ev=>{C[key][i].v=Number(ev.target.value)||0;save();refresh();});
        modsDiv.appendChild(ROW([
          CHK(!!m.on,v=>{C[key][i].on=v;save();refresh();}),
          TI(m.n||'',v=>{C[key][i].n=v;save();},'Nome',{flex:'1',fontSize:'13px',minWidth:'0'}),
          vInp,
          BTN('✕',()=>{C[key].splice(i,1);save();refresh();},'ghost sm')
        ],{marginBottom:'4px',gap:'4px',alignItems:'center'}));
      });
    }
    refresh();
    return modsDiv;
  }

  const scaCard=CARD([
    ROW([LBL('Caratteristica Incantatore'),SEL(C.sca,scaOpts,v=>{C.sca=v;save();render();},{})],{gap:'8px',marginBottom:'10px',alignItems:'center'}),
    mk('div',{style:{display:'flex',flexDirection:'column',gap:'12px'}},
      [modSection('DC Incantesimi','dcMods','dcMods',dcTotal,dcBase),
       modSection('Bonus Attacco','attMods','attMods',attTotal,attBase)]
    )
  ]);
  p.appendChild(scaCard);

  // Slot incantesimi
  const slotDiv=mk('div',{style:{marginTop:'6px'}});

  function buildSlotRow(lv,container){
    container.innerHTML='';
    const s=C.ss[lv]||{m:0,u:0};
    const avail=Math.max(0,s.m-s.u);
    // Dots (display only)
    const dotsDiv=mk('div',{style:{display:'flex',gap:'3px',flex:'1'}});
    for(let i=0;i<s.m;i++){
      dotsDiv.appendChild(mk('div',{cls:'slotc'+(i<avail?'':' used')}));
    }
    const cntEl=mk('span',{style:{color:avail===0&&s.m>0?'var(--rl)':'var(--td)',fontFamily:'var(--ft)',fontSize:'11px',minWidth:'32px',textAlign:'center'}},[avail+'/'+s.m]);
    const usaBtn=mk('button',{cls:'sm',style:{padding:'1px 6px',fontSize:'10px',opacity:avail===0?0.5:1}},['Usa']);
    usaBtn.addEventListener('click',()=>{if(C.ss[lv].u<C.ss[lv].m){C.ss[lv].u++;save();buildSlotRow(lv,container);}});
    const recBtn=mk('button',{cls:'sm ghost',style:{padding:'1px 5px',fontSize:'13px',opacity:s.u===0?0.4:1}},['↺']);
    recBtn.addEventListener('click',()=>{if(C.ss[lv].u>0){C.ss[lv].u--;save();buildSlotRow(lv,container);}});
    const maxI=mk('input',{type:'number',value:String(s.m),style:{width:'32px',fontSize:'11px',textAlign:'center',padding:'2px 4px'}});
    maxI.addEventListener('input',ev=>{
      const v=Math.max(0,Math.min(9,Number(ev.target.value)||0));
      C.ss[lv]={...C.ss[lv],m:v};
      if(C.ss[lv].u>v)C.ss[lv].u=v;
      save();
      // Update dots and counter WITHOUT rebuilding the row (keeps keyboard open)
      const s2=C.ss[lv];
      const avail2=Math.max(0,s2.m-s2.u);
      dotsDiv.innerHTML='';
      for(let i=0;i<s2.m;i++)dotsDiv.appendChild(mk('div',{cls:'slotc'+(i<avail2?'':' used')}));
      cntEl.textContent=avail2+'/'+s2.m;
      cntEl.style.color=avail2===0&&s2.m>0?'var(--rl)':'var(--td)';
    });
    container.appendChild(mk('span',{style:{color:'var(--td)',fontFamily:'var(--ft)',fontSize:'10px',width:'30px',flexShrink:0}},['Lv '+lv]));
    container.appendChild(dotsDiv);
    container.appendChild(cntEl);
    container.appendChild(usaBtn);
    container.appendChild(recBtn);
    container.appendChild(mk('span',{style:{color:'var(--tk)',fontSize:'10px',flexShrink:0}},['max']));
    container.appendChild(maxI);
  }

  for(let l=1;l<=9;l++){
    const rowEl=mk('div',{cls:'row',style:{marginBottom:'5px'}});
    buildSlotRow(l,rowEl);
    // Si vedono solo i livelli che hai; gli altri compaiono con Modifica (per multiclasse, oggetti, livelli nuovi)
    if(!C._slotMod&&!(C.ss[l]&&C.ss[l].m>0))rowEl.style.display='none';
    slotDiv.appendChild(rowEl);
  }
  const _nessunoSlot=![1,2,3,4,5,6,7,8,9].some(l=>C.ss[l]&&C.ss[l].m>0);
  const slotModBtn=mk('button',{cls:'ghost sm'},[C._slotMod?'Fatto':'Modifica']);
  slotModBtn.addEventListener('click',()=>{C._slotMod=!C._slotMod;save();render();});

  const resetBtn=mk('button',{cls:'sm',style:{width:'100%',marginTop:'8px',color:'var(--greenl)',borderColor:'var(--green)',background:'rgba(42,107,58,0.15)'}},['↺ Riposo lungo — Recupera tutti gli slot']);
  resetBtn.addEventListener('click',()=>{
    for(let l=1;l<=9;l++){if(C.ss[l])C.ss[l].u=0;}
    ricaricaUsiIncantesimi('long');
    save();render();
    Array.from(slotDiv.children).forEach((rowEl,idx)=>buildSlotRow(idx+1,rowEl));
  });

  p.appendChild(CARD([ROW([LBL('Slot incantesimo'),slotModBtn],{justifyContent:'space-between',alignItems:'center'}),
    _nessunoSlot&&!C._slotMod?mk('p',{style:{margin:'0',color:'var(--td)'}},['Non hai slot: gli incantesimi di specie, talenti o oggetti si lanciano con i loro usi senza slot. Se ne ottieni (multiclasse, livelli), aggiungili con Modifica.']):slotDiv,
    _nessunoSlot&&!C._slotMod?null:resetBtn]));

  // ── Slot Patto Warlock (Pact Magic) — visibile solo se il personaggio ha livelli Warlock ──
  (()=>{
    const wlLv=getWarlockLevel();
    if(wlLv<=0)return;
    const pactTable=pactMagicTable(wlLv);
    if(!C.pactMagic)C.pactMagic={lv:1,m:0,u:0};
    C.pactMagic.m=pactTable.m;
    C.pactMagic.lv=pactTable.lv;
    if(C.pactMagic.u>C.pactMagic.m)C.pactMagic.u=C.pactMagic.m;
    save();

    const pactAvail=Math.max(0,C.pactMagic.m-C.pactMagic.u);

    // Dots slot patto
    const pactDotsDiv=mk('div',{style:{display:'flex',gap:'3px',flex:'1'}});
    for(let i=0;i<C.pactMagic.m;i++){
      pactDotsDiv.appendChild(mk('div',{cls:'slotc'+(i<pactAvail?'':' used')}));
    }
    const pactCntEl=mk('span',{style:{color:pactAvail===0&&C.pactMagic.m>0?'var(--rl)':'var(--purl)',fontFamily:'var(--ft)',fontSize:'11px',minWidth:'32px',textAlign:'center'}},[pactAvail+'/'+C.pactMagic.m]);

    function refreshPactRow(){
      const av=Math.max(0,C.pactMagic.m-C.pactMagic.u);
      pactCntEl.textContent=av+'/'+C.pactMagic.m;
      pactCntEl.style.color=av===0&&C.pactMagic.m>0?'var(--rl)':'var(--purl)';
      pactDotsDiv.innerHTML='';
      for(let i=0;i<C.pactMagic.m;i++)pactDotsDiv.appendChild(mk('div',{cls:'slotc'+(i<av?'':' used')}));
    }

    const usaPact=mk('button',{cls:'sm',style:{padding:'1px 6px',fontSize:'10px',opacity:pactAvail===0?0.5:1}},['Usa']);
    usaPact.addEventListener('click',()=>{if(C.pactMagic.u<C.pactMagic.m){C.pactMagic.u++;save();refreshPactRow();}});
    const recPact=mk('button',{cls:'sm ghost',style:{padding:'1px 5px',fontSize:'13px',opacity:C.pactMagic.u===0?0.4:1}},['↺']);
    recPact.addEventListener('click',()=>{if(C.pactMagic.u>0){C.pactMagic.u--;save();refreshPactRow();}});

    const pactRow=mk('div',{cls:'row',style:{marginBottom:'5px',borderTop:'1px solid rgba(138,80,192,0.3)',paddingTop:'6px',marginTop:'4px'}});
    pactRow.appendChild(mk('span',{style:{color:'var(--purl)',fontFamily:'var(--ft)',fontSize:'10px',width:'30px',flexShrink:0}},['P']));
    pactRow.appendChild(pactDotsDiv);
    pactRow.appendChild(pactCntEl);
    pactRow.appendChild(usaPact);
    pactRow.appendChild(recPact);
    pactRow.appendChild(mk('span',{style:{color:'var(--tk)',fontSize:'10px',flexShrink:0}},['Lv '+C.pactMagic.lv]));

    const pactNote=mk('div',{style:{color:'var(--tk)',fontSize:'10px',marginTop:'4px'}},['Slot Patto Warlock (Lv '+C.pactMagic.lv+') — si ricaricano col Riposo Breve']);
    const resetPactBtn=mk('button',{cls:'sm',style:{width:'100%',marginTop:'6px',color:'var(--purl)',borderColor:'var(--pur)',background:'rgba(74,32,128,0.1)'}},['↺ Riposo Breve — Recupera slot patto']);
    resetPactBtn.addEventListener('click',()=>{C.pactMagic.u=0;save();refreshPactRow();});
    p.appendChild(CARD([LBL('Slot Patto Warlock'),pactRow,pactNote,resetPactBtn],{border:'1px solid rgba(138,80,192,0.4)'}));
  })();

  // Aggiungi con ricerca autocomplete
  let newLv=0,newN='';
  if(!C.spellEdition)C.spellEdition='2014';

  const edSel=SEL(C.spellEdition,[['2014','SRD 2014'],['2024','SRD 2024']],v=>{C.spellEdition=v;save();render();},{});

  const suggestDiv=mk('div',{style:{position:'absolute',left:0,right:0,top:'100%',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',zIndex:200,maxHeight:'180px',overflowY:'auto',display:'none'}});

  const nInp=TI('',v=>{
    newN=v;
    // Show suggestions
    const SRD=C.spellEdition==='2024'?SRD24:SRD14;
    const q=v.toLowerCase().trim();
    suggestDiv.innerHTML='';
    if(q.length<2){suggestDiv.style.display='none';return;}
    const matches=Object.entries(SRD).filter(([k,sp])=>sp.it.toLowerCase().includes(q)||k.includes(q)).slice(0,8);
    if(!matches.length){suggestDiv.style.display='none';return;}
    matches.forEach(([k,sp])=>{
      const item=mk('div',{style:{padding:'6px 10px',cursor:'pointer',borderBottom:'1px solid var(--border)',fontSize:'12px',color:'var(--text)',fontFamily:'var(--fb)'}},
        [sp.it+(sp.lv===0?' (Trucchetto)':' (Lv '+sp.lv+')')]);
      item.addEventListener('mousedown',ev=>{ev.preventDefault();});
      item.addEventListener('click',()=>{
        nInp.value=sp.it;newN=sp.it;
        // Auto-set level
        const lvOpts=Array.from(lvSel.options);
        lvSel.value=String(sp.lv);newLv=sp.lv;
        suggestDiv.style.display='none';
      });
      item.addEventListener('mouseover',()=>item.style.background='rgba(201,168,76,0.15)');
      item.addEventListener('mouseout',()=>item.style.background='');
      suggestDiv.appendChild(item);
    });
    suggestDiv.style.display='block';
  },'Nome incantesimo...',{flex:'1'});

  nInp.addEventListener('blur',()=>setTimeout(()=>suggestDiv.style.display='none',200));

  const lvSel=mk('select',{style:{background:'var(--card)',border:'1px solid var(--border)',color:'var(--text)',borderRadius:'4px',padding:'4px',fontSize:'12px',width:'80px'}});
  lvSel.appendChild(mk('option',{value:'0'},['Trucchetto']));
  for(let l=1;l<=9;l++)lvSel.appendChild(mk('option',{value:String(l)},['Lv '+l]));
  lvSel.addEventListener('change',ev=>newLv=Number(ev.target.value));

  const fonteSel=mk('select',{'aria-label':'Da dove viene',title:'Da dove viene: classe, specie, talento, oggetto magico, dono del master',style:{width:'auto'}});
  FONTI_INC.forEach(f=>fonteSel.appendChild(mk('option',{value:f},[f==='Classe'?'Dalla classe':f])));
  const inputWrap=mk('div',{style:{flex:'1',position:'relative',minWidth:'180px'}});
  inputWrap.appendChild(nInp);
  inputWrap.appendChild(suggestDiv);

  p.appendChild(CARD([
    ROW([LBL('Aggiungi Incantesimo'),ROW([mk('span',{style:{color:'var(--td)',fontSize:'11px'}},['Edizione:']),edSel],{gap:'4px'})],{justifyContent:'space-between',alignItems:'center'}),
    ROW([lvSel,inputWrap,fonteSel,BTN('+',()=>{
      const n=nInp.value.trim();if(!n)return;
      const lv=Number(lvSel.value)||newLv;
      const f=fonteSel.value;
      // Classe: come prima. Altre origini (specie, talento, oggetto, dono del master): sempre pronto,
      // un uso senza slot al riposo lungo, e i dettagli aperti per dire quale oggetto o talento.
      const extra=f==='Classe'?{}:{fonte:f,_apri:true,...(lv>0?{pr:true,usi:{max:1,u:0,ric:'lungo'}}:{})};
      if(lv===0)C.cn.push({n,...extra});else C.sl[lv].push({n,pr:false,...extra});
      nInp.value='';suggestDiv.style.display='none';save();render();
    },'gold')],{marginTop:'6px',gap:'6px'})
  ]));

  // Barra ricerca incantesimi
  p.appendChild(spSearchInp);
  p.appendChild(spHint);

  // Trucchetti
  const filteredCn=(C.cn||[]).filter((s,_i)=>!spQ||s.n.toLowerCase().includes(spQ)||(lkS(s.n)?.it||'').toLowerCase().includes(spQ));
  if(filteredCn.length>0){
    const tCard=CARD([LBL('Trucchetti')]);
    filteredCn.forEach((s)=>{
      const i=(C.cn||[]).indexOf(s);
      tCard.appendChild(rigaIncantesimo(s,0,C.cn,i));
    });
    p.appendChild(tCard);
  }

  // Livelli
  for(let l=1;l<=9;l++){
    const list=(C.sl[l]||[]).filter(s=>!spQ||s.n.toLowerCase().includes(spQ)||(lkS(s.n)?.it||'').toLowerCase().includes(spQ));
    if(!list.length&&!(C.ss[l]?.m))continue;
    const lCard=CARD([LBL('Livello '+l)]);
    list.forEach((s)=>{
      const i=(C.sl[l]||[]).indexOf(s);
      lCard.appendChild(rigaIncantesimo(s,l,C.sl[l],i));
    });
    p.appendChild(lCard);
  }
  return p;
}

function pgInventory(){
  const attCnt=(C.mi||[]).filter(i=>i.attuned===true).length;
  const slots=C.ats||3;
  const p=mk('div',{cls:'page'});
  if(!C._invSearch)C._invSearch='';
  const invQ=(C._invSearch||'').toLowerCase().trim();
  const invSearchInp=mk('input',{type:'text',id:'inv-search-inp',placeholder:'Cerca oggetto...',value:C._invSearch||'',style:{width:'100%',fontSize:'13px',padding:'5px 8px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'6px',color:'var(--text)',marginBottom:'8px'}});
  invSearchInp.addEventListener('input',ev=>{
    C._invSearch=ev.target.value;
    clearTimeout(window._invSearchTimer);
    window._invSearchTimer=setTimeout(()=>{
      const pos=[document.activeElement?.selectionStart,document.activeElement?.selectionEnd];
      render();
      const newInp=document.querySelector('#inv-search-inp');
      if(newInp){newInp.focus();try{newInp.setSelectionRange(pos[0],pos[1]);}catch(e){}}
    },300);
  });

  // Monete — due portafogli separati
  if(!C.coins)C.coins={pp:0,gp:0,ep:0,sp:0,cp:0};
  // Migrazione: converti vecchio sistema a nuovo
  if(C.coins.coinsBag!==undefined){
    delete C.coins.coinsBag;
  }
  ['pp','gp','ep','sp','cp'].forEach(k=>{
    if(C.coins[k+'Bag']!==undefined&&typeof C.coins[k+'Bag']==='boolean'){
      // Vecchio sistema: bool → converti in quantità (sposta tutto)
      if(C.coins[k+'Bag'])C.coins[k+'BagAmt']=C.coins[k]||0;
      delete C.coins[k+'Bag'];
    }
    if(C.coins[k+'BagAmt']===undefined)C.coins[k+'BagAmt']=0;
  });

  const COIN_LABELS={pp:'MP',gp:'MO',ep:'ME',sp:'MA',cp:'MR'};
  const COIN_COLORS={pp:'#a8a8d8',gp:'var(--gold)',ep:'#90a8b0',sp:'#b8b8b8',cp:'#c87040'};

  const coinsCard=CARD([]);
  // Header con due colonne
  coinsCard.appendChild(ROW([
    LBL('Monete',{marginBottom:'0'}),
    mk('div',{style:{display:'flex',gap:'4px',alignItems:'center'}},[ 
      mk('span',{style:{fontSize:'10px',color:'var(--td)',width:'80px',textAlign:'center'}},['  ']),
      mk('span',{style:{fontSize:'10px',color:'var(--bluel)',width:'80px',textAlign:'center'}},['Borsa Conservante']),
    ])
  ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}));

  ['pp','gp','ep','sp','cp'].forEach(k=>{
    const col=COIN_COLORS[k];
    const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'}});
    // Label
    row.appendChild(mk('div',{style:{color:col,fontFamily:'var(--ft)',fontSize:'12px',width:'24px',textAlign:'center',flexShrink:0}},[COIN_LABELS[k]]));
    // Borsello
    const bInput=mk('input',{type:'number',value:String(C.coins[k]||0),min:'0',style:{flex:'1',textAlign:'center',color:col,fontSize:'13px',background:'rgba(0,0,0,0.1)',border:'1px solid var(--border)',borderRadius:'4px',padding:'3px 4px'}});
    bInput.addEventListener('change',ev=>{C.coins[k]=Math.max(0,Number(ev.target.value)||0);save();});
    row.appendChild(bInput);
    // Separatore
    row.appendChild(mk('span',{style:{color:'var(--border)',fontSize:'14px',flexShrink:0}},['|']));
    // Borsa conservante
    const bgInput=mk('input',{type:'number',value:String(C.coins[k+'BagAmt']||0),min:'0',style:{flex:'1',textAlign:'center',color:'var(--bluel)',fontSize:'13px',background:'rgba(74,122,203,0.08)',border:'1px solid var(--bluel)',borderRadius:'4px',padding:'3px 4px'}});
    bgInput.addEventListener('change',ev=>{C.coins[k+'BagAmt']=Math.max(0,Number(ev.target.value)||0);save();});
    row.appendChild(bgInput);
    coinsCard.appendChild(row);
  });

  p.appendChild(coinsCard);

  // ── Aggiungi dal Database (equipaggiamento + oggetti magici SRD 2014/2024) ──
  // Stessa fonte dati del dm-toolkit: si scrive il nome, si scelgono i risultati
  // (oggetti magici ed equipaggiamento mondano separati), e la voce viene creata già
  // compilata nella categoria giusta (Armi/Armature/Inventario/Oggetti Magici) invece
  // di dover ricopiare tutto a mano dal manuale.
  if(!C.itemEdition)C.itemEdition='2014';
  if(!C._itemSearch)C._itemSearch='';
  (()=>{
    const dbCard=CARD([]);
    dbCard.appendChild(ROW([
      LBL('Aggiungi dal Database',{marginBottom:'0'}),
      ROW([
        BTN('2014',()=>{C.itemEdition='2014';save();render();},C.itemEdition==='2014'?'gold sm':'sm ghost'),
        BTN('2024',()=>{C.itemEdition='2024';save();render();},C.itemEdition==='2024'?'gold sm':'sm ghost'),
      ],{gap:'4px'})
    ],{justifyContent:'space-between',alignItems:'center',marginBottom:'6px'}));
    const srchInp=mk('input',{type:'text',placeholder:'Scrivi il nome di un\'arma, oggetto o oggetto magico...',value:C._itemSearch||'',style:{width:'100%',fontSize:'13px',padding:'5px 8px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'6px',color:'var(--text)',boxSizing:'border-box'}});
    dbCard.appendChild(srchInp);
    const resultsDiv=mk('div',{style:{maxHeight:'260px',overflowY:'auto',marginTop:'6px',display:'flex',flexDirection:'column',gap:'3px'}});
    dbCard.appendChild(resultsDiv);

    const CAT_LABEL={wea:'Armi',arm:'Armature',gen:'Inventario'};

    function renderResults(){
      resultsDiv.innerHTML='';
      const q=(C._itemSearch||'').toLowerCase().trim();
      if(!q)return;
      const eqDb=C.itemEdition==='2024'?EQUIP_DB_24:EQUIP_DB_14;
      const mgDb=C.itemEdition==='2024'?MAGIC_DB_24:MAGIC_DB_14;
      const mgMatches=Object.values(mgDb).filter(it=>it.name.toLowerCase().includes(q)).slice(0,20);
      const eqMatches=Object.values(eqDb).filter(it=>it.name.toLowerCase().includes(q)).slice(0,20);
      if(!mgMatches.length&&!eqMatches.length){
        resultsDiv.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',padding:'8px',textAlign:'center'}},['Nessun risultato per "'+q+'" (SRD '+C.itemEdition+')']));
        return;
      }
      mgMatches.forEach(it=>{
        const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'8px',padding:'5px 8px',border:'1px solid var(--border)',borderRadius:'6px'}});
        row.appendChild(mk('span',{style:{flex:'1',fontSize:'12px',color:'var(--purl)',minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},[it.name]));
        row.appendChild(BTN('+',()=>{
          C.mi.push({name:it.name,desc:it.desc,rarity:it.rarity,type:it.type,requiresAttunement:it.requiresAttunement,attuned:false,bagOfHolding:false});
          C._itemSearch='';srchInp.value='';save();render();
        },'sm gold',{flexShrink:0,padding:'2px 10px'}));
        resultsDiv.appendChild(row);
      });
      eqMatches.forEach(it=>{
        const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'8px',padding:'5px 8px',border:'1px solid var(--border)',borderRadius:'6px'}});
        row.appendChild(mk('span',{style:{flex:'1',fontSize:'12px',color:'var(--text)',minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},[it.name]));
        row.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'10px',flexShrink:0}},[CAT_LABEL[it.cat]||CAT_LABEL.gen]));
        row.appendChild(BTN('+',()=>{
          const key=it.cat||'gen';
          if(!C[key])C[key]=[];
          C[key].push({name:it.name,qty:1,weight:it.weight||'',desc:it.desc||''});
          C._itemSearch='';srchInp.value='';save();render();
        },'sm',{flexShrink:0,padding:'2px 10px'}));
        resultsDiv.appendChild(row);
      });
    }
    renderResults();

    srchInp.addEventListener('input',ev=>{
      C._itemSearch=ev.target.value;
      renderResults();
    });

    p.appendChild(dbCard);
  })();

  p.appendChild(invSearchInp);

  // ── EQUIPAGGIAMENTO ──
  if(!C.equip)C.equip={items:[]};
  if(!Array.isArray(C.equip.items))C.equip.items=[];

  function updateEquipCA(){
    let newBase=null,newMod=0;
    (C.equip.items||[]).forEach(it=>{
      if(!it.worn)return;
      if(it.armor_type==='shield'){newMod+=it.ca||0;}
      else if(it.armor_type&&it.armor_type!=='none'){newBase=calcArmorACFromDB(it,sm(C.dex||10));}
    });
    if(newBase!==null)C.bac=newBase;
    const si=(C.acm||[]).findIndex(m=>m._shieldAuto);
    if(newMod>0){if(!C.acm)C.acm=[];if(si>=0){C.acm[si].v=newMod;C.acm[si].on=true;}else C.acm.push({n:'Scudo',v:newMod,on:true,_shieldAuto:true});}
    else{if(si>=0)C.acm[si].on=false;}
  }

  const equipCard=CARD([]);
  equipCard.appendChild(LBL('\u2694 Equipaggiato'));

  // Lista oggetti equipaggiati
  let eqAcBase=null,eqAcMod=0,eqStlDisadv=false;
  const equippedDiv=mk('div',{style:{marginBottom:'8px'}});
  (C.equip.items||[]).forEach((item,ei)=>{
    if(item.worn){
      if(item.armor_type==='shield')eqAcMod+=item.ca||0;
      else if(item.armor_type&&item.armor_type!=='none')eqAcBase=calcArmorACFromDB(item,sm(C.dex||10));
      if(item.stealth)eqStlDisadv=true;
    }
    const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',padding:'6px 8px',marginBottom:'3px',border:'1px solid '+(item.worn?'var(--gold)':'var(--border)'),borderRadius:'var(--r)',background:item.worn?'rgba(201,168,76,0.07)':'transparent'}});
    const tog=mk('button',{cls:item.worn?'gold sm':'sm ghost',style:{padding:'2px 8px',fontSize:'11px',flexShrink:0,minWidth:'78px'}},[item.worn?'\u2713 Indosso':'Indossa']);
    tog.addEventListener('click',function(){
      if(item.armor_type&&item.armor_type!=='shield'&&item.armor_type!=='none'&&!item.worn)
        C.equip.items.forEach(function(it,j){if(j!==ei&&it.armor_type&&it.armor_type!=='shield'&&it.armor_type!=='none')C.equip.items[j].worn=false;});
      C.equip.items[ei].worn=!item.worn;updateEquipCA();save();render();
    });
    row.appendChild(tog);
    row.appendChild(mk('span',{style:{flex:'1',fontFamily:'var(--fb)',fontSize:'13px',color:item.worn?'var(--gl)':'var(--text)',minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},[item.name||'?']));
    const cs=item.armor_type==='shield'?'+'+item.ca+' CA':item.armor_type==='heavy'?'CA '+item.ca+' fisso':item.armor_type==='medium'?'CA '+item.ca+'+DES\u22642':item.ca?'CA '+item.ca+'+DES':'';
    row.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px',flexShrink:0}},[cs]));
    if(item.stealth)row.appendChild(mk('span',{style:{color:'var(--rl)',fontSize:'10px',flexShrink:0}},['\u26a0 Furt.']));
    if(item.str_req&&item.str_req>0&&(C.str||10)<item.str_req)row.appendChild(mk('span',{style:{color:'var(--rl)',fontSize:'10px',flexShrink:0}},['\u26a0 FOR'+item.str_req]));
    row.appendChild(BTN('\u2715',function(){C.equip.items.splice(ei,1);updateEquipCA();save();render();},'ghost sm',{style:{flexShrink:0}}));
    equippedDiv.appendChild(row);
  });
  if(!(C.equip.items||[]).length)equippedDiv.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',padding:'4px 0 8px'}},['Nessun pezzo equipaggiato']));
  equipCard.appendChild(equippedDiv);

  if(eqAcBase!==null||eqAcMod!==0){
    const total=(eqAcBase!==null?eqAcBase:(C.bac||10))+eqAcMod;
    equipCard.appendChild(ROW([mk('span',{style:{color:'var(--td)',fontSize:'12px'}},['CA calcolata:']),mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'16px'}},[String(total)])],{justifyContent:'space-between',marginBottom:'4px'}));
    if(eqStlDisadv)equipCard.appendChild(mk('div',{style:{color:'var(--rl)',fontSize:'11px',marginBottom:'6px'}},['\u26a0 Svantaggio Furtivit\u00e0']));
  }

  equipCard.appendChild(mk('div',{style:{height:'1px',background:'var(--border)',margin:'6px 0 10px'}}));

  // Database armature inline
  const armSrch=mk('input',{type:'text',placeholder:'Cerca armatura...',style:{width:'100%',fontSize:'13px',padding:'5px 8px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'6px',color:'var(--text)',marginBottom:'8px',boxSizing:'border-box'}});
  equipCard.appendChild(armSrch);
  const armListDiv=mk('div',{style:{maxHeight:'320px',overflowY:'auto',display:'flex',flexDirection:'column',gap:'2px'}});
  equipCard.appendChild(armListDiv);

  function renderArmoryInline(q){
    armListDiv.innerHTML='';
    // Il "database armature" qui è la lista di armature personalizzate salvate sull'account
    // cloud (tabella Supabase user_armory) — richiede un login Google, non è un catalogo
    // generale. Senza questo lo stato "non ancora caricato" (non loggata) e "caricamento in
    // corso" (loggata, risposta non ancora arrivata) sembravano identici: un messaggio di
    // caricamento che si ripeteva all'infinito ogni secondo anche per chi non era loggata.
    if(typeof sbUser==='undefined'||!sbUser){
      armListDiv.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'16px'}},['Accedi con Google (Impostazioni) per salvare e cercare qui le tue armature personalizzate.']));
      return;
    }
    if(ARMORY_DB===null){
      armListDiv.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'16px'}},['Caricamento database...']));
      setTimeout(function(){renderArmoryInline(armSrch.value);},1000);
      return;
    }
    const armory=ARMORY_DB||[];
    if(!armory.length){
      armListDiv.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'16px'}},['Nessuna armatura personalizzata salvata ancora.']));
      return;
    }
    const types=['light','medium','heavy','shield','special'];
    const tLbls={light:'Leggera',medium:'Media',heavy:'Pesante',shield:'Scudo',special:'Speciale'};
    let found=false;
    types.forEach(function(t){
      const items=armory.filter(function(a){return a.armor_type===t&&(!q||(a.name||'').toLowerCase().includes(q.toLowerCase())||(a.notes||'').toLowerCase().includes(q.toLowerCase()));});
      if(!items.length)return;
      found=true;
      armListDiv.appendChild(mk('div',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',padding:'6px 4px 2px',textTransform:'uppercase'}},[tLbls[t]||t]));
      items.forEach(function(arm){
        const added=(C.equip.items||[]).some(function(it){return it.name===arm.name;});
        const ar=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',padding:'5px 8px',borderRadius:'var(--r)',border:'1px solid '+(added?'rgba(201,168,76,0.4)':'var(--border)'),background:added?'rgba(201,168,76,0.05)':'transparent',marginBottom:'2px'}});
        const nc=mk('div',{style:{flex:'1',minWidth:0}});
        nc.appendChild(mk('div',{style:{fontFamily:'var(--fb)',fontSize:'13px',color:added?'var(--gl)':'var(--text)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},[arm.name]));
        if(arm.notes)nc.appendChild(mk('div',{style:{fontSize:'10px',color:'var(--tk)'}},[arm.notes]));
        ar.appendChild(nc);
        const cs2=arm.armor_type==='light'?arm.ca+'+DES':arm.armor_type==='medium'?arm.ca+'+DES\u22642':arm.armor_type==='heavy'?String(arm.ca)+' fisso':arm.armor_type==='shield'?'+'+arm.ca:String(arm.ca);
        ar.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px',flexShrink:0}},['CA '+cs2]));
        if(arm.stealth)ar.appendChild(mk('span',{style:{color:'var(--rl)',fontSize:'10px',flexShrink:0}},['\u26a0']));
        if(arm.str_req>0)ar.appendChild(mk('span',{style:{color:'var(--tk)',fontSize:'10px',flexShrink:0}},['FOR '+arm.str_req+'+']));
        if(!added){
          const ab=BTN('+',function(){if(!C.equip.items)C.equip.items=[];C.equip.items.push({name:arm.name,ca:arm.ca,armor_type:arm.armor_type,des_bonus:arm.des_bonus,stealth:arm.stealth||false,str_req:arm.str_req||0,notes:arm.notes||'',worn:false,armory_id:arm.id});save();render();},'sm',{style:{flexShrink:0,padding:'2px 10px'}});
          ar.appendChild(ab);
        } else {ar.appendChild(mk('span',{style:{color:'var(--gold)',fontSize:'13px',flexShrink:0}},['\u2713']));}
        armListDiv.appendChild(ar);
      });
    });
    if(!found&&q)armListDiv.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'12px'}},['Nessuna armatura trovata']));

    // Personalizzata
    armListDiv.appendChild(mk('div',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',padding:'8px 4px 4px',textTransform:'uppercase'}},['Personalizzata']));
    const cWrap=mk('div',{style:{border:'1px solid var(--border)',borderRadius:'var(--r)',padding:'8px',display:'flex',flexDirection:'column',gap:'6px'}});
    const cName=mk('input',{type:'text',placeholder:'Nome armatura',style:{width:'100%',fontSize:'13px',padding:'4px 6px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',color:'var(--text)',boxSizing:'border-box'}});
    const cCa=mk('input',{type:'number',placeholder:'CA',style:{width:'56px',textAlign:'center',fontSize:'13px',padding:'4px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',color:'var(--text)'}});
    const cTipo=mk('select',{style:{flex:'1',fontSize:'12px',padding:'4px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',color:'var(--text)'}});
    [{v:'light',l:'Leggera (+DES)'},{v:'medium',l:'Media (+DES\u22642)'},{v:'heavy',l:'Pesante (fissa)'},{v:'shield',l:'Scudo (+CA)'},{v:'special',l:'Speciale (+DES)'}].forEach(function(x){cTipo.appendChild(mk('option',{value:x.v},[x.l]));});
    const cStlChk=mk('input',{type:'checkbox',style:{width:'16px',height:'16px'}});
    const cNotes=mk('input',{type:'text',placeholder:'Note (es. +1 magica)',style:{width:'100%',fontSize:'12px',padding:'4px 6px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',color:'var(--text)',boxSizing:'border-box'}});
    const cSave=BTN('Aggiungi e salva nel database',async function(){
      const nm=cName.value.trim();
      const ca=Number(cCa.value)||10;
      const at=cTipo.value;
      const des_bonus=at==='heavy'?'none':at==='medium'?'max2':'full';
      const stl=cStlChk.checked;
      const notes=cNotes.value.trim();
      if(!nm){alert('Inserisci un nome');return;}
      if(!sbUser){alert('Devi essere loggato');return;}
      try{
        const res=await sb.from('user_armory').insert({user_id:sbUser.id,name:nm,ca:ca,armor_type:at,des_bonus:des_bonus,stealth:stl,str_req:0,notes:notes,is_default:false}).select().single();
        if(!res.error&&res.data){if(ARMORY_DB)ARMORY_DB.push(res.data);C.equip.items.push({name:nm,ca:ca,armor_type:at,des_bonus:des_bonus,stealth:stl,str_req:0,notes:notes,worn:false,armory_id:res.data.id});save();render();}
        else alert('Errore: '+(res.error?res.error.message:'sconosciuto'));
      }catch(e){alert('Errore: '+e.message);}
    },'gold',{style:{width:'100%',fontSize:'12px'}});
    cWrap.appendChild(cName);
    cWrap.appendChild(ROW([mk('span',{style:{color:'var(--td)',fontSize:'12px',flexShrink:0}},['CA']),cCa,mk('span',{style:{color:'var(--td)',fontSize:'12px',flexShrink:0}},['Tipo']),cTipo],{gap:'6px',alignItems:'center'}));
    cWrap.appendChild(ROW([cStlChk,mk('span',{style:{color:'var(--td)',fontSize:'12px'}},['Svantaggio Furtivit\u00e0'])],{gap:'6px',alignItems:'center'}));
    cWrap.appendChild(cNotes);
    cWrap.appendChild(cSave);
    armListDiv.appendChild(cWrap);
  }

  armSrch.addEventListener('input',function(ev){renderArmoryInline(ev.target.value);});
  renderArmoryInline('');
  p.appendChild(equipCard);

  // ── Peso Inventario ──
  const carryNormal=C.str*5;
  const carryMax=C.str*10;
  const totalWeight=
    (C.wea||[]).reduce((s,i)=>s+(Number(i.weight)||0)*(Number(i.qty)||1),0)
    + (C.arm||[]).reduce((s,i)=>s+(Number(i.weight)||0),0)
    + (C.gen||[]).reduce((s,i)=>s+(Number(i.weight)||0)*(Number(i.qty)||1),0)
    + (C.mi||[]).reduce((s,i)=>s+(Number(i.weight)||0),0);
  const weightPct=Math.min(1,totalWeight/carryMax);
  const weightColor=totalWeight>carryMax?'var(--rl)':totalWeight>carryNormal?'#e8a030':'var(--greenl)';
  const weightLabel=totalWeight>carryMax?'Sovraccaricat*!':totalWeight>carryNormal?'Carico pesante':'OK';
  const weightCard=CARD([
    ROW([
      LBL('Peso Trasportato',{marginBottom:'0'}),
      mk('span',{style:{color:weightColor,fontFamily:'var(--ft)',fontSize:'13px'}},[totalWeight.toFixed(1)+' / '+carryMax+' kg ('+weightLabel+')'])
    ],{justifyContent:'space-between',alignItems:'center',marginBottom:'6px'}),
    mk('div',{style:{height:'6px',background:'var(--border)',borderRadius:'3px',overflow:'hidden'}},[
      mk('div',{style:{height:'100%',width:(weightPct*100).toFixed(0)+'%',background:weightColor,borderRadius:'3px',transition:'width 0.3s'}})
    ]),
    mk('div',{style:{color:'var(--tk)',fontSize:'10px',marginTop:'3px'}},['Normale: '+carryNormal+' kg | Max: '+carryMax+' kg | Basato su FOR '+C.str])
  ]);
  p.appendChild(weightCard);

  // Sintonizzazione
  const dotsDiv=mk('div',{style:{display:'flex',gap:'3px'}});
  for(let i=0;i<slots;i++){
    dotsDiv.appendChild(mk('div',{style:{width:'12px',height:'12px',borderRadius:'50%',border:'2px solid var(--gold)',background:i<attCnt?'rgba(201,168,76,.7)':'transparent'}}));
  }
  p.appendChild(CARD([ROW([LBL('Sintonizzazione',{marginBottom:'0'}),NI(slots,v=>{C.ats=v;save();},undefined,undefined,{width:'36px'}),dotsDiv,mk('span',{style:{color:attCnt>slots?'var(--rl)':'var(--greenl)',fontFamily:'var(--ft)',fontSize:'13px'}},[attCnt+'/'+slots])],{flexWrap:'wrap',gap:'8px'})]));

  // Oggetti magici
  const mgCard=mk('div',{cls:'card',style:{border:'1px solid var(--purl)'}});
  mgCard.appendChild(mk('div',{style:{position:'absolute',top:'0',left:'0',right:'0',height:'2px',background:'linear-gradient(90deg,transparent,var(--purl),transparent)',borderRadius:'8px 8px 0 0'}}));
  mgCard.appendChild(ROW([LBL('Oggetti Magici',{color:'var(--purl)'}),BTN('+ Aggiungi',()=>{C.mi.push({name:'',desc:'',rarity:'',type:'',requiresAttunement:false,attuned:false,bagOfHolding:false});save();render();showMagicModal(C.mi.length-1);},'sm')],{justifyContent:'space-between',alignItems:'center'}));
  (C.mi||[]).filter(item=>!invQ||( (item.name||'').toLowerCase().includes(invQ)||(item.desc||'').toLowerCase().includes(invQ) )).forEach((item,_,arr)=>{
    const i=(C.mi||[]).indexOf(item);
    const rarC={comune:'var(--td)',non_comune:'var(--greenl)',raro:'var(--bluel)','molto raro':'var(--purl)',leggendario:'var(--gl)'};
    const row=mk('div',{cls:'mgrow'});
    if(item.requiresAttunement){
      const d=mk('div',{cls:'dotc'+(item.attuned?' on':'')});
      d.addEventListener('click',()=>{C.mi[i].attuned=!item.attuned;save();render();});
      row.appendChild(d);
    }else{row.appendChild(mk('div',{style:{width:'13px'}}));}
    const nm=mk('span',{style:{flex:'1',color:'var(--purl)',fontFamily:'var(--fb)',fontSize:'13px',cursor:'pointer',textDecoration:'underline',textDecorationStyle:'dotted'}});
    nm.textContent=item.name||'(senza nome)';
    nm.addEventListener('click',()=>showMagicModal(i));
    row.appendChild(nm);
    if(item.rarity)row.appendChild(mk('span',{style:{color:rarC[item.rarity]||'var(--td)',fontSize:'11px'}},['●']));
    if(item.attuned)row.appendChild(mk('span',{style:{color:'var(--gold)',fontSize:'10px'}},['✦']));
    if(item.bagOfHolding){
      const bagBtn=mk('span',{style:{color:'var(--bluel)',fontSize:'11px',cursor:'pointer',border:'1px solid var(--bluel)',borderRadius:'8px',padding:'1px 6px',whiteSpace:'nowrap',fontFamily:'var(--fb)',background:'rgba(74,122,203,0.15)'}},['Borsa']);
      bagBtn.title='Rimuovi dalla Borsa Conservante';
      bagBtn.addEventListener('click',()=>{C.mi[i].bagOfHolding=false;save();render();});
      row.appendChild(bagBtn);
    } else {
      const bagBtn=mk('span',{style:{color:'var(--tk)',fontSize:'11px',cursor:'pointer',border:'1px solid var(--border)',borderRadius:'8px',padding:'1px 6px',whiteSpace:'nowrap',fontFamily:'var(--fb)'}},['Zaino']);
      bagBtn.title='Metti nella Borsa Conservante';
      bagBtn.addEventListener('click',()=>{C.mi[i].bagOfHolding=true;save();render();});
      row.appendChild(bagBtn);
    }
    row.appendChild(BTN('✕',()=>{C.mi.splice(i,1);save();render();},'ghost sm'));
    mgCard.appendChild(row);
  });
  if(!(C.mi||[]).length)mgCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'8px'}},['Nessun oggetto — clicca + per aggiungere']));
  p.appendChild(mgCard);

  // Sezioni generali
  function genSec(title,key,fields,def){
    const allItems=(C[key]||[]);
    const items=allItems
      .map((it,i)=>({it,i}))
      .filter(({it})=>!invQ||(it.name||'').toLowerCase().includes(invQ)||(it.desc||'').toLowerCase().includes(invQ))
      .sort((a,b)=>(a.it.name||'').localeCompare(b.it.name||'','it'));
    const card=CARD([ROW([LBL(title),BTN('+ Aggiungi',()=>{C[key].push({...def});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'})]);
    if(items.length===0&&invQ){card.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',padding:'6px 0',fontFamily:'var(--fb)'}},[`Nessun risultato per "${invQ}"`]));}
    items.forEach(({it:item,i})=>{
      const irow=mk('div',{cls:'irow'});
      const bcTog=mk('span',{style:{fontSize:'11px',cursor:'pointer',flexShrink:0,color:item.borsa?'var(--bluel)':'var(--tk)',border:'1px solid '+(item.borsa?'var(--bluel)':'var(--border)'),borderRadius:'10px',padding:'1px 6px',whiteSpace:'nowrap',fontFamily:'var(--fb)'}},['Borsa']);
      bcTog.addEventListener('click',()=>{C[key][i].borsa=!item.borsa;save();render();});
      const hrow=ROW([
        TI(item.name||'',v=>{C[key][i].name=v;save();},'Nome',{flex:'1',fontSize:'12px'}),        fields.includes('qty')&&NI(item.qty||1,v=>{C[key][i].qty=v;save();},undefined,undefined,{width:'42px'}),
        bcTog,
        BTN(item._exp?'▲':'▼',()=>{C[key][i]._exp=!item._exp;save();render();},'ghost sm'),
        BTN('✕',()=>{C[key].splice(i,1);save();render();},'ghost sm')
      ].filter(Boolean));
      irow.appendChild(hrow);
      if(item._exp){
        const exp=mk('div',{style:{marginTop:'5px',display:'flex',flexDirection:'column',gap:'4px'}});
        if(fields.includes('weight'))exp.appendChild(DIV([LBL('Peso (kg)'),TI(item.weight||'',v=>{C[key][i].weight=v;save();},'kg',{})]));
        exp.appendChild(DIV([LBL('Note'),(()=>{
          const ta=TA(item.desc||'',v=>{C[key][i].desc=v;save();},'Note...');
          ta.addEventListener('input',ev=>{
            C[key][i].desc=ev.target.value;
            clearTimeout(ta._t);ta._t=setTimeout(()=>save(),800);
          });
          return ta;
        })()]));

        irow.appendChild(exp);
      }
      card.appendChild(irow);
    });
    return card;
  }
  p.appendChild(genSec('Armi','wea',['qty','weight'],{name:'',qty:1,weight:'',desc:''}));
  p.appendChild(genSec('Armature','arm',['weight'],{name:'',weight:'',desc:''}));
  p.appendChild(genSec('Consumabili','con_',['qty'],{name:'',qty:1,desc:''}));
  p.appendChild(genSec('Oggetti di Valore','val',['qty'],{name:'',qty:1,desc:''}));
  p.appendChild(genSec('Inventario','gen',['qty','weight'],{name:'',qty:1,weight:'',desc:''}));

  // ── Borsa Conservante — raccoglie tutti gli oggetti flaggati ──
  const bagItems=[];
  // Monete nella borsa — per tipo con quantità separate
  ['pp','gp','ep','sp','cp'].forEach(k=>{
    const amt=C.coins?.[k+'BagAmt']||0;
    const label={pp:'MP',gp:'MO',ep:'ME',sp:'MA',cp:'MR'}[k];
    if(amt>0)bagItems.push({name:amt+' '+label,src:'Monete',color:'var(--gold)'});
  });
  // Da oggetti magici
  (C.mi||[]).forEach(item=>{if(item.bagOfHolding)bagItems.push({name:item.name||'(senza nome)',src:'Oggetti Magici',color:'var(--purl)'});});
  // Da sezioni generali
  const genSections=[['wea','Armi'],['arm','Armature'],['con_','Consumabili'],['val','Oggetti di Valore'],['gen','Inventario']];
  genSections.forEach(([key,label])=>{
    (C[key]||[]).forEach(item=>{
      if(item.borsa)bagItems.push({name:item.name||'(senza nome)',qty:item.qty,src:label,color:'var(--td)'});
    });
  });

  const bagCard=CARD([]);
  const bagHeader=ROW([
    mk('span',{style:{color:'var(--bluel)',fontFamily:'var(--ft)',fontSize:'13px',letterSpacing:'1px'}},['Borsa Conservante']),
    mk('span',{style:{color:'var(--td)',fontSize:'11px'}},[bagItems.length+' oggett'+(bagItems.length===1?'o':'i')])
  ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'});
  bagCard.appendChild(bagHeader);
  if(bagItems.length===0){
    bagCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'8px',fontFamily:'var(--fb)'}},[
      'Nessun oggetto nella borsa. Usa il pulsante accanto a ogni oggetto per aggiungerlo.'
    ]));
  } else {
    bagItems.forEach(item=>{
      const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'8px',padding:'4px 0',borderBottom:'1px solid rgba(90,62,27,0.15)'}});
      row.appendChild(mk('span',{style:{color:'var(--bluel)',fontSize:'12px'}},['Zaino']));
      row.appendChild(mk('span',{style:{flex:'1',color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px'}},[item.name+(item.qty&&item.qty>1?' ×'+item.qty:'')]));
      row.appendChild(mk('span',{style:{color:'var(--tk)',fontSize:'10px',fontFamily:'monospace',border:'1px solid var(--border)',borderRadius:'3px',padding:'0 4px'}},[item.src]));
      bagCard.appendChild(row);
    });
  }
  p.appendChild(bagCard);

  return p;
}

function pgPersonality(){
  const p=mk('div',{cls:'page'});

  // Character image
  const imgCard=CARD([]);
  const imgContainer=mk('div',{style:{textAlign:'center',marginBottom:'8px'}});
  if(C.img){
    const imgEl=mk('img',{src:C.img,style:{maxWidth:'100%',maxHeight:'200px',borderRadius:'8px',border:'2px solid var(--border)',objectFit:'cover'}});
    imgContainer.appendChild(imgEl);
    imgContainer.appendChild(mk('br'));
    imgContainer.appendChild(BTN('Rimuovi',()=>{C.img='';save();render();},'ghost sm',{marginTop:'6px'}));
  } else {
    imgContainer.appendChild(mk('div',{style:{width:'100%',height:'120px',border:'2px dashed var(--border)',borderRadius:'8px',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--tk)',fontFamily:'var(--fb)',fontSize:'13px',cursor:'pointer'}},['Carica immagine personaggio']));
  }
  const fileInp=mk('input',{type:'file',accept:'image/*',style:{display:'none',width:'auto'}});
  fileInp.addEventListener('change',ev=>{
    const f=ev.target.files[0];if(!f)return;
    const reader=new FileReader();
    reader.onload=e=>{C.img=e.target.result;save();render();};
    reader.readAsDataURL(f);
  });
  imgContainer.addEventListener('click',()=>fileInp.click());
  imgCard.appendChild(imgContainer);
  imgCard.appendChild(fileInp);
  p.appendChild(imgCard);

  const fields=[['Aspetto Fisico','app','Descrizione fisica...'],['Tratti della Personalità','pt',''],['Ideali','id',''],['Legami','bo',''],['Difetti','fl',''],['Storia & Background','bs','La storia del tuo personaggio...'],['Note Libere','nt','']];
  fields.forEach(([label,key,ph])=>{
    p.appendChild(CARD([LBL(label),TA(C[key]||'',v=>{C[key]=v;save();},ph,{width:'100%',minHeight:key==='bs'?'120px':'60px'})]));
  });
  return p;
}

function pgCombo(){
  const p=mk('div',{cls:'page'});
  if(!C.combos)C.combos=[];

  // Collect all spells from spell page
  function getAllSpells(){
    const all=[];
    (C.cn||[]).forEach(s=>{
      const db=lkS(s.n);const cu=(C.csp||{})[s.n?.toLowerCase()]||null;const d=cu||db;
      all.push({n:s.n,label:d?.it||s.n,lv:0,conc:!!(d?.du&&d.du.includes('Conc')),ca:d?.ca||''});
    });
    for(let l=1;l<=9;l++){
      (C.sl[l]||[]).forEach(s=>{
        const db=lkS(s.n);const cu=(C.csp||{})[s.n?.toLowerCase()]||null;const d=cu||db;
        all.push({n:s.n,label:d?.it||s.n,lv:l,conc:!!(d?.du&&d.du.includes('Conc')),ca:d?.ca||''});
      });
    }
    return all;
  }

  function hasConcentration(steps){
    return steps.some(st=>st.type==='spell'&&st.conc);
  }

  function renderCombo(combo,ci){
    const card=CARD([]);
    // Header: nome combo + pulsanti
    const isOpen=combo._open!==false; // default open
    const toggleBtn=mk('span',{style:{color:'var(--td)',fontSize:'12px',cursor:'pointer',userSelect:'none',flexShrink:0}},[ isOpen?'▲':'▼' ]);
    const nameI=TI(combo.name||'',v=>{C.combos[ci].name=v;save();},'Nome combo...',{flex:'1',fontFamily:'var(--ft)',fontSize:'14px',color:'var(--gl)',background:'transparent',border:'none',borderBottom:'1px solid var(--border)',borderRadius:'0'});
    // Click on name or arrow to toggle
    function toggleCombo(){C.combos[ci]._open=!isOpen;save();render();}
    toggleBtn.addEventListener('click',toggleCombo);
    card.appendChild(ROW([toggleBtn,nameI,BTN('✕',()=>{C.combos.splice(ci,1);save();render();},'ghost sm')],{marginBottom:'10px',gap:'6px'}));

    // Steps
    const stepsDiv=mk('div');
    (combo.steps||[]).forEach((st,si)=>{
      const stepEl=mk('div',{style:{background:'rgba(0,0,0,0.3)',border:'1px solid var(--border)',borderRadius:'6px',padding:'8px',marginBottom:'6px'}});

      // Step header: numero + tipo + costo azione + riordina + elimina
      const actCost=st.type==='spell'?(st.ca||'A'):st.actCost||'A';
      const actColor={'A':'var(--greenl)','AB':'var(--bluel)','R':'var(--rl)','—':'var(--td)'}[actCost]||'var(--td)';
      const actLabel={'A':'Azione','AB':'Az. Bonus','R':'Reazione','—':'—'}[actCost]||actCost;
      const moveRow=ROW([
        mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'11px',minWidth:'18px'}},[(si+1)+'.']),
        mk('span',{style:{color:'var(--td)',fontSize:'11px',flex:'1'}},[st.type==='spell'?'Incantesimo':st.type==='action'?'Azione':'Altro']),
        mk('span',{style:{background:actColor==='var(--td)'?'transparent':'rgba(0,0,0,0.3)',border:'1px solid '+actColor,borderRadius:'3px',padding:'0 5px',fontSize:'10px',color:actColor,fontFamily:'monospace',flexShrink:0}},[actLabel]),
        si>0&&BTN('↑',()=>{const tmp=combo.steps[si-1];C.combos[ci].steps[si-1]=st;C.combos[ci].steps[si]=tmp;save();render();},'ghost sm'),
        si<combo.steps.length-1&&BTN('↓',()=>{const tmp=combo.steps[si+1];C.combos[ci].steps[si+1]=st;C.combos[ci].steps[si]=tmp;save();render();},'ghost sm'),
        BTN('✕',()=>{C.combos[ci].steps.splice(si,1);save();render();},'ghost sm'),
      ].filter(Boolean));
      stepEl.appendChild(moveRow);

      if(st.type==='spell'){
        // Spell selector
        const allSpells=getAllSpells();
        const concAlready=combo.steps.slice(0,si).some(s=>s.type==='spell'&&s.conc);
        const available=concAlready?allSpells.filter(s=>!s.conc):allSpells;

        if(available.length===0){
          stepEl.appendChild(mk('div',{style:{color:'var(--rl)',fontSize:'12px',marginTop:'6px'}},['Concentrazione già attiva — nessun altro incantesimo di concentrazione disponibile']));
        } else {
          // ── Tipo azione (sempre visibile) ──
          stepEl.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginTop:'6px',marginBottom:'2px'}},['Tipo di azione:']));
          stepEl.appendChild(SEL(st.ca||'A',[['A','Azione'],['AB','Azione Bonus'],['R','Reazione'],['special','✦ Speciale']],v=>{
            C.combos[ci].steps[si].ca=v;save();render();
          },{width:'100%'}));
          // ── Incantesimo ──
          stepEl.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginTop:'6px',marginBottom:'2px'}},['Incantesimo:']));
          const opts=[['','— Scegli incantesimo —'],...available.map(s=>[s.n,s.label+(s.lv===0?' (Trucchetto)':' (Lv '+s.lv+')')+(s.conc?' [C]':'')])];
          const sel=SEL(st.spell||'',opts,v=>{
            const sp=available.find(s=>s.n===v);
            C.combos[ci].steps[si].spell=v;
            C.combos[ci].steps[si].conc=sp?.conc||false;
            C.combos[ci].steps[si].label=sp?.label||v;
            save();render();
          },{width:'100%'});
          stepEl.appendChild(sel);
          if(st.conc){
            stepEl.appendChild(mk('div',{style:{color:'var(--bluel)',fontSize:'11px',marginTop:'4px'}},['Questo incantesimo richiede concentrazione']));
          }
        }
      } else {
        // Action cost selector for non-spell steps
        const costSel=SEL(st.actCost||'A',[['A','Azione'],['AB','Azione Bonus'],['R','Reazione'],['—','Nessuna']],v=>{C.combos[ci].steps[si].actCost=v;save();render();},{width:'100%',marginTop:'6px'});
        stepEl.appendChild(costSel);
        const descI=TI(st.desc||'',v=>{C.combos[ci].steps[si].desc=v;save();},'Descrivi l\'azione...',{width:'100%',marginTop:'4px'});
        stepEl.appendChild(descI);
      }

      // Note per lo step
      const noteI=TI(st.note||'',v=>{C.combos[ci].steps[si].note=v;save();},'Note (opzionale)...',{width:'100%',marginTop:'4px',fontSize:'11px',color:'var(--td)'});
      stepEl.appendChild(noteI);

      stepsDiv.appendChild(stepEl);
    });
    if(isOpen){
      card.appendChild(stepsDiv);

      // Action summary warning
      const steps=combo.steps||[];
      const aCount=steps.filter(s=>(s.type==='spell'?(s.ca||'A'):s.actCost||'A')==='A').length;
      const abCount=steps.filter(s=>(s.type==='spell'?(s.ca||'A'):s.actCost||'A')==='AB').length;
      const rCount=steps.filter(s=>(s.type==='spell'?(s.ca||'A'):s.actCost||'A')==='R').length;
      if(steps.length>0){
        const warns=[];
        if(aCount>1)warns.push(aCount+' Azioni (hai solo 1 per turno)');
        if(abCount>1)warns.push(abCount+' Azioni Bonus (hai solo 1 per turno)');
        if(rCount>1)warns.push(rCount+' Reazioni (hai solo 1 per round)');
        const summary=[];
        if(aCount)summary.push(aCount+'× Azione');
        if(abCount)summary.push(abCount+'× Az. Bonus');
        if(rCount)summary.push(rCount+'× Reazione');
        const sumDiv=mk('div',{style:{marginTop:'8px',marginBottom:'4px',padding:'6px 8px',background:'rgba(0,0,0,0.3)',borderRadius:'4px'}});
        sumDiv.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'11px'}},[summary.join(' · ')||'Nessuna azione']));
        warns.forEach(w=>sumDiv.appendChild(mk('div',{style:{color:'var(--rl)',fontSize:'11px',marginTop:'2px'}},[w])));
        card.appendChild(sumDiv);
      }

      // Add step buttons
      card.appendChild(ROW([
        BTN('+ Incantesimo',()=>{if(!C.combos[ci].steps)C.combos[ci].steps=[];C.combos[ci].steps.push({type:'spell',spell:'',label:'',conc:false,note:''});save();render();},'sm gold'),
        BTN('+ Azione',()=>{if(!C.combos[ci].steps)C.combos[ci].steps=[];C.combos[ci].steps.push({type:'action',desc:'',note:''});save();render();},'sm'),
        BTN('+ Altro',()=>{if(!C.combos[ci].steps)C.combos[ci].steps=[];C.combos[ci].steps.push({type:'other',desc:'',note:''});save();render();},'sm ghost'),
      ],{gap:'6px',marginTop:'8px',flexWrap:'wrap'}));
    } else {
      // Collapsed: show step count summary
      const cnt=(combo.steps||[]).length;
      if(cnt>0)card.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'11px',marginTop:'-4px'}},[cnt+' step'+(cnt!==1?'s':'')]));
    }

    return card;
  }

  // Header pagina
  p.appendChild(ROW([
    mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'14px'}},['Combo']),
    BTN('+ Nuova Combo',()=>{C.combos.push({name:'',steps:[]});save();render();},'gold sm')
  ],{justifyContent:'space-between',alignItems:'center',marginBottom:'4px'}));

  if(!C.combos||C.combos.length===0){
    p.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'13px',textAlign:'center',padding:'24px',fontFamily:'var(--fb)'}},[
      'Nessuna combo — clicca + per crearne una.',mk('br'),'Una combo è una sequenza di azioni/incantesimi da eseguire in ordine.'
    ]));
  } else {
    C.combos.forEach((combo,ci)=>p.appendChild(renderCombo(combo,ci)));
  }

  return p;
}

function pgDiario(){
  const p=mk('div',{cls:'page'});
  if(!C.notes)C.notes=[];
  if(!C._noteSearch)C._noteSearch='';
  if(!C._noteTag)C._noteTag='';
  if(!C.noteTags)C.noteTags=[
    {name:'Sessione',color:'#4a7acb'},
    {name:'Lore',color:'#8a50c0'},
    {name:'To Do',color:'#e8a030'},
    {name:'Altro',color:'#6a8060'},
  ];
  const tagColorMap=Object.fromEntries((C.noteTags||[]).map(t=>[t.name,t.color]));

  // Header
  const hdr=ROW([
    mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'14px',letterSpacing:'1px'}},['Diario']),
    BTN('+ Nuova Nota',()=>{
      C.notes.unshift({title:'',body:'',open:true,tag:'',date:new Date().toLocaleDateString('it-IT',{day:'2-digit',month:'2-digit',year:'numeric'})});
      save();render();
    },'gold sm')
  ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'});
  p.appendChild(hdr);

  // Ricerca
  const noteSearchInp=mk('input',{type:'text',id:'note-search-inp',placeholder:'Cerca nelle note...',value:C._noteSearch||'',style:{width:'100%',fontSize:'13px',padding:'5px 8px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'6px',color:'var(--text)',marginBottom:'6px'}});
  noteSearchInp.addEventListener('input',ev=>{
    C._noteSearch=ev.target.value;
    clearTimeout(window._noteSearchTimer);
    window._noteSearchTimer=setTimeout(()=>{
      const pos=[document.activeElement?.selectionStart,document.activeElement?.selectionEnd];
      render();
      const newInp=document.querySelector('#note-search-inp');
      if(newInp){newInp.focus();try{newInp.setSelectionRange(pos[0],pos[1]);}catch(e){}}
    },300);
  });
  p.appendChild(noteSearchInp);

  // Tag chips colorate con gestione
  const tagFilterRow=mk('div',{style:{display:'flex',gap:'5px',flexWrap:'wrap',marginBottom:'8px',alignItems:'center'}});
  tagFilterRow.appendChild(mk('span',{style:{fontSize:'10px',color:'var(--tk)',flexShrink:0}},['Filtra:']));
  const allChip=mk('span',{style:{fontSize:'11px',padding:'2px 10px',borderRadius:'10px',cursor:'pointer',border:'1px solid '+(C._noteTag===''?'var(--gold)':'var(--border)'),color:C._noteTag===''?'var(--gold)':'var(--td)',background:C._noteTag===''?'rgba(201,168,76,0.15)':'transparent',userSelect:'none'}},['Tutti']);
  allChip.addEventListener('click',()=>{C._noteTag='';render();});
  tagFilterRow.appendChild(allChip);
  (C.noteTags||[]).forEach(tag=>{
    const isActive=C._noteTag===tag.name;
    const chip=mk('div',{style:{fontSize:'11px',padding:'2px 10px',borderRadius:'10px',cursor:'pointer',border:'1px solid '+(isActive?tag.color:'var(--border)'),color:isActive?tag.color:'var(--td)',background:isActive?tag.color+'22':'transparent',userSelect:'none',display:'inline-flex',alignItems:'center',gap:'4px'}});
    chip.appendChild(mk('span',{style:{width:'7px',height:'7px',borderRadius:'50%',background:tag.color,display:'inline-block',flexShrink:0}}));
    chip.appendChild(mk('span',null,[tag.name]));
    chip.addEventListener('click',()=>{C._noteTag=isActive?'':tag.name;render();});
    tagFilterRow.appendChild(chip);
  });
  const manageTagBtn=BTN('Gestisci',()=>{
    const box=CARD([]);
    box.appendChild(ROW([mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'13px'}},['Gestisci Tag']),BTN('✕',closeModal,'ghost sm')],{justifyContent:'space-between',marginBottom:'12px'}));
    const tagListDiv=mk('div');
    function refreshTL(){
      tagListDiv.innerHTML='';
      (C.noteTags||[]).forEach((tag,ti)=>{
        const r=ROW([],{gap:'6px',marginBottom:'6px'});
        const colI=mk('input',{type:'color',value:tag.color});
        colI.style.cssText='width:32px;height:28px;padding:2px;border:1px solid var(--border);border-radius:4px;background:var(--card);cursor:pointer;flex-shrink:0;';
        colI.addEventListener('input',ev=>{C.noteTags[ti].color=ev.target.value;save();});
        r.appendChild(colI);
        r.appendChild(TI(tag.name,v=>{C.noteTags[ti].name=v;save();},'Nome tag',{flex:'1',fontSize:'12px'}));
        r.appendChild(BTN('✕',()=>{C.noteTags.splice(ti,1);save();refreshTL();render();},'ghost sm'));
        tagListDiv.appendChild(r);
      });
    }
    refreshTL();
    box.appendChild(tagListDiv);
    box.appendChild(BTN('+ Nuovo Tag',()=>{if(!C.noteTags)C.noteTags=[];C.noteTags.push({name:'Nuovo',color:'#888888'});save();refreshTL();},'sm gold',{style:{marginTop:'8px',width:'100%'}}));
    box.appendChild(BTN('Chiudi',()=>{closeModal();render();},'ghost',{style:{marginTop:'6px',width:'100%',fontSize:'11px'}}));
    showModal(box);
  },'ghost sm',{style:{fontSize:'11px',padding:'2px 8px',flexShrink:0}});
  tagFilterRow.appendChild(manageTagBtn);
  p.appendChild(tagFilterRow);

  const nq=(C._noteSearch||'').toLowerCase().trim();
  const nt=C._noteTag||'';
  const filtered=(C.notes||[]).filter((note,_i)=>{
    if(nt&&note.tag!==nt)return false;
    if(nq&&!(note.title||'').toLowerCase().includes(nq)&&!(note.body||'').toLowerCase().includes(nq))return false;
    return true;
  });

  if(!C.notes.length){
    p.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'13px',textAlign:'center',padding:'32px',fontFamily:'var(--fb)'}},
      ['Nessuna nota ancora.',mk('br'),'Clicca + Nuova Nota per iniziare.']
    ));
    return p;
  }
  if(!filtered.length){
    p.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'13px',textAlign:'center',padding:'20px',fontFamily:'var(--fb)'}},[`Nessun risultato.`]));
    return p;
  }

  filtered.forEach((note)=>{
    const i=(C.notes||[]).indexOf(note);
    const isOpen=note.open===true;
    const card=mk('div',{style:{marginBottom:'6px',border:'1px solid '+(isOpen?'var(--border)':'rgba(90,62,27,0.3)'),borderRadius:'8px',overflow:'hidden',background:isOpen?'var(--card)':'transparent'}});

    // Header: 2 righe — riga1: freccia+pallino+titolo+✕ / riga2: tag+data+su+giù
    const hdrWrap=mk('div',{style:{padding:'8px 10px',cursor:'pointer',background:isOpen?'rgba(0,0,0,0.2)':'transparent'}});

    // Riga 1: toggle + pallino + titolo + elimina
    const hdrRow1=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',marginBottom:'5px'}});
    hdrRow1.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px',flexShrink:0,userSelect:'none'}},[isOpen?'▲':'▼']));
    if(note.tag&&tagColorMap[note.tag]){
      hdrRow1.appendChild(mk('span',{style:{width:'8px',height:'8px',borderRadius:'50%',background:tagColorMap[note.tag],display:'inline-block',flexShrink:0}}));
    }
    const titleI=mk('input',{type:'text',value:note.title||'',placeholder:'Titolo...',style:{flex:'1',fontFamily:'var(--ft)',fontSize:'14px',color:'var(--gl)',background:'transparent',border:'none',outline:'none',minWidth:0}});
    titleI.addEventListener('change',ev=>{C.notes[i].title=ev.target.value;save();});
    titleI.addEventListener('click',ev=>ev.stopPropagation());
    hdrRow1.appendChild(titleI);
    const delBtn=BTN('✕',()=>{if(confirm('Eliminare questa nota?')){C.notes.splice(i,1);save();render();}},'ghost sm',{style:{padding:'0 4px',fontSize:'11px',flexShrink:0}});
    delBtn.addEventListener('click',ev=>ev.stopPropagation());
    hdrRow1.appendChild(delBtn);
    hdrWrap.appendChild(hdrRow1);

    // Riga 2: tag select + data + su + giù
    const hdrRow2=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',paddingLeft:'18px'}});
    const tagColor=tagColorMap[note.tag||'']||'var(--tk)';
    const tagSelNote=mk('select',{style:{flex:'1',fontSize:'12px',color:tagColor,fontFamily:'var(--fb)',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',padding:'2px 4px',cursor:'pointer',minWidth:0}});
    [['','— Categoria —'],...(C.noteTags||[]).map(t=>[t.name,t.name])].forEach(([v,l])=>{
      const o=mk('option',{value:v},[l]);
      if((note.tag||'')===v)o.selected=true;
      tagSelNote.appendChild(o);
    });
    tagSelNote.addEventListener('change',ev=>{C.notes[i].tag=ev.target.value;save();render();});
    tagSelNote.addEventListener('click',ev=>ev.stopPropagation());
    hdrRow2.appendChild(tagSelNote);
    const dateI=mk('input',{type:'text',value:note.date||'',placeholder:'gg/mm/aa',style:{width:'78px',fontSize:'12px',color:'var(--tk)',fontFamily:'var(--fb)',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'4px',padding:'2px 4px',textAlign:'center',flexShrink:0}});
    dateI.addEventListener('change',ev=>{C.notes[i].date=ev.target.value;save();});
    dateI.addEventListener('click',ev=>ev.stopPropagation());
    hdrRow2.appendChild(dateI);
    const upBtn=BTN('↑',()=>{if(i>0){const tmp=C.notes[i];C.notes[i]=C.notes[i-1];C.notes[i-1]=tmp;save();render();}},'ghost sm',{style:{padding:'0 4px',fontSize:'11px',flexShrink:0,opacity:i===0?'0.3':'1'}});
    upBtn.addEventListener('click',ev=>ev.stopPropagation());
    const dnBtn=BTN('↓',()=>{if(i<C.notes.length-1){const tmp=C.notes[i];C.notes[i]=C.notes[i+1];C.notes[i+1]=tmp;save();render();}},'ghost sm',{style:{padding:'0 4px',fontSize:'11px',flexShrink:0,opacity:i===C.notes.length-1?'0.3':'1'}});
    dnBtn.addEventListener('click',ev=>ev.stopPropagation());
    hdrRow2.appendChild(upBtn);
    hdrRow2.appendChild(dnBtn);
    hdrWrap.appendChild(hdrRow2);

    hdrWrap.addEventListener('click',()=>{C.notes[i].open=!isOpen;save();render();});
    card.appendChild(hdrWrap);

    if(isOpen){
      const body=mk('div',{style:{padding:'8px 12px 12px'}});
      const ta=TA(note.body||'',v=>{C.notes[i].body=v;save();},'Scrivi qui gli appunti...');
      ta.style.width='100%';ta.style.minHeight='120px';ta.style.fontSize='13px';ta.style.lineHeight='1.6';
      body.appendChild(ta);
      card.appendChild(body);
    }
    p.appendChild(card);
  });
  return p;
}
function pgWorld(){
  const p=mk('div',{cls:'page'});

  // NPC
  const npcCard=CARD([ROW([LBL('PNG Incontrati'),BTN('+ NPC',()=>{C.npcs.push({n:'',race:'',app:'',city:'',info:'',rel:''});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'})]);
  (C.npcs||[]).forEach((npc,i)=>{
    const irow=mk('div',{cls:'irow',style:{marginTop:'6px'}});
    irow.appendChild(ROW([TI(npc.n||'',v=>{C.npcs[i].n=v;save();},'Nome NPC',{flex:'1',fontFamily:'var(--ft)',fontSize:'12px'}),BTN(npc._exp?'▲':'▼',()=>{C.npcs[i]._exp=!npc._exp;save();render();},'ghost sm'),BTN('✕',()=>{C.npcs.splice(i,1);save();render();},'ghost sm')]));
    if(npc._exp){
      const exp=mk('div',{style:{marginTop:'5px',display:'flex',flexDirection:'column',gap:'4px'}});
      exp.appendChild(GRID([DIV([LBL('Razza'),TI(npc.race||'',v=>{C.npcs[i].race=v;save();})]),DIV([LBL('Città'),TI(npc.city||'',v=>{C.npcs[i].city=v;save();})])],'1fr 1fr',4));
      exp.appendChild(DIV([LBL('Relazione'),TI(npc.rel||'',v=>{C.npcs[i].rel=v;save();},'Alleato, nemico...',{})]));
      exp.appendChild(DIV([LBL('Aspetto'),TA(npc.app||'',v=>{C.npcs[i].app=v;save();})]));
      exp.appendChild(DIV([LBL('Info'),TA(npc.info||'',v=>{C.npcs[i].info=v;save();})]));
      irow.appendChild(exp);
    }
    npcCard.appendChild(irow);
  });
  if(!(C.npcs||[]).length)npcCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'8px'}},['Nessun PNG ancora']));
  p.appendChild(npcCard);

  // Luoghi
  const locCard=CARD([ROW([LBL('Luoghi'),BTN('+ Luogo',()=>{C.locs.push({n:'',type:'',info:'',not:''});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'})]);
  (C.locs||[]).forEach((loc,i)=>{
    const irow=mk('div',{cls:'irow',style:{marginTop:'6px'}});
    irow.appendChild(ROW([TI(loc.n||'',v=>{C.locs[i].n=v;save();},'Nome luogo',{flex:'1',fontFamily:'var(--ft)',fontSize:'12px'}),BTN(loc._exp?'▲':'▼',()=>{C.locs[i]._exp=!loc._exp;save();render();},'ghost sm'),BTN('✕',()=>{C.locs.splice(i,1);save();render();},'ghost sm')]));
    if(loc._exp){
      const exp=mk('div',{style:{marginTop:'5px',display:'flex',flexDirection:'column',gap:'4px'}});
      exp.appendChild(DIV([LBL('Tipo'),TI(loc.type||'',v=>{C.locs[i].type=v;save();},'Città, dungeon...',{})]));
      exp.appendChild(DIV([LBL('Persone di Rilievo'),TA(loc.not||'',v=>{C.locs[i].not=v;save();})]));
      exp.appendChild(DIV([LBL('Info'),TA(loc.info||'',v=>{C.locs[i].info=v;save();})]));
      irow.appendChild(exp);
    }
    locCard.appendChild(irow);
  });
  if(!(C.locs||[]).length)locCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',textAlign:'center',padding:'8px'}},['Nessun luogo ancora']));
  p.appendChild(locCard);
  return p;
}

// ── COMPANION / FORMA SELVATICA — struttura dati condivisa ──
function makeBlankCompanion(){
  return{
    name:'',creature:'',boundTo:'',size:'',align:'',weight:'',type:'',
    str:10,dex:10,con:10,int:10,wis:10,cha:10,
    sp:{str:false,dex:false,con:false,int:false,wis:false,cha:false},
    bac:10,acm:[],spd:30,fly:0,swim:0,burrow:0,climb:0,
    maxHp:0,hp:0,thp:0,hdType:'1d8',hdMax:1,hdUsed:0,
    spAttack:0,spDC:0,
    senses:'',languages:'',
    resistances:[],immunities:[],vulnerabilities:[],condImmunities:[],
    skills:'',
    equipment:'',personality:'',appearance:'',
    racialFeatures:[],actions:[],bonusActions:[],reactions:[],
    weapons:[],
  };
}
const DAMAGE_TYPES_C=['Acido','Freddo','Fuoco','Fulmine','Forza','Necrotici','Radianti','Psichici','Sonoro','Tuono','Veleno','Perforanti','Taglienti','Contundenti','Non magici P/T/C','Veleno Psichico'];
const CONDITION_TYPES_C=['Accecato','Affascinato','Afferrato','Ammaliato','Assordato','Avvelenato','Esaurito','Incapacitato','Incaprettato','Invisibile','Paralizzato','Paura','Pietrificato','Privo di Sensi','Prono','Rallentato','Spaventato','Stupefatto','Trattenuto'];

const WILD_BESTIARY=[{"name":"Lupo","cr14":"1/4","cr24":"1/4","type":"Bestia","size":"Media","ac14":13,"ac24":13,"hp14":11,"hd14":"2d8+2","str":12,"dex":15,"con":12,"int":3,"wis":12,"cha":6,"spd":12,"swim":0,"fly":0,"burrow":0,"climb":0,"skills":"Percezione +3, Furtività +4","senses":"Percezione Passiva 13","traits14":"Tattica del Branco: vantaggio ai tiri per colpire se almeno un alleato è entro 1.5m dal bersaglio e non è incapacitato.\nOlfatto e Udito Affinati: vantaggio alle prove di Saggezza (Percezione) basate sull'olfatto o sull'udito.","traits24":"Olfatto e Udito Affinati: vantaggio alle prove di Saggezza (Percezione) basate su olfatto o udito.\nPack Tactics: vantaggio ai tiri per colpire se un alleato cosciente è entro 1.5m dal bersaglio.","actions":[{"n":"Morso","atk":4,"dmg":"2d4+2","type":"Perforanti","desc":"Portata 1.5m. Se il bersaglio è una creatura, TS Forza CD 11 o cade prono."}]},{"name":"Ragno della Terra Gigante","cr14":"1/4","cr24":"1/4","type":"Bestia","size":"Media","ac14":12,"ac24":12,"hp14":11,"hd14":"2d8+2","str":10,"dex":14,"con":12,"int":2,"wis":11,"cha":4,"spd":9,"swim":0,"fly":0,"burrow":0,"climb":9,"skills":"Furtività +4","senses":"Vista cieca 3m, Percezione Passiva 10","traits14":"Scalare Ragni: può scalare superfici difficili, inclusi i soffitti, senza prove di caratteristica.\nSentire Ragnatela: a contatto con una ragnatela, conosce l'esatta posizione di altre creature a contatto con la stessa ragnatela.","traits24":"Scalare Ragni: può scalare superfici difficili, inclusi i soffitti, senza prove di caratteristica.\nSentire Ragnatela: a contatto con una ragnatela, conosce l'esatta posizione di altre creature a contatto con la stessa ragnatela.","actions":[{"n":"Morso","atk":4,"dmg":"1d4+2","type":"Perforanti","desc":"Più 2d6 danni da veleno (TS Costituzione CD 11 per dimezzare)."}]},{"name":"Coccodrillo","cr14":"1/2","cr24":"1/2","type":"Bestia","size":"Grande","ac14":12,"ac24":12,"hp14":19,"hd14":"3d10+3","str":15,"dex":10,"con":13,"int":2,"wis":10,"cha":5,"spd":6,"swim":9,"fly":0,"burrow":0,"climb":0,"skills":"Furtività +2","senses":"Percezione Passiva 10","traits14":"Trattenere il Respiro: può trattenere il respiro per 15 minuti.","traits24":"Hold Breath: trattiene il respiro per 15 minuti.","actions":[{"n":"Morso","atk":4,"dmg":"1d10+2","type":"Perforanti","desc":"Il bersaglio è Afferrato (CD 12 per sfuggire). Finché afferrato è Trattenuto; il coccodrillo non può mordere altri."}]},{"name":"Orso Bruno","cr14":"1","cr24":"1","type":"Bestia","size":"Grande","ac14":11,"ac24":11,"hp14":34,"hd14":"4d10+12","str":19,"dex":10,"con":16,"int":2,"wis":13,"cha":7,"spd":12,"swim":0,"fly":0,"burrow":0,"climb":9,"skills":"Percezione +3","senses":"Olfatto affinato (vantaggio), Percezione Passiva 13","traits14":"","traits24":"","actions":[{"n":"Morso","atk":5,"dmg":"1d8+4","type":"Perforanti","desc":"Portata 1.5m."},{"n":"Artigli","atk":5,"dmg":"2d6+4","type":"Taglienti","desc":"Portata 1.5m. (Attacco Multiplo: morso + artigli)"}]},{"name":"Aquila Gigante","cr14":"1","cr24":"1","type":"Bestia","size":"Grande","ac14":13,"ac24":13,"hp14":26,"hd14":"4d10+4","str":16,"dex":17,"con":13,"int":8,"wis":14,"cha":10,"spd":3,"swim":0,"fly":24,"burrow":0,"climb":0,"skills":"Percezione +4","senses":"Vista affinata (vantaggio), Percezione Passiva 14","traits14":"Vista Affinata: vantaggio alle prove di Saggezza (Percezione) basate sulla vista.","traits24":"Vista Affinata: vantaggio a Percezione visiva.","actions":[{"n":"Becco","atk":5,"dmg":"1d8+3","type":"Perforanti","desc":"Portata 1.5m. (Attacco Multiplo: becco + artigli)"},{"n":"Artigli","atk":5,"dmg":"2d6+3","type":"Taglienti","desc":"Portata 1.5m."}]},{"name":"Tigre con Denti a Sciabola","cr14":"2","cr24":"2","type":"Bestia","size":"Grande","ac14":12,"ac24":12,"hp14":52,"hd14":"7d10+14","str":18,"dex":14,"con":15,"int":3,"wis":12,"cha":8,"spd":12,"swim":0,"fly":0,"burrow":0,"climb":0,"skills":"Furtività +6, Percezione +3","senses":"Percezione Passiva 13","traits14":"Assalto: se si muove di almeno 6m verso un bersaglio e lo colpisce con gli artigli nello stesso turno, il bersaglio TS Forza CD 14 o cade prono. Se prono, attacco di morso come azione bonus.","traits24":"Pounce: se si muove di 6m verso il bersaglio e lo colpisce con gli artigli, TS Forza CD 14 o cade Prono. Se prono, Morso come Azione Bonus.","actions":[{"n":"Morso","atk":6,"dmg":"1d10+4","type":"Perforanti","desc":"Portata 1.5m."},{"n":"Artigli","atk":6,"dmg":"2d6+5","type":"Taglienti","desc":"Portata 1.5m."}]},{"name":"Anchilosauro","cr14":"3","cr24":"3","type":"Bestia","size":"Mastodontica","ac14":15,"ac24":15,"hp14":68,"hd14":"8d12+16","str":19,"dex":11,"con":15,"int":2,"wis":12,"cha":5,"spd":9,"swim":0,"fly":0,"burrow":0,"climb":0,"skills":"","senses":"Percezione Passiva 11","traits14":"","traits24":"","actions":[{"n":"Coda","atk":7,"dmg":"4d6+4","type":"Contundenti","desc":"Portata 3m. Il bersaglio TS Forza CD 14 o cade prono."}]},{"name":"Elefante","cr14":"4","cr24":"4","type":"Bestia","size":"Mastodontica","ac14":12,"ac24":12,"hp14":76,"hd14":"8d12+24","str":22,"dex":10,"con":17,"int":3,"wis":11,"cha":6,"spd":12,"swim":0,"fly":0,"burrow":0,"climb":0,"skills":"","senses":"Percezione Passiva 10","traits14":"Carica Travolgente: se si muove di almeno 6m verso una creatura e la colpisce con le zanne nello stesso turno, il bersaglio TS Forza CD 12 o cade prono. Se prono, calpestamento come azione bonus.","traits24":"Trampling Charge: movimento di 6m in linea retta + attacco Zanne: il bersaglio TS Forza CD 16 o cade Prono. Se prono, Azione Bonus Calpestamento.","actions":[{"n":"Zanne (Gore)","atk":8,"dmg":"3d8+6","type":"Perforanti","desc":"Portata 1.5m."},{"n":"Calpestamento","atk":8,"dmg":"3d10+6","type":"Contundenti","desc":"Portata 1.5m."}]},{"name":"Coccodrillo Gigante","cr14":"5","cr24":"5","type":"Bestia","size":"Mastodontica","ac14":14,"ac24":14,"hp14":105,"hd14":"9d12+45","str":25,"dex":10,"con":20,"int":2,"wis":10,"cha":7,"spd":9,"swim":15,"fly":0,"burrow":0,"climb":0,"skills":"","senses":"Percezione Passiva 10","traits14":"","traits24":"","actions":[{"n":"Morso","atk":8,"dmg":"3d10+5","type":"Perforanti","desc":"Portata 1.5m. Il bersaglio è Afferrato (CD 16); finché afferrato è Trattenuto."},{"n":"Coda","atk":8,"dmg":"2d8+5","type":"Contundenti","desc":"Portata 3m. Il bersaglio TS Forza CD 16 o cade prono."}]},{"name":"Mammut","cr14":"6","cr24":"6","type":"Bestia","size":"Mastodontica","ac14":13,"ac24":13,"hp14":126,"hd14":"11d12+55","str":24,"dex":11,"con":21,"int":3,"wis":11,"cha":6,"spd":12,"swim":0,"fly":0,"burrow":0,"climb":0,"skills":"","senses":"Percezione Passiva 10","traits14":"Trampling Charge: se si muove di 6m verso un bersaglio e lo colpisce con le zanne, TS Forza CD 18 o prono. Se prono, calpestamento come azione bonus.","traits24":"Trampling Charge: movimento rettilineo 6m + attacco Zanne: TS Forza CD 18 o cade Prono. Se prono, sblocca Azione Bonus Calpestamento.","actions":[{"n":"Zanne (Gore)","atk":10,"dmg":"4d8+7","type":"Perforanti","desc":"Portata 3m."},{"n":"Calpestamento","atk":10,"dmg":"4d10+7","type":"Contundenti","desc":"Portata 1.5m."}]}];

// CR numerico per confronto (gestisce frazioni come "1/4")
function crToNumber(cr){
  if(typeof cr==='number')return cr;
  if(cr.includes('/')){const[n,d]=cr.split('/');return Number(n)/Number(d);}
  return Number(cr);
}
// Calcola il CR massimo e le velocità sbloccate in base a livello/circolo Druido ed edizione
function getWildshapeLimits(){
  const lv=C.lv||1;
  const isMoon=(C.sub||'').toLowerCase().includes('luna')||(C.sub||'').toLowerCase().includes('moon');
  const ed=C.baseEdition||'2014';
  let maxCR=0,canSwim=false,canFly=false;
  if(ed==='2024'){
    if(isMoon){
      if(lv>=18)maxCR=6;else if(lv>=15)maxCR=5;else if(lv>=12)maxCR=4;else if(lv>=9)maxCR=3;else if(lv>=6)maxCR=2;else if(lv>=3)maxCR=1;
      canSwim=lv>=4;canFly=lv>=8;
    } else {
      if(lv>=8){maxCR=1;canFly=true;canSwim=true;}
      else if(lv>=4){maxCR=0.5;canSwim=true;}
      else if(lv>=2){maxCR=0.25;}
    }
  } else {
    if(isMoon){
      if(lv>=18)maxCR=6;else if(lv>=15)maxCR=5;else if(lv>=12)maxCR=4;else if(lv>=9)maxCR=3;else if(lv>=8){maxCR=2;canFly=true;canSwim=true;}else if(lv>=6)maxCR=2;else if(lv>=4){maxCR=1;canSwim=true;}else if(lv>=2)maxCR=1;
      if(lv>=8){canFly=true;canSwim=true;}
    } else {
      if(lv>=8){maxCR=1;canFly=true;canSwim=true;}
      else if(lv>=4){maxCR=0.5;canSwim=true;}
      else if(lv>=2){maxCR=0.25;}
    }
  }
  return{maxCR,canSwim,canFly,lv,isMoon,ed};
}

function showWildshapeBestiary(onSelect){
  const limits=getWildshapeLimits();
  const box=CARD([]);
  box.appendChild(ROW([
    mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'14px'}},['Scegli dal Bestiario']),
    BTN('✕',closeModal,'ghost sm')
  ],{justifyContent:'space-between',marginBottom:'6px'}));
  box.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'11px',marginBottom:'10px',lineHeight:'1.5'}},[
    'In base al tuo livello ('+limits.lv+') e circolo'+(limits.isMoon?' (Luna)':'')+', edizione '+limits.ed+': CR massimo '+limits.maxCR+
    (limits.canSwim?' · Nuoto sbloccato':' · Nuoto non sbloccato')+
    (limits.canFly?' · Volo sbloccato':' · Volo non sbloccato')
  ]));

  const listDiv=mk('div',{style:{display:'flex',flexDirection:'column',gap:'5px',maxHeight:'320px',overflowY:'auto'}});
  WILD_BESTIARY.forEach(beast=>{
    const crNum=crToNumber(limits.ed==='2024'?beast.cr24:beast.cr14);
    const needsSwim=beast.swim>0;
    const needsFly=beast.fly>0;
    const isUnlocked=crNum<=limits.maxCR && (!needsSwim||limits.canSwim) && (!needsFly||limits.canFly);
    const row=mk('div',{style:{padding:'8px 10px',borderRadius:'6px',border:'1px solid '+(isUnlocked?'var(--border)':'rgba(90,62,27,0.15)'),background:isUnlocked?'var(--card)':'rgba(0,0,0,0.15)',cursor:isUnlocked?'pointer':'not-allowed',opacity:isUnlocked?'1':'0.5'}});
    row.appendChild(ROW([
      mk('span',{style:{color:isUnlocked?'var(--gl)':'var(--tk)',fontFamily:'var(--ft)',fontSize:'13px',flex:'1'}},[beast.name]),
      mk('span',{style:{color:'var(--td)',fontSize:'10px'}},['CR '+(limits.ed==='2024'?beast.cr24:beast.cr14)]),
    ]));
    row.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'10px',marginTop:'2px'}},[
      beast.size+' · '+beast.type+' · PF '+beast.hp14+' · CA '+(limits.ed==='2024'?beast.ac24:beast.ac14)+
      (needsSwim?' · nuoto':'')+(needsFly?' · volo':'')
    ]));
    if(!isUnlocked)row.appendChild(mk('div',{style:{color:'var(--rl)',fontSize:'9px',marginTop:'2px'}},['Non ancora sbloccato']));
    if(isUnlocked)row.addEventListener('click',()=>{onSelect(beast,limits.ed);closeModal();});
    listDiv.appendChild(row);
  });
  box.appendChild(listDiv);
  showModal(box);
}

function applyBeastToCompanion(beast,edition){
  const comp=makeBlankCompanion();
  comp.name=beast.name;
  comp.creature=beast.name;
  comp.type=beast.type;
  comp.size=beast.size;
  comp.str=beast.str;comp.dex=beast.dex;comp.con=beast.con;
  comp.int=beast.int;comp.wis=beast.wis;comp.cha=beast.cha;
  comp.bac=edition==='2024'?beast.ac24:beast.ac14;
  comp.spd=beast.spd*1;comp.swim=beast.swim;comp.fly=beast.fly;comp.burrow=beast.burrow||0;comp.climb=beast.climb||0;
  comp.maxHp=beast.hp14;comp.hp=beast.hp14;
  const hdMatch=(beast.hd14||'').match(/(\d+)d(\d+)/);
  if(hdMatch){comp.hdMax=Number(hdMatch[1]);comp.hdType='1d'+hdMatch[2];}
  comp.senses=beast.senses||'';
  comp.skills=beast.skills||'';
  const traits=edition==='2024'?beast.traits24:beast.traits14;
  if(traits){
    comp.racialFeatures=traits.split('\n').filter(Boolean).map(line=>{
      const parts=line.split(':');
      return{name:(parts[0]||'').trim(),desc:(parts.slice(1).join(':')||'').trim()};
    });
  }
  comp.actions=(beast.actions||[]).map(a=>({name:a.n,desc:'Attacco: +'+a.atk+' a colpire. Danno: '+a.dmg+' '+a.type+'. '+(a.desc||'')}));
  comp.weapons=(beast.actions||[]).map(a=>({n:a.n,atk:a.atk,dmg:a.dmg,type:a.type}));
  return comp;
}

function pgCompanionGeneric(listKey, pageTitle, pageIcon, showBestiary){
  const p=mk('div',{cls:'page'});
  if(!C[listKey])C[listKey]=[];

  const headerButtons=[BTN('+ Nuovo',()=>{C[listKey].push(makeBlankCompanion());save();render();},'gold sm')];
  if(showBestiary){
    headerButtons.unshift(BTN('Bestiario',()=>{
      showWildshapeBestiary((beast,edition)=>{
        const newComp=applyBeastToCompanion(beast,edition);
        C[listKey].push(newComp);
        save();render();
      });
    },'sm',{style:{borderColor:'var(--bluel)',color:'var(--bluel)'}}));
  }

  p.appendChild(ROW([
    mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'14px',letterSpacing:'1px'}},[pageIcon+' '+pageTitle]),
    ROW(headerButtons,{gap:'6px'}),
  ],{justifyContent:'space-between',alignItems:'center',marginBottom:'10px'}));

  // ── Tracker usi Forma Selvatica (solo per Druido) ──
  if(listKey==='wildshapes'){
    const druiLv=(()=>{
      if(C.classes&&C.classes.length>0){
        const dc=C.classes.find(c=>c.name==='Druido');
        return dc?Number(dc.lv)||0:0;
      }
      return (C.cls||'').toLowerCase()==='druido'?(C.lv||0):0;
    })();
    if(druiLv>0){
      const wsEd=C.baseEdition||'2014';
      // 2014: 2 usi riposo breve (sempre, dal lv2)
      // 2024: 2 usi riposo breve lv2-19 | illimitati lv20
      // Entrambe: disponibile dal lv2
      let wsMax, wsNote;
      if(wsEd==='2024'){
        wsMax=druiLv>=20?99:2;
        wsNote=druiLv>=20?'Illimitati (lv 20)':'2 usi — Riposo Breve (2024)';
      } else {
        wsMax=2;
        wsNote='2 usi — Riposo Breve (2014)';
      }
      if(!C.wsUses)C.wsUses={cur:wsMax,max:wsMax};
      // Aggiorna max se cambia livello/edizione
      if(C.wsUses.max!==wsMax){C.wsUses.max=wsMax;C.wsUses.cur=Math.min(C.wsUses.cur,wsMax);}

      const wsAvail=Math.max(0,C.wsUses.cur||0);
      const wsCol=wsAvail===0?'var(--rl)':wsAvail<wsMax?'#e8a030':'var(--greenl)';

      // Dots
      const wsDotsDiv=mk('div',{style:{display:'flex',gap:'4px',flexWrap:'wrap'}});
      const dotCount=wsMax>=99?0:wsMax; // se illimitati non mostrare dots
      for(let i=0;i<dotCount;i++){
        const dot=mk('div',{cls:'dc'+(i<wsAvail?' on':''),style:{width:'18px',height:'18px'}});
        wsDotsDiv.appendChild(dot);
      }
      if(wsMax>=99){
        wsDotsDiv.appendChild(mk('span',{style:{color:'var(--greenl)',fontFamily:'var(--ft)',fontSize:'13px'}},['∞']));
      }

      const wsCard=CARD([
        ROW([
          mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'11px',letterSpacing:'1px'}},['USI FORMA SELVATICA']),
          mk('span',{style:{color:wsCol,fontFamily:'var(--ft)',fontSize:'13px'}},[wsMax>=99?'∞':String(wsAvail)+'/'+String(wsMax)]),
        ],{justifyContent:'space-between',alignItems:'center',marginBottom:'6px'}),
        wsDotsDiv,
        mk('div',{style:{color:'var(--tk)',fontSize:'10px',marginTop:'4px'}},[wsNote]),
        ROW([
          BTN('Usa',()=>{if((C.wsUses.cur||0)>0){C.wsUses.cur--;save();render();}},'gold sm',{style:{flex:'1',opacity:wsAvail===0&&wsMax<99?'0.4':'1'}}),
          BTN('↺ Riposo Breve',()=>{C.wsUses.cur=wsMax>=99?99:wsMax;save();render();},'sm',{style:{flex:'2',borderColor:'var(--bluel)',color:'var(--bluel)'}}),
        ],{gap:'6px',marginTop:'8px'}),
        // Campo max modificabile manualmente
        ROW([
          mk('span',{style:{color:'var(--tk)',fontSize:'10px',flexShrink:0}},['Max (modif.):']),
          NI(wsMax>=99?99:wsMax,v=>{C.wsUses.max=Math.max(1,v);C.wsUses.cur=Math.min(C.wsUses.cur||0,C.wsUses.max);save();render();},1,99,{width:'48px',fontSize:'11px'}),
        ],{gap:'6px',marginTop:'6px',alignItems:'center'}),
      ]);
      p.appendChild(wsCard);
    }
  }

  if(C[listKey].length===0){
    p.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'13px',textAlign:'center',padding:'32px',fontFamily:'var(--fb)'}},
      ['Nessun '+pageTitle.toLowerCase()+' ancora.',mk('br'),'Clicca + Nuovo per crearne uno.']
    ));
    return p;
  }

  C[listKey].forEach((comp,ci)=>{
    const isOpen=comp._open!==false;
    const S={str:sm(comp.str),dex:sm(comp.dex),con:sm(comp.con),int:sm(comp.int),wis:sm(comp.wis),cha:sm(comp.cha)};
    const SN={str:'For',dex:'Des',con:'Cos',int:'Int',wis:'Sag',cha:'Car'};
    const SL2={str:'FOR',dex:'DES',con:'COS',int:'INT',wis:'SAG',cha:'CAR'};
    const pb=C.prof||2;
    const acT=(comp.bac||10)+(comp.acm||[]).filter(m=>m.on).reduce((a,m)=>a+(Number(m.v)||0),0);

    const card=mk('div',{style:{marginBottom:'10px',border:'1px solid '+(isOpen?'var(--border)':'rgba(90,62,27,0.3)'),borderRadius:'8px',overflow:'hidden',background:isOpen?'var(--card)':'transparent'}});

    // Header riga collassabile
    const hdr=mk('div',{style:{display:'flex',alignItems:'center',gap:'8px',padding:'9px 12px',cursor:'pointer',background:isOpen?'rgba(0,0,0,0.2)':'transparent'}});
    hdr.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px',flexShrink:0}},[isOpen?'▲':'▼']));
    const nameI=mk('input',{type:'text',value:comp.name||'',placeholder:'Nome '+pageTitle+'...',style:{flex:'1',fontFamily:'var(--ft)',fontSize:'13px',color:'var(--gl)',background:'transparent',border:'none',outline:'none',minWidth:0}});
    nameI.addEventListener('change',ev=>{C[listKey][ci].name=ev.target.value;save();});
    nameI.addEventListener('click',ev=>ev.stopPropagation());
    hdr.appendChild(nameI);
    hdr.appendChild(mk('span',{style:{color:'var(--gold)',fontSize:'11px',flexShrink:0}},['PF '+(comp.hp||0)+'/'+(comp.maxHp||0)+' · CA '+acT]));
    const delBtn=BTN('✕',()=>{if(confirm('Eliminare '+(comp.name||pageTitle)+'?')){C[listKey].splice(ci,1);save();render();}},'ghost sm',{style:{padding:'0 4px',fontSize:'11px',flexShrink:0}});
    delBtn.addEventListener('click',ev=>ev.stopPropagation());
    hdr.appendChild(delBtn);
    hdr.addEventListener('click',()=>{C[listKey][ci]._open=!isOpen;save();render();});
    card.appendChild(hdr);

    if(!isOpen){p.appendChild(card);return;}

    const body=mk('div',{style:{padding:'10px 12px'}});

    // Info base
    body.appendChild(GRID([
      DIV([LBL('Creatura'),TI(comp.creature||'',v=>{C[listKey][ci].creature=v;save();},'Tipo creatura',{fontSize:'12px'})]),
      DIV([LBL('Legato a'),TI(comp.boundTo||'',v=>{C[listKey][ci].boundTo=v;save();},C.name||'',{fontSize:'12px'})]),
      DIV([LBL('Taglia'),TI(comp.size||'',v=>{C[listKey][ci].size=v;save();},'Piccola',{fontSize:'12px'})]),
    ],'1fr 1fr 1fr',4,{marginBottom:'6px'}));
    body.appendChild(GRID([
      DIV([LBL('Allineamento'),TI(comp.align||'',v=>{C[listKey][ci].align=v;save();},'',{fontSize:'12px'})]),
      DIV([LBL('Peso'),TI(comp.weight||'',v=>{C[listKey][ci].weight=v;save();},'',{fontSize:'12px'})]),
      DIV([LBL('Tipo Creatura'),TI(comp.type||'',v=>{C[listKey][ci].type=v;save();},'Costrutto, Bestia...',{fontSize:'12px'})]),
    ],'1fr 1fr 1fr',4,{marginBottom:'10px'}));

    // Caratteristiche
    const statsGrid=GRID(['str','dex','con','int','wis','cha'].map(k=>{
      const modDiv=mk('div',{style:{fontSize:'18px',color:'var(--gl)',fontFamily:'var(--ft)',cursor:'pointer',lineHeight:'1',textAlign:'center'}},[fm(S[k])]);
      const inp=mk('input',{type:'number',value:String(comp[k]),style:{width:'100%',fontSize:'11px',marginTop:'2px',textAlign:'center'}});
      inp.addEventListener('change',ev=>{C[listKey][ci][k]=Math.max(1,Math.min(30,Number(ev.target.value)||10));save();render();});
      modDiv.addEventListener('click',()=>showRoll('1d20'+fm(S[k]),SN[k]));
      return CARD([LBL(SN[k]),modDiv,inp],{textAlign:'center',padding:'6px'});
    }),'repeat(3,1fr)',4,{marginBottom:'8px'});
    body.appendChild(statsGrid);

    // Tiri Salvezza
    const svRow=mk('div',{style:{display:'flex',flexWrap:'wrap',gap:'4px',marginBottom:'8px'}});
    ['str','dex','con','int','wis','cha'].forEach(k=>{
      const total=S[k]+((comp.sp||{})[k]?pb:0);
      const chip=mk('div',{style:{display:'flex',alignItems:'center',gap:'3px',fontSize:'10px'}});
      const chk2=CHK(!!(comp.sp||{})[k],v=>{C[listKey][ci].sp[k]=v;save();render();});
      chip.appendChild(chk2);
      chip.appendChild(mk('span',{style:{color:'var(--td)'}},[SL2[k]]));
      const rb=BTN(fm(total),()=>showRoll('1d20'+fm(total),'TS '+SL2[k]),'gold sm',{style:{padding:'1px 6px',fontSize:'10px'}});
      chip.appendChild(rb);
      svRow.appendChild(chip);
    });
    body.appendChild(CARD([LBL('Tiri Salvezza'),svRow]));

    // CA / Iniziativa / Velocità
    body.appendChild(GRID([
      CARD([LBL('CA'),(()=>{const e=mk('div',{style:{fontSize:'20px',color:'var(--gl)',fontFamily:'var(--ft)',textAlign:'center'}},[String(acT)]);return e;})(),(()=>{const inp=mk('input',{type:'number',value:String(comp.bac||10),style:{width:'100%',textAlign:'center',fontSize:'16px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box',marginTop:'4px'}});inp.addEventListener('change',ev=>{C[listKey][ci].bac=Number(ev.target.value)||10;save();render();});return inp;})()],{textAlign:'center',padding:'6px'}),
      CARD([LBL('Iniziativa'),(()=>{const e=mk('div',{style:{fontSize:'18px',color:'var(--gold)',fontFamily:'var(--ft)',cursor:'pointer',textAlign:'center'}},[fm(S.dex)]);e.addEventListener('click',()=>showRoll('1d20'+fm(S.dex+(C.featInitBonus||0)),'Iniziativa'));return e;})()],{textAlign:'center',padding:'6px'}),
      CARD([LBL('Vel. (m)'),(()=>{const inp=mk('input',{type:'number',value:String(comp.spd||30),style:{width:'100%',textAlign:'center',fontSize:'15px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].spd=Number(ev.target.value)||0;save();});return inp;})()],{textAlign:'center',padding:'6px'}),
    ],'1fr 1fr 1fr',4,{marginBottom:'6px'}));
    body.appendChild(GRID([
      DIV([LBL('Volare (m)'),(()=>{const inp=mk('input',{type:'number',value:String(comp.fly||0),style:{width:'100%',textAlign:'center',fontSize:'15px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].fly=Number(ev.target.value)||0;save();});return inp;})()]),
      DIV([LBL('Nuotare (m)'),(()=>{const inp=mk('input',{type:'number',value:String(comp.swim||0),style:{width:'100%',textAlign:'center',fontSize:'15px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].swim=Number(ev.target.value)||0;save();});return inp;})()]),
      DIV([LBL('Scavare (m)'),(()=>{const inp=mk('input',{type:'number',value:String(comp.burrow||0),style:{width:'100%',textAlign:'center',fontSize:'15px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].burrow=Number(ev.target.value)||0;save();});return inp;})()]),
      DIV([LBL('Arrampicare (m)'),(()=>{const inp=mk('input',{type:'number',value:String(comp.climb||0),style:{width:'100%',textAlign:'center',fontSize:'15px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].climb=Number(ev.target.value)||0;save();});return inp;})()]),
    ],'1fr 1fr 1fr 1fr',4,{marginBottom:'10px'}));

    // PF
    body.appendChild(GRID([
      CARD([LBL('PF Max'),(()=>{const inp=mk('input',{type:'number',value:String(comp.maxHp||0),style:{width:'100%',textAlign:'center',fontSize:'16px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].maxHp=Math.max(0,Number(ev.target.value)||0);if(C[listKey][ci].hp>C[listKey][ci].maxHp)C[listKey][ci].hp=C[listKey][ci].maxHp;save();render();});return inp;})()],{textAlign:'center',padding:'6px'}),
      CARD([LBL('PF Attuali'),(()=>{const hpCol=(comp.hp||0)<=0?'var(--rl)':(comp.hp||0)<(comp.maxHp||0)*.5?'#e8a030':'var(--greenl)';const inp=mk('input',{type:'number',value:String(comp.hp||0),style:{width:'100%',textAlign:'center',fontSize:'16px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:hpCol,boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].hp=Math.max(-999,Math.min(comp.maxHp||0,Number(ev.target.value)||0));save();render();});return inp;})()],{textAlign:'center',padding:'6px'}),
      CARD([LBL('PF Temp.'),(()=>{const inp=mk('input',{type:'number',value:String(comp.thp||0),style:{width:'100%',textAlign:'center',fontSize:'16px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--bluel)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].thp=Math.max(0,Number(ev.target.value)||0);save();});return inp;})()],{textAlign:'center',padding:'6px'}),
    ],'1fr 1fr 1fr',4,{marginBottom:'6px'}));

    // Dadi vita
    const hdAvail=Math.max(0,(comp.hdMax||1)-(comp.hdUsed||0));
    body.appendChild(CARD([
      ROW([
        LBL('Dadi Vita',{marginBottom:'0'}),
        mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'13px'}},[String(hdAvail)+'/'+String(comp.hdMax||1)]),
        SEL(comp.hdType||'1d8',[['1d6','1d6'],['1d8','1d8'],['1d10','1d10'],['1d12','1d12']],v=>{C[listKey][ci].hdType=v;save();},{fontSize:'11px',width:'60px'}),
        (()=>{const inp=mk('input',{type:'number',value:String(comp.hdMax||1),style:{width:'42px',textAlign:'center',fontSize:'13px',padding:'3px 2px',border:'1px solid var(--border)',borderRadius:'var(--r)',background:'var(--card)',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].hdMax=Math.max(1,Number(ev.target.value)||1);save();render();});return inp;})(),
      ],{gap:'6px',alignItems:'center'}),
      BTN('Usa Dado',()=>{
        if((comp.hdUsed||0)>=(comp.hdMax||1))return;
        const cm=sm(comp.con);const r=roll((comp.hdType||'1d8')+(cm>=0?'+'+cm:String(cm)));
        C[listKey][ci].hp=Math.min(comp.maxHp||0,(comp.hp||0)+Math.max(1,r.t));
        C[listKey][ci].hdUsed=(comp.hdUsed||0)+1;save();render();
      },'gold sm',{style:{marginTop:'6px'}})
    ]));

    // Attacco Incantesimi / CD / Percezione Passiva
    body.appendChild(GRID([
      DIV([LBL('Attacco Incant.'),(()=>{const inp=mk('input',{type:'number',value:String(comp.spAttack||0),style:{width:'100%',textAlign:'center',fontSize:'15px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].spAttack=Number(ev.target.value)||0;save();});return inp;})()]),
      DIV([LBL('CD Incant.'),(()=>{const inp=mk('input',{type:'number',value:String(comp.spDC||0),style:{width:'100%',textAlign:'center',fontSize:'15px',padding:'4px 2px',border:'none',borderBottom:'1px solid var(--border)',background:'transparent',color:'var(--text)',boxSizing:'border-box'}});inp.addEventListener('change',ev=>{C[listKey][ci].spDC=Number(ev.target.value)||0;save();});return inp;})()]),
      DIV([LBL('Perc. Passiva'),mk('div',{style:{textAlign:'center',color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'15px',paddingTop:'3px'}},[String(10+S.wis)])]),
    ],'1fr 1fr 1fr',4,{marginTop:'8px',marginBottom:'8px'}));

    // Resistenze/Immunità/Vulnerabilità
    const resSection=CARD([LBL('Resistenze, Immunità, Vulnerabilità')]);
    [
      {key:'resistances',label:'Resistenze',color:'var(--greenl)',bg:'rgba(42,107,58,0.15)'},
      {key:'immunities',label:'Immunità',color:'var(--gold)',bg:'rgba(201,168,76,0.1)'},
      {key:'vulnerabilities',label:'Vulnerabilità',color:'var(--rl)',bg:'rgba(139,32,32,0.15)'},
    ].forEach(({key,label,color,bg})=>{
      const sec=mk('div',{style:{marginTop:'6px'}});
      sec.appendChild(mk('div',{style:{color:color,fontSize:'9px',fontFamily:'var(--ft)',letterSpacing:'1px',marginBottom:'3px'}},[label.toUpperCase()]));
      const chips=mk('div',{style:{display:'flex',flexWrap:'wrap',gap:'3px'}});
      (comp[key]||[]).forEach((dt,di)=>{
        const chip=mk('span',{style:{fontSize:'10px',padding:'1px 6px',borderRadius:'7px',border:'1px solid '+color,color:color,background:bg,display:'inline-flex',alignItems:'center',gap:'3px',cursor:'pointer'}});
        chip.appendChild(mk('span',null,[dt]));
        const x=mk('span',{style:{fontSize:'8px',opacity:'0.7'}},['✕']);
        x.addEventListener('click',()=>{C[listKey][ci][key].splice(di,1);save();render();});
        chip.appendChild(x);
        chips.appendChild(chip);
      });
      const addSel=mk('select',{style:{fontSize:'10px',background:'var(--card)',border:'1px solid var(--border)',color:'var(--td)',borderRadius:'4px',padding:'1px 3px'}});
      addSel.appendChild(mk('option',{value:''},['+']));
      DAMAGE_TYPES_C.filter(d=>!(comp[key]||[]).includes(d)).forEach(d=>{addSel.appendChild(mk('option',{value:d},[d]));});
      addSel.addEventListener('change',ev=>{if(!ev.target.value)return;if(!C[listKey][ci][key])C[listKey][ci][key]=[];C[listKey][ci][key].push(ev.target.value);save();render();});
      chips.appendChild(addSel);
      sec.appendChild(chips);
      resSection.appendChild(sec);
    });
    // Immunità condizioni
    const condImmSec=mk('div',{style:{marginTop:'6px'}});
    condImmSec.appendChild(mk('div',{style:{color:'var(--gold)',fontSize:'9px',fontFamily:'var(--ft)',letterSpacing:'1px',marginBottom:'3px'}},['IMMUNITÀ CONDIZIONI']));
    const condChips=mk('div',{style:{display:'flex',flexWrap:'wrap',gap:'3px'}});
    if(!comp.condImmunities)comp.condImmunities=[];
    (comp.condImmunities||[]).forEach((cond,ci2)=>{
      const chip=mk('span',{style:{fontSize:'10px',padding:'1px 6px',borderRadius:'7px',border:'1px solid var(--gold)',color:'var(--gold)',background:'rgba(201,168,76,0.1)',display:'inline-flex',alignItems:'center',gap:'3px',cursor:'pointer'}});
      chip.appendChild(mk('span',null,[cond]));
      const x=mk('span',{style:{fontSize:'8px',opacity:'0.7'}},['✕']);
      x.addEventListener('click',()=>{C[listKey][ci].condImmunities.splice(ci2,1);save();render();});
      chip.appendChild(x);
      condChips.appendChild(chip);
    });
    const condSel=mk('select',{style:{fontSize:'10px',background:'var(--card)',border:'1px solid var(--border)',color:'var(--td)',borderRadius:'4px',padding:'1px 3px'}});
    condSel.appendChild(mk('option',{value:''},['+']));
    CONDITION_TYPES_C.filter(c=>!(comp.condImmunities||[]).includes(c)).forEach(c=>{condSel.appendChild(mk('option',{value:c},[c]));});
    condSel.addEventListener('change',ev=>{
      if(!ev.target.value)return;
      if(!C[listKey][ci].condImmunities)C[listKey][ci].condImmunities=[];
      C[listKey][ci].condImmunities.push(ev.target.value);save();render();
      ev.target.value='';
    });
    condChips.appendChild(condSel);
    condImmSec.appendChild(condChips);
    resSection.appendChild(condImmSec);
    body.appendChild(resSection);

    // Sensi e Linguaggi
    body.appendChild(GRID([
      DIV([LBL('Sensi'),TA(comp.senses||'',v=>{C[listKey][ci].senses=v;},'Scurovisione 18m, Percezione cieca...')]),
      DIV([LBL('Linguaggi'),TA(comp.languages||'',v=>{C[listKey][ci].languages=v;},'Comprende il Comune...')]),
    ],'1fr 1fr',6,{marginTop:'8px'}));

    // Abilità standard — collassabile, cliccabili per tirare
    if(!comp.skillsOpen)comp.skillsOpen=false;
    const SKILL_DEFS=[
      ['acrobazia','dex'],['addestrare animali','wis'],['arcano','int'],['atletica','str'],
      ['intrattenere','cha'],['furtività','dex'],['indagare','int'],['inganno','cha'],
      ['intimidazione','cha'],['intuizione','wis'],['medicina','wis'],['natura','int'],
      ['percezione','wis'],['persuasione','cha'],['rapidità di mano','dex'],['religione','int'],
      ['sopravvivenza','wis'],['storia','int'],
    ];
    const skillsSec=mk('div',{style:{marginTop:'8px'}});
    const skillsHdr=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',cursor:'pointer',padding:'4px 0'}});
    skillsHdr.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px'}},[comp.skillsOpen?'▲':'▼']));
    skillsHdr.appendChild(mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'12px'}},['Abilità (tira dado)']));
    skillsHdr.addEventListener('click',()=>{C[listKey][ci].skillsOpen=!comp.skillsOpen;save();render();});
    skillsSec.appendChild(skillsHdr);
    if(comp.skillsOpen){
      if(!comp.skillProf)comp.skillProf={};
      const skillsList=mk('div',{style:{marginTop:'4px'}});
      SKILL_DEFS.forEach(([skName,skStat])=>{
        const isProf=!!(comp.skillProf||{})[skName];
        const total=S[skStat]+(isProf?pb:0);
        const skRow=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',padding:'3px 0',borderBottom:'1px solid rgba(90,62,27,.15)'}});
        const profChk=CHK(isProf,v=>{if(!C[listKey][ci].skillProf)C[listKey][ci].skillProf={};C[listKey][ci].skillProf[skName]=v;save();render();});
        skRow.appendChild(profChk);
        skRow.appendChild(mk('span',{style:{color:isProf?'var(--text)':'var(--td)',fontFamily:'var(--fb)',fontSize:'12px',flex:'1',textTransform:'capitalize'}},[skName+' ('+SL2[skStat]+')']));
        const skRollBtn=BTN(fm(total),()=>showRoll('1d20'+fm(total),skName.charAt(0).toUpperCase()+skName.slice(1)),'gold sm',{style:{minWidth:'40px',padding:'2px 6px',fontFamily:'var(--ft)',fontSize:'12px'}});
        skRow.appendChild(skRollBtn);
        skillsList.appendChild(skRow);
      });
      skillsSec.appendChild(skillsList);
    }
    body.appendChild(skillsSec);

    // Abilità/Competenze (note libere aggiuntive)
    body.appendChild(DIV([LBL('Note Abilità & Competenze'),TA(comp.skills||'',v=>{C[listKey][ci].skills=v;},'Es. Vantaggio a Percezione, doppio bonus su Furtività...')],{marginTop:'8px'}));

    // Attacchi/Armi — cliccabili per tirare i dadi
    const wpSec=mk('div',{style:{marginTop:'8px'}});
    wpSec.appendChild(ROW([LBL('Attacchi'),BTN('+ Attacco',()=>{if(!C[listKey][ci].weapons)C[listKey][ci].weapons=[];C[listKey][ci].weapons.push({n:'',atk:0,dmg:'1d6',type:''});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'}));
    (comp.weapons||[]).forEach((w,wi)=>{
      const wRow=mk('div',{style:{marginTop:'6px',padding:'6px',background:'rgba(0,0,0,0.12)',borderRadius:'6px'}});
      wRow.appendChild(GRID([
        DIV([LBL('Nome'),TI(w.n||'',v=>{C[listKey][ci].weapons[wi].n=v;save();},'Artigli',{fontSize:'11px'})]),
        DIV([LBL('Bonus Colpire'),NI(w.atk||0,v=>{C[listKey][ci].weapons[wi].atk=v;save();},undefined,undefined,{width:'100%'})]),
        DIV([LBL('Dado Danno'),TI(w.dmg||'',v=>{C[listKey][ci].weapons[wi].dmg=v;save();},'1d6',{fontSize:'11px'})]),
        DIV([LBL('Tipo Danno'),TI(w.type||'',v=>{C[listKey][ci].weapons[wi].type=v;save();},'Tagliente',{fontSize:'11px'})]),
      ],'2fr 1fr 1fr 1fr',4));
      const rollRow=ROW([
        BTN('⚄ Tira Attacco',()=>{
          const p2=document.getElementById('rpop');
          p2.innerHTML='';
          p2.appendChild(mk('div',{style:{color:'var(--td)',fontFamily:'var(--ft)',fontSize:'11px',marginBottom:'6px',letterSpacing:'1px'}},[(w.n||'Attacco')]));
          const hitR=roll('1d20'+fm(w.atk||0));
          const dmgR=roll(w.dmg||'1d6');
          const isCrit=hitR.r[0]===20;
          const rRow=mk('div',{style:{display:'flex',gap:'10px',alignItems:'flex-start'}});
          const hitCol=mk('div',{style:{textAlign:'center',flex:'1'}});
          hitCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},['COLPIRE']));
          hitCol.appendChild(mk('div',{style:{color:isCrit?'var(--gl)':'var(--text)',fontFamily:'var(--ft)',fontSize:'22px',lineHeight:'1'}},[String(hitR.t)]));
          rRow.appendChild(hitCol);
          rRow.appendChild(mk('div',{style:{width:'1px',background:'var(--border)',alignSelf:'stretch'}}));
          const dmgCol=mk('div',{style:{textAlign:'center',flex:'1'}});
          dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'10px',marginBottom:'2px'}},['DANNI']));
          dmgCol.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'22px',lineHeight:'1'}},[String(dmgR.t)]));
          dmgCol.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'9px',marginTop:'2px'}},[w.dmg+(w.type?' '+w.type:'')]));
          rRow.appendChild(dmgCol);
          p2.appendChild(rRow);
          if(typeof addRpopCloseBtn==='function')addRpopCloseBtn(p2);
          p2.style.display='block';
          clearTimeout(rpt);rpt=setTimeout(()=>p2.style.display='none',6000);
        },'gold sm',{style:{flex:'1'}}),
        BTN('✕',()=>{C[listKey][ci].weapons.splice(wi,1);save();render();},'ghost sm'),
      ],{gap:'6px',marginTop:'4px'});
      wRow.appendChild(rollRow);
      wpSec.appendChild(wRow);
    });
    body.appendChild(wpSec);

    // Sezioni testo libero: Tratti Razziali, Azione, Azione Bonus, Reazione
    [
      ['racialFeatures','Tratti Razziali'],
      ['actions','Azione'],
      ['bonusActions','Azione Bonus'],
      ['reactions','Reazione'],
    ].forEach(([fKey,fLabel])=>{
      const fSec=mk('div',{style:{marginTop:'8px'}});
      fSec.appendChild(ROW([LBL(fLabel),BTN('+',()=>{if(!C[listKey][ci][fKey])C[listKey][ci][fKey]=[];C[listKey][ci][fKey].push({name:'',desc:''});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'}));
      (comp[fKey]||[]).forEach((feat,fi)=>{
        const featCard2=mk('div',{style:{marginTop:'4px',border:'1px solid rgba(90,62,27,0.3)',borderRadius:'5px',padding:'5px'}});
        featCard2.appendChild(ROW([TI(feat.name||'',v=>{C[listKey][ci][fKey][fi].name=v;save();},'Nome',{flex:'1',fontFamily:'var(--ft)',fontSize:'11px'}),BTN('✕',()=>{C[listKey][ci][fKey].splice(fi,1);save();render();},'ghost sm')]));
        const ta2=TA(feat.desc||'',v=>{C[listKey][ci][fKey][fi].desc=v;},'Descrizione');
        ta2.style.marginTop='3px';ta2.style.fontSize='11px';
        featCard2.appendChild(ta2);
        fSec.appendChild(featCard2);
      });
      body.appendChild(fSec);
    });

    // Equipaggiamento, Personalità, Aspetto
    body.appendChild(DIV([LBL('Equipaggiamento'),TA(comp.equipment||'',v=>{C[listKey][ci].equipment=v;})],{marginTop:'8px'}));
    body.appendChild(DIV([LBL('Personalità'),TA(comp.personality||'',v=>{C[listKey][ci].personality=v;})],{marginTop:'8px'}));
    body.appendChild(DIV([LBL('Aspetto'),TA(comp.appearance||'',v=>{C[listKey][ci].appearance=v;})],{marginTop:'8px'}));

    card.appendChild(body);
    p.appendChild(card);
  });

  return p;
}

function pgCompanions(){ return pgCompanionGeneric('companions','Companion','',false); }
function pgWildshape(){ return pgCompanionGeneric('wildshapes','Forma Selvatica','',true); }

function pgHomebrew(){
  const p=mk('div',{cls:'page'});
  const hdr=ROW([mk('span',{style:{color:'var(--gold)',fontFamily:'var(--ft)',fontSize:'13px'}},['Sezioni Personalizzate']),BTN('+ Sezione',()=>{C.cs.push({t:'Nuova Sezione',c:''});save();render();},'gold sm')],{justifyContent:'space-between',alignItems:'center'});
  p.appendChild(hdr);
  (C.cs||[]).forEach((s,i)=>{
    p.appendChild(CARD([
      ROW([TI(s.t||'',v=>{C.cs[i].t=v;save();},'',{flex:'1',fontFamily:'var(--ft)',fontSize:'13px'}),BTN('✕',()=>{C.cs.splice(i,1);save();render();},'ghost sm')],{marginBottom:'6px'}),
      TA(s.c||'',v=>{C.cs[i].c=v;save();},'Contenuto libero...',{width:'100%',minHeight:'70px'})
    ]));
  });

  const trkCard=CARD([ROW([LBL('Tracker Attività'),BTN('+ Attività',()=>{C.ta.push({n:'',cur:0,goal:10});save();render();},'sm')],{justifyContent:'space-between',alignItems:'center'})]);
  (C.ta||[]).forEach((a,i)=>{
    const pct=Math.min(100,Math.round(((a.cur||0)/(a.goal||1))*100));
    const trow=mk('div',{style:{marginTop:'8px'}});
    trow.appendChild(ROW([TI(a.n||'',v=>{C.ta[i].n=v;save();},'Nome attività',{flex:'1',fontSize:'12px'}),BTN('✕',()=>{C.ta.splice(i,1);save();render();},'ghost sm')]));
    const pbFill=mk('div',{cls:'pbf',style:{width:pct+'%'}});
    const pctLbl=mk('div',{style:{textAlign:'right',color:'var(--td)',fontSize:'10px'}},[pct+'%']);
    function updateBar(){const p2=Math.min(100,Math.round(((C.ta[i].cur||0)/(C.ta[i].goal||1))*100));pbFill.style.width=p2+'%';pctLbl.textContent=p2+'%';}
    trow.appendChild(ROW([
      BTN('−',()=>{C.ta[i].cur=Math.max(0,(C.ta[i].cur||0)-1);save();updateBar();},'sm'),
      NI(a.cur||0,v=>{C.ta[i].cur=v;save();updateBar();},undefined,undefined,{width:'46px'}),
      mk('span',{style:{color:'var(--td)',fontSize:'12px'}},['/']),
      NI(a.goal||10,v=>{C.ta[i].goal=v;save();updateBar();},undefined,undefined,{width:'46px'}),
      BTN('+',()=>{C.ta[i].cur=Math.min(C.ta[i].goal||10,(C.ta[i].cur||0)+1);save();updateBar();},'sm'),
    ],{marginTop:'4px'}));
    trow.appendChild(mk('div',{cls:'pb'},[pbFill]));
    trow.appendChild(pctLbl);
    trkCard.appendChild(trow);
  });
  p.appendChild(trkCard);
  return p;
}

// ══ RENDER ══
// ── DATABASE TALENTI (più usati 2014 + 2024) ──
const FEATS_DB=[
  // 2014
  {name:'Allerta',en:'Alert',ed:'2014',desc:'+5 all\'iniziativa. Non puoi essere sorpreso quando sei cosciente. I nemici nascosti non ottengono vantaggio contro di te.'},
  {name:'Atletico',en:'Athlete',ed:'2014',desc:'Aumenta FOR o DES di 1. Alzarsi richiede solo 5 piedi di movimento. Arrampicarsi non riduce la velocità. Corsa con salto a piedi fermi.'},
  {name:'Attore',en:'Actor',ed:'2014',desc:'Aumenta CAR di 1. Vantaggio a Inganno e Intrattenere per impersonare. Puoi imitare voci e suoni.'},
  {name:'Assaltatore',en:'Charger',ed:'2014',desc:'Quando usi Scatto, puoi fare un attacco bonus o spinta da 10 piedi.'},
  {name:'Esperto di Balestre',en:'Crossbow Expert',ed:'2014',desc:'Ignori il caricamento. Corpo a corpo non impone svantaggio. Attacco bonus con mano con balestra a una mano.'},
  {name:'Duellante Difensivo',en:'Defensive Duelist',ed:'2014',desc:'Reazione: +bonus competenza alla CA contro un attacco quando impugni un\'arma finesse.'},
  {name:'Combattente con Due Armi',en:'Dual Wielder',ed:'2014',desc:'+1 CA con due armi. Puoi combattere con due armi anche se non sono leggere. Estrarre/riporre due armi con un\'azione.'},
  {name:'Esploratore di Dungeon',en:'Dungeon Delver',ed:'2014',desc:'Vantaggio a Percezione e Indagare per porte e passaggi segreti. Vantaggio a TS vs trappole. Resistenza ai danni da trappole.'},
  {name:'Resistente',en:'Durable',ed:'2014',desc:'Aumenta COS di 1. Quando tiri dadi vita, il minimo è 2×mod COS.'},
  {name:'Adepto Elementale',en:'Elemental Adept',ed:'2014',desc:'I tuoi incantesimi ignorano la resistenza a un tipo di danno scelto. Tratta i 1 come 2 per quel danno.'},
  {name:'Lottatore',en:'Grappler',ed:'2014',desc:'Vantaggio agli attacchi su creature afferrate. Puoi immobilizzare la creatura (anche tu sei immobilizzato).'},
  {name:'Grande Maestro delle Armi',en:'Great Weapon Master',ed:'2014',desc:'Critico o abbatti nemico: attacco bonus come azione bonus. Puoi subire -5 a colpire per +10 danni.'},
  {name:'Guaritore',en:'Healer',ed:'2014',desc:'Kit da guaritore stabilizza con 1 PF. Kit da guaritore: cura 1d6+4+MD della creatura.'},
  {name:'Armatura Pesante',en:'Heavily Armored',ed:'2014',desc:'Aumenta FOR di 1. Competenza nelle armature pesanti.'},
  {name:'Maestro delle Armature Pesanti',en:'Heavy Armor Master',ed:'2014',desc:'Aumenta FOR di 1. In armatura pesante, riduci danni non magici da perforanti/taglienti/contundenti di 3.'},
  {name:'Leader Ispiratore',en:'Inspiring Leader',ed:'2014',desc:'10 min, 6 creature: ognuna guadagna PF temp = livello + mod CAR.'},
  {name:'Mente Acuta',en:'Keen Mind',ed:'2014',desc:'Aumenta INT di 1. Sai sempre verso nord, ore senza dormire, cose memorizzate negli ultimi 30 giorni.'},
  {name:'Fortunato',en:'Lucky',ed:'2014',desc:'3 punti fortuna/riposo lungo. Puoi ritirare un d20 per attacchi, prove, TS, o far ritirare un attacco contro di te.'},
  {name:'Cacciatore di Maghi',en:'Mage Slayer',ed:'2014',desc:'Reazione: attacca un incantatore nel raggio. Vantaggio ai TS vs incantesimi. Concentrazione: svantaggio al TS per mantenere.'},
  {name:'Iniziato alla Magia',en:'Magic Initiate',ed:'2014',desc:'Scegli una classe: due trucchetti + 1 incantesimo di 1° livello (1/riposo lungo).'},
  {name:'Adepto Marziale',en:'Martial Adept',ed:'2014',desc:'2 manovre da Battle Master. 1 dado di superiorità (d6). Si recupera col riposo lungo.'},
  {name:'Maestro delle Armature Medie',en:'Medium Armor Master',ed:'2014',desc:'Armatura media: bonus max DES diventa +3. Furtività senza svantaggio in armatura media.'},
  {name:'Mobile',en:'Mobile',ed:'2014',desc:'+3m di velocità. Scattare in terreno difficile non costa movimento extra. Se attacchi, non provochi opportunità da quella creatura.'},
  {name:'Armatura Media',en:'Moderately Armored',ed:'2014',desc:'Aumenta FOR o DES di 1. Competenza in armature medie e scudi.'},
  {name:'Combattente a Cavallo',en:'Mounted Combatant',ed:'2014',desc:'Vantaggio su creature più piccole della tua cavalcatura. Reindirizza attacchi alla cavalcatura verso di te. Cavalcatura TS con successo = nessun danno.'},
  {name:'Osservatore',en:'Observant',ed:'2014',desc:'Aumenta INT o SAG di 1. +5 Percezione e Indagare passivi. Puoi leggere le labbra.'},
  {name:'Maestro delle Armi ad Asta',en:'Polearm Master',ed:'2014',desc:'Attacco bonus con estremità dell\'arma (1d4). Opportunità quando creature entrano nel tuo raggio.'},
  {name:'Tenace',en:'Resilient',ed:'2014',desc:'Aumenta un attributo di 1. Competenza nei TS di quell\'attributo.'},
  {name:'Incantatore Rituale',en:'Ritual Caster',ed:'2014',desc:'Scegli una classe: competenza in rituali. Libro dei rituali con 2 incantesimi di 1°. Puoi aggiungere altri rituali.'},
  {name:'Attaccante Selvaggio',en:'Savage Attacker',ed:'2014',desc:'Una volta per turno, puoi ritirare i dadi danno e scegliere il risultato migliore.'},
  {name:'Sentinella',en:'Sentinel',ed:'2014',desc:'Attacchi di opportunità azzerano velocità. Puoi fare opportunità anche se la creatura usa Disimpegno. Reazione se attaccano un alleato vicino.'},
  {name:'Tiratore Scelto',en:'Sharpshooter',ed:'2014',desc:'Attacchi a lunga gittata senza svantaggio. Ignora copertura +2/+5. -5 a colpire per +10 danni.'},
  {name:'Maestro dello Scudo',en:'Shield Master',ed:'2014',desc:'Azione bonus: spingi con lo scudo. +2 CA ai TS su DES. Azione bonus: redireziona effetti area.'},
  {name:'Competente',en:'Skilled',ed:'2014',desc:'Competenza in tre abilità o strumenti a tua scelta.'},
  {name:'Furtivo',en:'Skulker',ed:'2014',desc:'Puoi nasconderti con visibilità oscurata. Mancato con attacco a distanza non svela posizione. Luce fioca non impone svantaggio a Percezione.'},
  {name:'Cecchino Arcano',en:'Spell Sniper',ed:'2014',desc:'Raddoppia la gittata degli incantesimi con tiro per colpire. Ignora copertura +2/+5. Impara un trucchetto con tiro per colpire.'},
  {name:'Rissoso',en:'Tavern Brawler',ed:'2014',desc:'Aumenta FOR o COS di 1. Competenza con armi improvvisate. Attacco senz\'armi con d4. Tentativo di afferrare come azione bonus.'},
  {name:'Duro a Morire',en:'Tough',ed:'2014',desc:'+2 PF per ogni livello (anche retroattivo).'},
  {name:'Incantatore Guerriero',en:'War Caster',ed:'2014',desc:'Vantaggio a concentrazione. Puoi eseguire componenti somatiche con mani piene. Opportunità: lancia un incantesimo invece di attaccare.'},
  {name:'Maestro delle Armi',en:'Weapon Master',ed:'2014',desc:'Aumenta FOR o DES di 1. Competenza in 4 armi semplici o da guerra.'},
  // 2024
  {name:'Allerta',en:'Alert',ed:'2024',desc:'Iniziativa +5. Immune alla sorpresa. Puoi scambiare l\'iniziativa con un alleato (1/riposo breve).'},
  {name:'Artigiano',en:'Crafter',ed:'2024',desc:'Competenza con 3 strumenti artigianali. Sconto 20% su oggetti non magici. Crea oggetti comuni gratuitamente durante il riposo.'},
  {name:'Guaritore',en:'Healer',ed:'2024',desc:'Kit da guaritore: cura 1d8+mod SAG. PF temp uguali a 1d8+livello. 1 uso gratis/riposo breve.'},
  {name:'Fortunato',en:'Lucky',ed:'2024',desc:'3 punti fortuna. Aggiungi un d20 a qualsiasi tiro e scegli quale risultato usare.'},
  {name:'Iniziato alla Magia',en:'Magic Initiate',ed:'2024',desc:'Scegli una classe: due trucchetti + 1 incantesimo di 1° livello. L\'incantesimo usa la caratteristica della classe scelta.'},
  {name:'Attaccante Selvaggio',en:'Savage Attacker',ed:'2024',desc:'Una volta per turno, ritira tutti i dadi danno di arma e usa il risultato migliore.'},
  {name:'Competente',en:'Skilled',ed:'2024',desc:'Competenza o expertise in 3 abilità o strumenti.'},
  {name:'Rissoso',en:'Tavern Brawler',ed:'2024',desc:'Vantaggio agli afferramenti. 1d4 con oggetti improvvisati e senz\'armi. Spingere come parte dell\'attacco.'},
  {name:'Duro a Morire',en:'Tough',ed:'2024',desc:'+2 PF massimi per ogni livello del personaggio.'},
  {name:'Incantatore Guerriero',en:'War Caster',ed:'2024',desc:'Vantaggio ai TS di concentrazione. Componenti somatiche con mani occupate. Opportunità: lancia incantesimo invece di attaccare.'},
  {name:'Maestro delle Armi',en:'Weapon Master',ed:'2024',desc:'Competenza con tutte le armi semplici e da guerra. Aumenta FOR o DES di 1.'},
  {name:'Telecinetista',en:'Telekinetic',ed:'2024',desc:'Aumenta INT, SAG o CAR di 1. Spinta telepatica: sposta creatura di 1.5m (azione bonus). Vantaggio Furtività vs Percezione.'},
  {name:'Telepatico',en:'Telepathic',ed:'2024',desc:'Aumenta INT, SAG o CAR di 1. Comunicazione telepatica a 18m. Lancia Detect Thoughts 1/riposo lungo.'},
  {name:'Toccato dalle Fate',en:'Fey Touched',ed:'2024',desc:'Aumenta INT, SAG o CAR di 1. Impara Passo Velato + 1 incantesimo divination/enchantment di 1°. 1 lancio gratis/riposo lungo ciascuno.'},
  {name:'Toccato dall\'Ombra',en:'Shadow Touched',ed:'2024',desc:'Aumenta INT, SAG o CAR di 1. Impara Invisibilità + 1 incantesimo illusion/necromancy di 1°. 1 lancio gratis/riposo lungo ciascuno.'},
  {name:'Adepto Occulto',en:'Eldritch Adept',ed:'2024',desc:'Impara un\'invocazione occulta. Puoi cambiarla a ogni livello.'},
  {name:'Adepto della Metamagia',en:'Metamagic Adept',ed:'2024',desc:'Impara 2 opzioni metamagiche. Ottieni 2 punti stregoneria extra.'},
];

function pgFeatures(){
  const p=mk('div',{cls:'page'});
  if(!C.classFeatures)C.classFeatures=[];
  if(!C.raceFeatures)C.raceFeatures=[];
  if(!C.selectedFeats)C.selectedFeats=[];

  const ACTION_TYPES=['Azione','Azione Bonus','Reazione','Movimento','Passiva','Turn Start','Risorsa','Altro'];
  const ACTION_COLORS={
    'Azione':'var(--rl)',
    'Azione Bonus':'var(--bluel)',
    'Reazione':'var(--purl)',
    'Movimento':'var(--greenl)',
    'Passiva':'var(--td)',
    'Turn Start':'var(--gold)',
    'Risorsa':'#e8a030',
    'Altro':'var(--tk)',
  };

  function makeFeatureSection(title,color,list,key){
    const sec=CARD([]);

    // Header con titolo e pulsante aggiungi
    sec.appendChild(ROW([
      LBL(title,{marginBottom:'0',color:color}),
      BTN('+ Aggiungi',()=>{C[key].push({name:'',desc:'',actionType:'Passiva',tag:''});save();render();},'sm')
    ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}));

    if((list||[]).length===0){
      sec.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',fontFamily:'var(--fb)',textAlign:'center',padding:'8px 0'}},[
        'Nessuna abilità. Clicca + Aggiungi per iniziare.'
      ]));
      return sec;
    }

    // Raggruppa per tipo azione
    const groups={};
    ACTION_TYPES.forEach(t=>{groups[t]=[];});
    (list||[]).forEach((f,i)=>{
      const t=f.actionType||'Passiva';
      if(!groups[t])groups[t]=[];
      groups[t].push({f,i});
    });

    ACTION_TYPES.forEach(type=>{
      const items=groups[type]||[];
      if(items.length===0)return;
      const groupColor=ACTION_COLORS[type]||'var(--td)';
      const groupKey=key+'_group_'+type;
      const isGroupOpen=(C._groupOpen||{})[groupKey]!==false;

      // Header gruppo collassabile
      const groupHdr=mk('div',{style:{
        display:'flex',alignItems:'center',gap:'8px',
        padding:'5px 8px',marginTop:'8px',marginBottom:'4px',
        background:'rgba(0,0,0,0.2)',borderRadius:'5px',
        cursor:'pointer',userSelect:'none',
        borderLeft:'3px solid '+groupColor,
      }});
      groupHdr.appendChild(mk('span',{style:{color:groupColor,fontSize:'11px',fontFamily:'var(--ft)',letterSpacing:'1px',flex:'1',textTransform:'uppercase'}},[type]));
      groupHdr.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'10px',background:'rgba(255,255,255,0.05)',borderRadius:'8px',padding:'0 6px'}},[String(items.length)]));
      groupHdr.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px'}},[isGroupOpen?'▲':'▼']));
      groupHdr.addEventListener('click',()=>{
        if(!C._groupOpen)C._groupOpen={};
        C._groupOpen[groupKey]=!isGroupOpen;
        save();render();
      });
      sec.appendChild(groupHdr);

      if(!isGroupOpen)return;

      items.forEach(({f,i})=>{
        const isOpen=f._open!==false;
        const card=mk('div',{style:{marginTop:'4px',border:'1px solid rgba(90,62,27,0.3)',borderRadius:'6px',overflow:'hidden'}});

        // Nome row con tipo azione e tag
        const nameRow=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',padding:'5px 8px',background:'rgba(0,0,0,0.15)'}});
        const tog=mk('span',{style:{color:'var(--td)',fontSize:'11px',cursor:'pointer',flexShrink:0}},[isOpen?'▲':'▼']);
        tog.addEventListener('click',()=>{C[key][i]._open=!isOpen;save();render();});
        nameRow.appendChild(tog);
        nameRow.appendChild(TI(f.name||'',v=>{C[key][i].name=v;save();},'Nome abilità...',{flex:'1',fontFamily:'var(--ft)',fontSize:'12px',background:'transparent',border:'none',borderBottom:'1px solid var(--border)',borderRadius:'0'}));
        // Tag classe/razza opzionale
        nameRow.appendChild(TI(f.tag||'',v=>{C[key][i].tag=v;save();},'Tag...',{width:'70px',fontSize:'10px',color:'var(--td)',background:'transparent',border:'none',borderBottom:'1px solid rgba(90,62,27,0.3)',borderRadius:'0'}));
        nameRow.appendChild(BTN('✕',()=>{C[key].splice(i,1);save();render();},'ghost sm'));
        card.appendChild(nameRow);

        if(isOpen){
          // Selettore tipo azione
          const typeSel=mk('select',{style:{background:'var(--card)',border:'none',borderBottom:'1px solid var(--border)',color:groupColor,borderRadius:'0',padding:'3px 6px',fontSize:'11px',width:'calc(100% - 12px)',margin:'4px 6px 0',display:'block'}});
          ACTION_TYPES.forEach(t=>{
            const o=mk('option',{value:t},[t]);
            if((f.actionType||'Passiva')===t)o.selected=true;
            typeSel.appendChild(o);
          });
          typeSel.addEventListener('change',ev=>{C[key][i].actionType=ev.target.value;save();render();});
          card.appendChild(typeSel);

          const ta=TA(f.desc||'',v=>{C[key][i].desc=v;save();},'Descrizione...');
          ta.style.margin='4px 6px 6px';ta.style.width='calc(100% - 12px)';ta.style.minHeight='70px';ta.style.fontSize='12px';
          card.appendChild(ta);
        }
        sec.appendChild(card);
      });
    });
    return sec;
  }

  p.appendChild(makeFeatureSection('Privilegi di Classe','var(--gold)',C.classFeatures,'classFeatures'));
  p.appendChild(makeFeatureSection('Tratti di Razza','var(--greenl)',C.raceFeatures,'raceFeatures'));

  // ── Talenti ──
  const featCard=CARD([]);
  featCard.appendChild(ROW([
    LBL('Talenti',{marginBottom:'0',color:'var(--gl)'}),
    BTN('+ Personalizzato',()=>{C.selectedFeats.push({name:'',desc:'',ed:'Custom',actionType:'Passiva'});save();render();},'sm')
  ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}));

  // Talenti selezionati raggruppati per tipo azione
  if((C.selectedFeats||[]).length>0){
    const featGroups={};
    ACTION_TYPES.forEach(t=>{featGroups[t]=[];});
    (C.selectedFeats||[]).forEach((ft,i)=>{
      const t=ft.actionType||'Passiva';
      if(!featGroups[t])featGroups[t]=[];
      featGroups[t].push({ft,i});
    });

    ACTION_TYPES.forEach(type=>{
      const items=featGroups[type]||[];
      if(items.length===0)return;
      const groupColor=ACTION_COLORS[type]||'var(--td)';
      const groupKey='feats_group_'+type;
      const isGroupOpen=(C._groupOpen||{})[groupKey]!==false;

      const groupHdr=mk('div',{style:{display:'flex',alignItems:'center',gap:'8px',padding:'5px 8px',marginTop:'6px',marginBottom:'3px',background:'rgba(0,0,0,0.2)',borderRadius:'5px',cursor:'pointer',userSelect:'none',borderLeft:'3px solid '+groupColor}});
      groupHdr.appendChild(mk('span',{style:{color:groupColor,fontSize:'11px',fontFamily:'var(--ft)',letterSpacing:'1px',flex:'1',textTransform:'uppercase'}},[type]));
      groupHdr.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'10px',background:'rgba(255,255,255,0.05)',borderRadius:'8px',padding:'0 6px'}},[String(items.length)]));
      groupHdr.appendChild(mk('span',{style:{color:'var(--td)',fontSize:'11px'}},[isGroupOpen?'▲':'▼']));
      groupHdr.addEventListener('click',()=>{if(!C._groupOpen)C._groupOpen={};C._groupOpen[groupKey]=!isGroupOpen;save();render();});
      featCard.appendChild(groupHdr);

      if(!isGroupOpen)return;

      items.forEach(({ft,i})=>{
        const isOpen=ft._open!==false;
        const card=mk('div',{style:{marginTop:'4px',border:'1px solid rgba(201,168,76,0.3)',borderRadius:'6px',overflow:'hidden'}});
        const nameRow=ROW([
          mk('span',{style:{color:'var(--td)',fontSize:'11px',cursor:'pointer',flexShrink:0}},[isOpen?'▲':'▼']),
          mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'12px',flex:'1'}},[ft.name||'Talento']),
          ft.ed?mk('span',{style:{fontSize:'10px',color:'var(--td)',fontFamily:'monospace',border:'1px solid var(--border)',borderRadius:'3px',padding:'0 4px'}},[ft.ed]):mk('span',{},['']),
          BTN('✕',()=>{C.selectedFeats.splice(i,1);save();render();},'ghost sm')
        ],{gap:'6px',padding:'5px 8px',background:'rgba(201,168,76,0.06)'});
        nameRow.children[0].addEventListener('click',()=>{C.selectedFeats[i]._open=!isOpen;save();render();});
        card.appendChild(nameRow);
        if(isOpen){
          const typeSel=mk('select',{style:{background:'var(--card)',border:'none',borderBottom:'1px solid var(--border)',color:groupColor,borderRadius:'0',padding:'3px 6px',fontSize:'11px',width:'calc(100% - 12px)',margin:'4px 6px 0',display:'block'}});
          ACTION_TYPES.forEach(t=>{const o=mk('option',{value:t},[t]);if((ft.actionType||'Passiva')===t)o.selected=true;typeSel.appendChild(o);});
          typeSel.addEventListener('change',ev=>{C.selectedFeats[i].actionType=ev.target.value;save();render();});
          card.appendChild(typeSel);
          if(ft.ed==='Custom'){
            const nI=TI(ft.name||'',v=>{C.selectedFeats[i].name=v;save();},'Nome talento',{fontSize:'12px',margin:'4px 6px 0'});
            nI.style.width='calc(100% - 12px)';
            card.appendChild(nI);
          }
          const ta=TA(ft.desc||'',v=>{C.selectedFeats[i].desc=v;save();},'Descrizione...');
          ta.style.margin='4px 6px 6px';ta.style.width='calc(100% - 12px)';ta.style.minHeight='60px';ta.style.fontSize='12px';
          card.appendChild(ta);
        }
        featCard.appendChild(card);
      });
    });
  }

  // Database talenti — collassabile
  const dbOpen=(C._groupOpen||{})['feat_db']===true;
  const dbToggleRow=ROW([
    mk('div',{style:{color:'var(--td)',fontSize:'11px',fontFamily:'var(--ft)',letterSpacing:'1px',textTransform:'uppercase'}},'Aggiungi dal database'),
    BTN(dbOpen?'▲ Chiudi':'▼ Apri',()=>{if(!C._groupOpen)C._groupOpen={};C._groupOpen['feat_db']=!dbOpen;save();render();},'ghost sm',{style:{fontSize:'11px',padding:'2px 8px'}})
  ],{justifyContent:'space-between',alignItems:'center',marginTop:'12px',marginBottom:dbOpen?'6px':'0'});
  featCard.appendChild(dbToggleRow);

  if(dbOpen){
    const fedSel=mk('select',{style:{background:'var(--card)',border:'1px solid var(--border)',color:'var(--text)',borderRadius:'4px',padding:'4px 6px',fontSize:'12px',marginBottom:'8px',width:'100%'}});
    [['','Tutti'],['2014','SRD 2014'],['2024','SRD 2024']].forEach(([v,l])=>{const o=mk('option',{value:v},[l]);fedSel.appendChild(o);});

    const searchInp=mk('input',{type:'text',placeholder:'Cerca talento...',style:{width:'100%',marginBottom:'6px',fontSize:'13px',padding:'5px 8px',background:'var(--card)',border:'1px solid var(--border)',borderRadius:'6px',color:'var(--text)'}});

    const featListDiv=mk('div',{style:{display:'flex',flexDirection:'column',gap:'4px',maxHeight:'300px',overflowY:'auto'}});

    function renderFeatList(filter, search){
    featListDiv.innerHTML='';
    const alreadySel=new Set((C.selectedFeats||[]).map(f=>f.name));
    const q=(search||'').toLowerCase().trim();
    FEATS_DB.filter(f=>{
      if(filter&&f.ed!==filter)return false;
      if(q&&!f.name.toLowerCase().includes(q)&&!(f.en||'').toLowerCase().includes(q)&&!f.desc.toLowerCase().includes(q))return false;
      return true;
    }).forEach(f=>{
      const isAdded=alreadySel.has(f.name);
      const row=mk('div',{style:{display:'flex',alignItems:'center',gap:'6px',padding:'5px 8px',borderRadius:'5px',border:'1px solid '+(isAdded?'rgba(201,168,76,0.4)':'var(--border)'),background:isAdded?'rgba(201,168,76,0.06)':'transparent',cursor:'pointer'}});
      const nameWrap=mk('div',{style:{flex:'1',minWidth:'0'}});
      nameWrap.appendChild(mk('span',{style:{fontSize:'12px',color:isAdded?'var(--gl)':'var(--text)',fontFamily:'var(--fb)'}},[f.name]));
      if(f.en&&f.en!==f.name)nameWrap.appendChild(mk('span',{style:{fontSize:'10px',color:'var(--tk)',marginLeft:'4px'}},[f.en]));
      row.appendChild(nameWrap);
      row.appendChild(mk('span',{style:{fontSize:'10px',color:'var(--td)',fontFamily:'monospace',border:'1px solid var(--border)',borderRadius:'3px',padding:'0 4px',flexShrink:'0'}},[f.ed]));
      if(!isAdded){
        const addBtn=BTN('+',()=>{C.selectedFeats.push({...f});save();render();},'sm',{style:{padding:'1px 8px',flexShrink:'0'}});
        addBtn.addEventListener('click',ev=>ev.stopPropagation());
        row.appendChild(addBtn);
      } else {
        row.appendChild(mk('span',{style:{color:'var(--gold)',fontSize:'12px',flexShrink:'0'}},['✓']));
      }
      row.addEventListener('click',()=>{
        const box=CARD([
          ROW([mk('span',{style:{color:'var(--gl)',fontFamily:'var(--ft)',fontSize:'13px'}},[f.name+(f.en&&f.en!==f.name?' ('+f.en+')':'')]),BTN('✕',closeModal,'ghost sm')],{justifyContent:'space-between',marginBottom:'8px'}),
          mk('span',{style:{fontSize:'10px',color:'var(--td)',fontFamily:'monospace'}},[f.ed]),
          mk('div',{style:{color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px',lineHeight:'1.6',marginTop:'8px'}},[f.desc])
        ]);
        showModal(box);
      });
      featListDiv.appendChild(row);
    });
  }

    fedSel.addEventListener('change',ev=>renderFeatList(ev.target.value,searchInp.value));
    searchInp.addEventListener('input',ev=>renderFeatList(fedSel.value,ev.target.value));
    renderFeatList('','');
    featCard.appendChild(fedSel);
    featCard.appendChild(searchInp);
    featCard.appendChild(featListDiv);
  } // fine if(dbOpen)
  p.appendChild(featCard);
  return p;
}



// ══════════════════════════════════════════════════════════
// ARMOR_DB — Database armature con CA base e tipo
// tipo: 'light' = 11+DES, 'medium' = base+min(DES,2), 'heavy' = base fisso
// ══════════════════════════════════════════════════════════
const ARMOR_DB=[
  // Armature Leggere
  {name:'Imbottita',ca:11,type:'light',stealth:'svantaggio'},
  {name:'Cuoio',ca:11,type:'light'},
  {name:'Cuoio Borchiato',ca:12,type:'light'},
  // Armature Medie
  {name:'Cotta di Maglia',ca:13,type:'medium'},
  {name:'Scaglie',ca:14,type:'medium',stealth:'svantaggio'},
  {name:'Corazza a Strisce',ca:15,type:'medium',stealth:'svantaggio'},
  {name:'Mezza Armatura',ca:15,type:'medium',stealth:'svantaggio'},
  {name:'Corazza',ca:16,type:'medium'},
  // Armature Pesanti
  {name:'Anelli',ca:14,type:'heavy',stealth:'svantaggio'},
  {name:'Cotta di Maglie',ca:16,type:'heavy',stealth:'svantaggio'},
  {name:'Piastre Parziali',ca:17,type:'heavy',stealth:'svantaggio'},
  {name:'Armatura Completa',ca:18,type:'heavy',stealth:'svantaggio'},
  // Speciale
  {name:'Armatura del Mago',ca:13,type:'mage'}, // 13+DES
  {name:'Nessuna (senza armatura)',ca:10,type:'unarmored'},
];

// ── DATABASE EQUIPAGGIAMENTO E OGGETTI MAGICI (SRD 2014 & 2024) ──
// Stessa fonte dati completa e verificata del dm-toolkit, convertita per il picker
// "Aggiungi dal database" in Inventario (vedi invAddFromDbCard). cat indica dove va
// l'oggetto se aggiunto: wea=Armi, arm=Armature, gen=Inventario generico.

// Calcola CA base dall'armatura equipaggiata
function calcArmorAc(armorName, desMod){
  const arm=ARMOR_DB.find(a=>a.name===armorName);
  if(!arm)return null;
  if(arm.type==='light')return arm.ca+desMod;
  if(arm.type==='medium')return arm.ca+Math.min(desMod,2);
  if(arm.type==='heavy')return arm.ca;
  if(arm.type==='mage')return arm.ca+desMod;
  return arm.ca+desMod; // unarmored
}

// ══════════════════════════════════════════════════════════
// FEAT_EFFECTS — effetti meccanici dei talenti
// Ogni talento può avere: passBonus, skBonus, spBonus, statBonus,
// profBonus, initBonus, acBonus, speedBonus, newProf, condImm
// ══════════════════════════════════════════════════════════
const FEAT_EFFECTS={
  // Osservatore / Observant
  'Osservatore':{passBonus:{perc:5,intu:0,indag:5}},
  // Allerta / Alert (2014)
  'Allerta':{initBonus:5},
  // Atletico — competenza Atletica
  'Atletico':{newProf:['atletica']},
  // Duro a Morire / Tough
  'Duro a Morire':{toughBonus:true}, // +2 PF per livello (gestito separatamente)
  // Mobile / Mobile
  'Mobile':{speedBonus:10},
  // Armatura Media / Medium Armor Master
  'Armatura Media':{},  // nessun valore fisso tracciabile
  // Armatura Pesante / Heavy Armor Master — riduzione danno (non tracciabile)
  // Furtivo / Skulker — nessun valore fisso
  // Fortunato / Lucky — nessun valore fisso (risorsa)
  // Attaccante Selvaggio — nessun valore
  // Resistente / Resilient — aggiunge competenza in un TS
  // (gestita manualmente dal giocatore)
  // Mago Guerriero 2024 / Incantatore Guerriero
  'Incantatore Guerriero':{},
  // Telecinetista
  'Telecinetista':{},
  // Telepatico
  'Telepatico':{},
};

// Applica gli effetti dei talenti attivi ai bonus passivi e iniziativa
function applyFeatEffects(){
  if(!C.selectedFeats||!C.selectedFeats.length)return;
  // Reset bonus derivati dai talenti (non toccare quelli manuali)
  if(!C._featBonusApplied)C._featBonusApplied={};
  // Azzerare solo i bonus applicati dai talenti, non i manuali
  // Usa un campo separato C.featPassBonus
  C.featPassBonus={perc:0,intu:0,indag:0};
  C.featInitBonus=0;
  C.featSpeedBonus=0;

  C.selectedFeats.forEach(ft=>{
    const eff=FEAT_EFFECTS[ft.name];
    if(!eff)return;
    // Bonus percezione passiva
    if(eff.passBonus){
      if(eff.passBonus.perc)C.featPassBonus.perc=(C.featPassBonus.perc||0)+eff.passBonus.perc;
      if(eff.passBonus.intu)C.featPassBonus.intu=(C.featPassBonus.intu||0)+eff.passBonus.intu;
      if(eff.passBonus.indag)C.featPassBonus.indag=(C.featPassBonus.indag||0)+eff.passBonus.indag;
    }
    // Bonus iniziativa
    if(eff.initBonus)C.featInitBonus=(C.featInitBonus||0)+eff.initBonus;
    // Bonus velocità
    if(eff.speedBonus)C.featSpeedBonus=(C.featSpeedBonus||0)+eff.speedBonus;
  });
}

function pgSettings(){
  const p=mk('div',{cls:'page'});
  if(!C.hiddenPages)C.hiddenPages=[];
  const optionalPages=['spells','combo','diario','world','personality','homebrew'];
  const labels={spells:'Incantesimi',combo:'Combo',diario:'Diario',world:'Mondo',personality:'Personalità',homebrew:'Homebrew'};

  // ── Account ──
  const isLogged=typeof sbUser!=='undefined'&&sbUser;
  const accountCard=CARD([LBL('Account')]);

  // Funzione per formattare il tempo trascorso
  function timeAgo(ts){
    if(!ts)return 'mai';
    const diff=Date.now()-Number(ts);
    const min=Math.floor(diff/60000);
    if(min<1)return 'pochi secondi fa';
    if(min===1)return '1 minuto fa';
    if(min<60)return min+' minuti fa';
    const h=Math.floor(min/60);
    if(h===1)return '1 ora fa';
    if(h<24)return h+' ore fa';
    return Math.floor(h/24)+' giorni fa';
  }
  const lastLocal=localStorage.getItem('dnd5_last_local_save');
  const lastCloud=localStorage.getItem('dnd5_last_cloud_save');
  const backupInfo=mk('div',{style:{fontSize:'11px',color:'var(--tk)',marginBottom:'8px',lineHeight:'1.6'}});
  backupInfo.appendChild(mk('div',null,['Backup locale: '+timeAgo(lastLocal)]));
  if(isLogged)backupInfo.appendChild(mk('div',null,['Ultimo salvataggio cloud: '+timeAgo(lastCloud)]));
  accountCard.appendChild(backupInfo);

  if(isLogged){
    accountCard.appendChild(ROW([
      mk('span',{style:{color:'var(--text)',fontFamily:'var(--fb)',fontSize:'13px'}},[sbUser.email||'']),
      mk('span',{id:'settings-sync-status',style:{fontSize:'11px',color:'var(--greenl)'}},['✓ Salvato'])
    ],{justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}));
    accountCard.appendChild(ROW([
      BTN('Salva Ora',()=>{if(typeof sbForceSave==='function')sbForceSave();},'gold sm',{style:{flex:'1'}}),
      BTN('Le Mie Schede',()=>{if(typeof sbSwitchScheda==='function')sbSwitchScheda();},'sm',{style:{flex:'1'}}),
    ],{gap:'6px',marginBottom:'6px'}));
    accountCard.appendChild(BTN('Esci dall\'Account',()=>{if(typeof sbSignOut==='function')sbSignOut();},'ghost sm',{style:{width:'100%',color:'var(--rl)',borderColor:'var(--red)'}}));
  } else {
    accountCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'12px',marginBottom:'8px'}},['Non sei collegato a un account cloud.']));
    accountCard.appendChild(BTN('Accedi con Google',()=>{if(typeof sbSignIn==='function')sbSignIn();},'gold sm',{style:{width:'100%'}}));
  }
  p.appendChild(accountCard);

  // ── dm-toolkit (sync combattimento col Master) ──
  const dmCard=CARD([LBL('Collega al master (Pocket GM Screen)')]);
  dmCard.appendChild(mk('div',{style:{color:'var(--tk)',fontSize:'11px',marginBottom:'8px',lineHeight:'1.5'}},
    ['Inserisci il codice campagna del tuo Master: da questo momento il Master vede in tempo reale i tuoi PF, le condizioni attive e la concentrazione — durante i combattimenti e anche fuori, per prepararsi. Il collegamento usa il nome del personaggio qui sopra. Lascia vuoto per non condividere nulla.']));
  const dmCodeInput=TI(C.dmCampaignCode||'',()=>{},'es. LB8GSH',{flex:'1',fontFamily:'var(--ft)',textAlign:'center',letterSpacing:'2px',textTransform:'uppercase'});
  dmCard.appendChild(ROW([
    dmCodeInput,
    BTN('Collega',()=>{
      C.dmCampaignCode=(dmCodeInput.value||'').trim().toUpperCase();
      save();
      if(typeof DmToolkitSync!=='undefined')DmToolkitSync.refreshLink();
      render();
    },'gold sm'),
  ],{gap:'6px'}));
  if(typeof DmToolkitSync!=='undefined'&&DmToolkitSync.isLinked()){
    dmCard.appendChild(mk('div',{style:{fontSize:'11px',color:'var(--greenl)',marginTop:'6px'}},['● Collegato — stato di combattimento condiviso in tempo reale']));
  } else if(C.dmCampaignCode){
    dmCard.appendChild(mk('div',{style:{fontSize:'11px',color:'var(--tk)',marginTop:'6px'}},['In attesa di connessione…']));
  }
  p.appendChild(dmCard);

  // ── Aspetto ──
  const isLight=document.body.classList.contains('light');
  const appearanceCard=CARD([
    ROW([
      LBL('Aspetto',{marginBottom:'0'}),
      ROW([
        BTN('Notte',()=>{localStorage.setItem('dnd-theme','dark');applyTheme();render();},isLight?'ghost sm':'gold sm'),
        BTN('Giorno',()=>{localStorage.setItem('dnd-theme','light');applyTheme();render();},isLight?'gold sm':'ghost sm'),
      ],{gap:'6px'})
    ],{justifyContent:'space-between',alignItems:'center'})
  ]);
  // Tavolozze della famiglia Pocket: vino è il colore di Pocket Hero
  const colAtt=localStorage.getItem('ph-colore')||'vino';
  appearanceCard.appendChild(LBL('Tavolozza',{marginTop:'14px'}));
  appearanceCard.appendChild(ROW(['vino','brace','cuoio','ottone','muschio','bosco','inchiostro','grafite','nero'].map(nome=>{
    const b=BTN(nome.charAt(0).toUpperCase()+nome.slice(1),()=>{localStorage.setItem('ph-colore',nome);applyTheme();render();},nome===colAtt?'gold sm':'sm');
    b.setAttribute('aria-pressed',nome===colAtt?'true':'false');
    return b;
  }),{gap:'6px',flexWrap:'wrap'}));
  p.appendChild(appearanceCard);

  // ── Dati (Export/Import) ──
  const dataCard=CARD([
    LBL('Dati'),
    ROW([
      BTN('Esporta Scheda (.json)',()=>{if(typeof doExport==='function')doExport();},'sm',{style:{flex:'1'}}),
    ],{marginTop:'6px',marginBottom:'6px'}),
    ROW([
      BTN('Importa Scheda (.json)',()=>{document.getElementById('ifile').click();},'sm',{style:{flex:'1'}}),
    ],{marginBottom:'6px'}),
    ROW([
      BTN('↺ Annulla Ultima Modifica',()=>{
        if(confirm('Annullare l\'ultima modifica fatta alla scheda?')){
          if(typeof undoLastChange==='function')undoLastChange();
        }
      },'sm',{style:{flex:'1',color:'var(--bluel)',borderColor:'var(--blue)'}}),
    ]),
  ]);
  p.appendChild(dataCard);

  // ── Navigazione ──
  if(isLogged){
    const navCard=CARD([
      LBL('Naviga'),
      BTN('Torna alla Lista Personaggi',()=>{if(typeof sbSwitchScheda==='function')sbSwitchScheda();},'sm',{style:{width:'100%',marginTop:'6px'}})
    ]);
    p.appendChild(navCard);
  }

  // ── Tracker XP ──
  const xpCard=CARD([
    ROW([LBL('Tracker XP',{marginBottom:'0'}),CHK(!!C.showXpTracker,v=>{C.showXpTracker=v;save();render();},'Attiva tracker livellamento')],{justifyContent:'space-between',alignItems:'center'}),
  ]);
  const card=CARD([LBL('Pagine Visibili')]);
  const desc=mk('div',{style:{color:'var(--td)',fontSize:'12px',marginBottom:'10px',lineHeight:'1.6'}});
  desc.textContent='Attiva o disattiva le pagine opzionali. Le pagine disattivate non appariranno nella barra di navigazione.';
  card.appendChild(desc);
  optionalPages.forEach(id=>{
    const isHidden=(C.hiddenPages||[]).includes(id);
    const row=mk('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 0',borderBottom:'1px solid rgba(90,62,27,.2)'}});
    row.appendChild(mk('span',{style:{fontFamily:'var(--fb)',fontSize:'14px',color:'var(--text)'}},[labels[id]]));
    const tog=mk('button',{cls:'sm '+(isHidden?'ghost':'gold'),style:{minWidth:'64px'}},[ isHidden?'Disattiva... no, Attiva':'Attiva']);
    tog.textContent=isHidden?'Attiva':'Disattiva';
    tog.addEventListener('click',()=>{
      if(!C.hiddenPages)C.hiddenPages=[];
      if(isHidden){C.hiddenPages=C.hiddenPages.filter(x=>x!==id);}
      else{C.hiddenPages.push(id);if(PG===id){PG='main';C._lastPage='main';}}
      save();render();
    });
    row.appendChild(tog);
    card.appendChild(row);
  });
  p.appendChild(xpCard);
  p.appendChild(card);

  // ── Edizione Regole (globale) ──
  if(!C.baseEdition)C.baseEdition='2014';
  const editionCard=CARD([
    LBL('Edizione Regole'),
    mk('div',{style:{color:'var(--tk)',fontSize:'11px',marginBottom:'8px',lineHeight:'1.5'}},['Usata per Bestiario Forma Selvatica e altri contenuti. La ricerca incantesimi nella pagina ha un selettore separato e può usare un\'edizione diversa.']),
    ROW([
      LBL('Edizione',{marginBottom:'0'}),
      ROW([
        BTN('2014',()=>{C.baseEdition='2014';save();render();},C.baseEdition==='2014'?'gold sm':'ghost sm'),
        BTN('2024',()=>{C.baseEdition='2024';save();render();},C.baseEdition==='2024'?'gold sm':'ghost sm'),
      ],{gap:'6px'})
    ],{justifyContent:'space-between',alignItems:'center'}),
  ]);
  p.appendChild(editionCard);

  // ── Companion / Forma Selvatica ──
  const compCard=CARD([
    LBL('Companion & Forma Selvatica'),
    mk('div',{style:{color:'var(--tk)',fontSize:'11px',marginBottom:'8px',lineHeight:'1.5'}},['Attiva queste pagine se il tuo personaggio ha un companion (es. Steel Defender, familiare) o può trasformarsi (es. Forma Selvatica del Druido).']),
    ROW([LBL('Companion',{marginBottom:'0'}),CHK(!!C.showCompanions,v=>{C.showCompanions=v;save();render();},'Mostra pagina')],{justifyContent:'space-between',alignItems:'center',marginBottom:'6px'}),
    ROW([LBL('Forma Selvatica',{marginBottom:'0'}),CHK(!!C.showWildshape,v=>{C.showWildshape=v;save();render();},'Mostra pagina')],{justifyContent:'space-between',alignItems:'center'}),
  ]);
  p.appendChild(compCard);

  return p;
}
function updateHdr(){
  document.getElementById('hn').textContent=C.name||'Nuovo Personaggio';
  document.getElementById('hs').textContent=[C.cls,C.sub,C.lv&&'Lv '+C.lv].filter(Boolean).join(' · ');
  const cur=PAGES.find(pg=>pg.id===PG);
  document.getElementById('hp').textContent=cur?.tx||'';
  // Banner condizioni attive — solo in combat
  let condBanner=document.getElementById('cond-banner');
  if(PG==='combat'&&(C.conditions||[]).length>0){
    if(!condBanner){
      condBanner=mk('div',{id:'cond-banner',style:{background:'rgba(139,32,32,0.25)',borderBottom:'1px solid var(--rl)',padding:'3px 12px',display:'flex',alignItems:'center',gap:'6px',flexWrap:'wrap',fontSize:'11px',fontFamily:'var(--fb)'}});
      const hdrEl=document.getElementById('hdr');
      hdrEl.insertAdjacentElement('afterend',condBanner);
    }
    condBanner.innerHTML='';
    condBanner.appendChild(mk('span',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'10px',letterSpacing:'1px',flexShrink:0}},['!']));
    (C.conditions||[]).forEach(name=>{
      const chip=mk('span',{style:{color:'var(--rl)',background:'rgba(139,32,32,0.3)',border:'1px solid rgba(201,64,64,0.5)',borderRadius:'8px',padding:'0 6px',cursor:'pointer',userSelect:'none'}});
      chip.textContent=name;
      chip.title='Clicca per rimuovere';
      chip.addEventListener('click',()=>{C.conditions=C.conditions.filter(c=>c!==name);save();render();});
      condBanner.appendChild(chip);
    });
  } else if(condBanner){
    condBanner.remove();
  }

  // ── Tracker Azioni del Turno — solo in combat ──
  const actBar=document.getElementById('action-tracker');
  if(PG==='combat'){
    if(!C.turnActions)C.turnActions={a:false,ab:false,r:false,m:false};
    actBar.style.display='flex';
    // Posiziona subito sotto l'header, qualunque sia la sua altezza reale
    const hdrEl2=document.getElementById('hdr');
    if(hdrEl2)actBar.style.top=hdrEl2.offsetHeight+'px';
    actBar.innerHTML='';
    // Le azioni del turno, a pillola come le linguette di Pocket GM Screen: piena = ancora da usare, barrata = usata
    const ACTS=[['a','Azione'],['ab','Bonus'],['r','Reazione'],['m','Movimento']];
    const LABELS={a:'Azione',ab:'Azione bonus',r:'Reazione',m:'Movimento'};
    actBar.appendChild(mk('span',{cls:'at-et'},['Turno']));
    ACTS.forEach(([key,short])=>{
      const used=!!C.turnActions[key];
      const btn=mk('button',{cls:'at-pill'+(used?' usata':''),title:LABELS[key]+(used?': usata, tocca per riaverla':': tocca quando la usi')},[short]);
      btn.setAttribute('aria-pressed',used?'true':'false');
      btn.addEventListener('click',()=>{C.turnActions[key]=!used;save();updateHdr();});
      actBar.appendChild(btn);
    });
    const resetBtn=mk('button',{cls:'at-nuovo',title:'Nuovo turno: tutte le azioni di nuovo disponibili','aria-label':'Nuovo turno'},['Nuovo turno']);
    resetBtn.addEventListener('click',()=>{C.turnActions={a:false,ab:false,r:false,m:false};save();updateHdr();});
    actBar.appendChild(resetBtn);
  } else {
    actBar.style.display='none';
  }
}
// Icone delle pagine, a tratto (24x24), nello stile della famiglia Pocket
const ICONE_PAGINE={
  main:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path d="M10 11h6M10 15h6M10 19h3"/>',
  skills:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
  combat:'<path d="M5 19 17 7V4h3v3L8 19"/><path d="M4 16l4 4M19 19 7 7V4H4v3l12 12"/><path d="M20 16l-4 4"/>',
  companions:'<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 1.7-1.6 2.5-4 2.5S8 18.7 8 17z"/>',
  wildshape:'<path d="M5 20c1-5 3-8 7-9 3-.7 5-3 6-7 1.5 3 1.5 6 0 8 1.5 1 2 3 1 5"/><path d="M5 20h14"/><path d="M9 14c1 1 2 1.5 3 1.5"/>',
  spells:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  features:'<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4l-5.3 3 1.2-6L3.4 9.3l6-.7z"/>',
  combo:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  inventory:'<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 12h6"/>',
  personality:'<path d="M4 5h9v6c0 3-2 5-4.5 5S4 14 4 11z"/><path d="M13 8h7v6c0 3-2 5-4.5 5-1.4 0-2.6-.6-3.4-1.6"/><path d="M7 9h.01M10 9h.01M16 12h.01M18 12h.01"/>',
  diario:'<path d="M6 3h11a1 1 0 0 1 1 1v17H7a2 2 0 0 1-2-2V5a2 2 0 0 1 1-2z"/><path d="M5 18a2 2 0 0 1 2-2h11"/><path d="M9 7h6"/>',
  world:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  homebrew:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 14h9"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
};
function renderNav(){
  const nav=document.getElementById('nav-inner');
  nav.innerHTML='';
  const hiddenPages=C.hiddenPages||[];
  PAGES.filter(pg=>{
    if(pg.id==='settings'||pg.id==='features')return true;
    if(pg.id==='companions')return !!C.showCompanions;
    if(pg.id==='wildshape')return !!C.showWildshape;
    return !hiddenPages.includes(pg.id);
  }).forEach(pg=>{
    const b=mk('button',{cls:'nb'+(PG===pg.id?' on':'')});
    const ic=mk('span',{cls:'ic'});ic.setAttribute('aria-hidden','true');
    ic.innerHTML='<svg viewBox="0 0 24 24">'+(ICONE_PAGINE[pg.id]||'<circle cx="12" cy="12" r="8"/>')+'</svg>';
    b.appendChild(ic);
    if(PG===pg.id)b.setAttribute('aria-current','page');
    b.appendChild(mk('span',{cls:'tx'},[pg.tx]));
    b.addEventListener('click',()=>{PG=pg.id;C._lastPage=pg.id;save();render();});
    nav.appendChild(b);
  });
}
let _isRendering=false;
let _renderErrorCount=0;
function render(){
  if(_isRendering){
    // Se siamo bloccati in rendering da troppo tempo, forza il reset
    _renderErrorCount++;
    if(_renderErrorCount>3){
      _isRendering=false;
      _renderErrorCount=0;
    } else {
      return;
    }
  }
  _renderErrorCount=0;
  _isRendering=true;
  try{
  // Applica effetti meccanici dei talenti prima di costruire le pagine
  applyFeatEffects();
  const ct=document.getElementById('content');
  if(!ct){_isRendering=false;return;}
  ct.innerHTML='';
  let pg;
  switch(PG){
    case 'main':pg=pgMain();break;
    case 'skills':pg=pgSkills();break;
    case 'combat':pg=pgCombat();break;
    case 'spells':pg=pgSpells();break;
    case 'inventory':pg=pgInventory();break;
    case 'personality':pg=pgPersonality();break;
    case 'combo':pg=pgCombo();break;
    case 'diario':pg=pgDiario();break;
    case 'world':pg=pgWorld();break;
    case 'features':pg=pgFeatures();break;
    case 'homebrew':pg=pgHomebrew();break;
    case 'companions':pg=pgCompanions();break;
    case 'wildshape':pg=pgWildshape();break;
    case 'settings':pg=pgSettings();break;
    default:pg=pgMain();
  }
  ct.appendChild(pg);
  updateHdr();
  renderNav();
  }catch(e){
    console.error('Render error:',e);
    const ct2=document.getElementById('content');
    if(ct2){
      ct2.innerHTML='';
      const errDiv=mk('div',{style:{minHeight:'60vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'16px',padding:'32px',textAlign:'center'}});
      errDiv.appendChild(mk('div',{style:{color:'var(--rl)',fontFamily:'var(--ft)',fontSize:'14px'}},['Errore nel rendering della pagina']));
      errDiv.appendChild(mk('div',{style:{color:'var(--td)',fontSize:'12px',maxWidth:'280px',lineHeight:'1.6'}},['Si è verificato un errore imprevisto. Torna alla pagina principale.']));
      const recBtn=BTN('Torna al Principale',()=>{PG='main';_isRendering=false;render();},'gold');
      errDiv.appendChild(recBtn);
      ct2.appendChild(errDiv);
    }
    _isRendering=false;
    return;
  }finally{
    _isRendering=false;
  }
  // Solo se render è andato a buon fine, notifica Supabase
  if(typeof sbOnCharChange==='function') sbOnCharChange();
}

// ── EXPORT / IMPORT ──
function doExport(){
  saveNow();
  const b=new Blob([JSON.stringify(C,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=(C.name||'personaggio')+'_dnd.json';a.click();URL.revokeObjectURL(u);
}
function doImport(ev){
  const f=ev.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=e=>{try{const d=JSON.parse(e.target.result);C={...JSON.parse(JSON.stringify(DEF)),...d};save();render();}catch{alert('File non valido');}};
  r.readAsText(f);ev.target.value='';
}


const CONDITIONS={
  "Accecato":{
    "2014":"• Non può vedere, fallisce automaticamente le prove che richiedono la vista.\n• I tiri per colpire contro di lui hanno vantaggio.\n• I suoi tiri per colpire hanno svantaggio.",
    "2024":"• Perde la condizione Vedente.\n• I tiri per colpire contro di lui hanno vantaggio.\n• I suoi tiri per colpire hanno svantaggio."
  },
  "Affascinato":{
    "2014":"• Non può attaccare chi l'ha affascinato né prendere di mira intenzionalmente con incantesimi o effetti dannosi.\n• Chi l'ha affascinato ha vantaggio alle prove di caratteristica per interagire socialmente con lui.",
    "2024":"• La creatura affascinante ha vantaggio alle prove di caratteristica per interagire socialmente.\n• Non può attaccare o bersagliare con incantesimi la creatura affascinante."
  },
  "Afferrato":{
    "2014":"• La velocità diventa 0 e non può beneficiare di bonus alla velocità.\n• La condizione termina se chi afferra è incapacitato o se la creatura viene spostata fuori dalla portata.",
    "2024":"• La velocità diventa 0.\n• Svantaggio ai tiri per colpire contro creature che non stanno afferrando.\n• La condizione termina se chi afferra è incapacitato."
  },
  "Assordato":{
    "2014":"• Non può udire, fallisce automaticamente le prove che richiedono l'udito.",
    "2024":"• Perde la condizione Udente.\n• Fallisce automaticamente le prove che richiedono l'udito."
  },
  "Avvelenato":{
    "2014":"• Ha svantaggio ai tiri per colpire e alle prove di caratteristica.",
    "2024":"• Ha svantaggio ai tiri per colpire e alle prove di caratteristica."
  },
  "Inabile":{
    "2014":"• Non può compiere azioni né reazioni.",
    "2024":"• Non può compiere azioni né reazioni."
  },
  "Intralciato":{
    "2014":"• La velocità è dimezzata.\n• Ha svantaggio ai tiri per colpire e alle prove di Destrezza.\n• I tiri per colpire contro di lui hanno vantaggio.",
    "2024":"• La velocità è dimezzata.\n• Ha svantaggio ai tiri per colpire e alle prove di Destrezza.\n• I tiri per colpire contro di lui hanno vantaggio."
  },
  "Invisibile":{
    "2014":"• Non può essere visto senza magia o sensi speciali.\n• Ai fini del nascondersi è considerato in zona fortemente oscurata.\n• I suoi tiri per colpire hanno vantaggio.\n• I tiri per colpire contro di lui hanno svantaggio.",
    "2024":"• Non può essere visto senza magia o sensi speciali.\n• I suoi tiri per colpire hanno vantaggio.\n• I tiri per colpire contro di lui hanno svantaggio."
  },
  "Paralizzato":{
    "2014":"• È inabile (no azioni né reazioni).\n• Non può muoversi né parlare.\n• Fallisce automaticamente i tiri salvezza di Forza e Destrezza.\n• I tiri per colpire contro di lui hanno vantaggio.\n• Qualsiasi colpo da entro 1,5m è un colpo critico.",
    "2024":"• È inabile.\n• Non può muoversi né parlare.\n• Fallisce automaticamente i TS di Forza e Destrezza.\n• I tiri per colpire contro di lui hanno vantaggio.\n• Qualsiasi colpo da entro 1,5m è un colpo critico."
  },
  "Pietrificato":{
    "2014":"• È trasformato in sostanza solida inanimata.\n• Il peso aumenta x10, cessa di invecchiare.\n• È inabile, non può muoversi né parlare.\n• Ignora le condizioni acquisite in questo stato.\n• Immunità ai danni da veleno e malattia.\n• Vantaggio ai TS di Forza e Destrezza; fallisce automaticamente TS di FOR/DES se già pietrificato.\n• I tiri per colpire contro di lui hanno vantaggio.",
    "2024":"• Trasformato in materia solida inanimata.\n• È inabile.\n• Immunità ai danni da veleno e alla condizione Avvelenato.\n• I tiri per colpire contro di lui hanno vantaggio.\n• Fallisce automaticamente i TS di FOR e DES."
  },
  "Privo di sensi":{
    "2014":"• È inabile, non può muoversi né parlare.\n• Lascia cadere ciò che tiene.\n• Fallisce automaticamente i TS di Forza e Destrezza.\n• I tiri per colpire contro di lui hanno vantaggio.\n• Qualsiasi colpo da entro 1,5m è un colpo critico.\n• Cade prono.",
    "2024":"• È inabile.\n• Cade prono se in piedi.\n• Lascia cadere ciò che tiene.\n• Fallisce automaticamente i TS di FOR e DES.\n• I tiri per colpire contro di lui hanno vantaggio.\n• Colpo critico da entro 1,5m."
  },
  "Prono":{
    "2014":"• Può muoversi solo strisciando, a meno che non si alzi (costa metà movimento).\n• Svantaggio ai tiri per colpire.\n• I tiri per colpire contro di lui hanno vantaggio se l'attaccante è entro 1,5m, altrimenti svantaggio.",
    "2024":"• Può strisciare o alzarsi (costa metà movimento).\n• Svantaggio ai tiri per colpire.\n• Vantaggio ai tiri per colpire contro di lui da entro 1,5m; svantaggio da distanza maggiore."
  },
  "Spaventato":{
    "2014":"• Svantaggio alle prove di caratteristica e ai tiri per colpire mentre la fonte della paura è nel suo campo visivo.\n• Non può avvicinarsi volontariamente alla fonte della sua paura.",
    "2024":"• Svantaggio alle prove di caratteristica e ai tiri per colpire mentre vede la fonte.\n• Non può avvicinarsi volontariamente alla fonte."
  },
  "Stordito":{
    "2014":"• È inabile, non può muoversi e può parlare solo in modo confuso.\n• Fallisce automaticamente i TS di Forza e Destrezza.\n• I tiri per colpire contro di lui hanno vantaggio.",
    "2024":"• È inabile.\n• Non può muoversi.\n• Parla in modo confuso.\n• Fallisce automaticamente i TS di FOR e DES.\n• I tiri per colpire contro di lui hanno vantaggio."
  },
  "Esaurimento":{
    "2014":"Livello 1: Svantaggio alle prove di caratteristica.\nLivello 2: Velocità dimezzata.\nLivello 3: Svantaggio ai tiri per colpire e ai tiri salvezza.\nLivello 4: Massimo PF dimezzato.\nLivello 5: Velocità ridotta a 0.\nLivello 6: Morte.\n\nOgni livello si accumula con i precedenti. Un riposo lungo riduce l'esaurimento di 1 livello (con cibo e acqua).",
    "2024":"Livello 1: -2 a d20 test (prove, attacchi, TS).\nLivello 2: Velocità dimezzata.\nLivello 3: -4 a d20 test.\nLivello 4: Massimo PF dimezzato.\nLivello 5: -6 a d20 test.\nLivello 6: Velocità ridotta a 0.\nLivello 7: -8 a d20 test.\nLivello 8: Massimo PF ridotto a 0 → morte.\n\nRiposo lungo: -1 livello. Con riposo breve: nessun recupero automatico."
  },
};

// ── THEME ──
function applyTheme(){
  let t=localStorage.getItem('dnd-theme');
  if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';
  const light=t==='light';
  document.body.classList.toggle('light',light);
  document.documentElement.dataset.theme=light?'light':'dark';
  const c=localStorage.getItem('ph-colore');
  if(c&&c!=='vino')document.documentElement.dataset.colore=c;else delete document.documentElement.dataset.colore;
}
function toggleTheme(){
  const light=document.documentElement.dataset.theme==='light';
  localStorage.setItem('dnd-theme',light?'dark':'light');
  applyTheme();
}

// ── GESTORE ERRORI GLOBALE (visibile anche senza console, utile su mobile) ──
window.addEventListener('error', function(ev) {
  console.error('Errore globale:', ev.error);
  let errBox = document.getElementById('global-error-box');
  if(!errBox){
    errBox = document.createElement('div');
    errBox.id = 'global-error-box';
    errBox.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#3a0a0a;border-top:2px solid #c94040;color:#f4ecdc;font-family:monospace;font-size:11px;padding:10px;z-index:99999;max-height:40vh;overflow-y:auto;white-space:pre-wrap;word-break:break-word;';
    document.body.appendChild(errBox);
  }
  const msg = (ev.error && ev.error.stack) ? ev.error.stack : (ev.message || 'Errore sconosciuto');
  const entry = document.createElement('div');
  entry.style.cssText = 'margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid #5a2020;';
  entry.textContent = msg;
  errBox.appendChild(entry);
  const closeBtn = document.createElement('button');
  closeBtn.textContent = 'Chiudi errori ✕';
  closeBtn.style.cssText = 'background:#c94040;color:#fff;border:none;border-radius:4px;padding:4px 10px;margin-top:4px;cursor:pointer;font-size:11px;';
  closeBtn.onclick = () => errBox.remove();
  if(!errBox.querySelector('button')) errBox.appendChild(closeBtn);
});
window.addEventListener('unhandledrejection', function(ev) {
  console.error('Promise rejection:', ev.reason);
  let errBox = document.getElementById('global-error-box');
  if(!errBox){
    errBox = document.createElement('div');
    errBox.id = 'global-error-box';
    errBox.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#3a0a0a;border-top:2px solid #c94040;color:#f4ecdc;font-family:monospace;font-size:11px;padding:10px;z-index:99999;max-height:40vh;overflow-y:auto;white-space:pre-wrap;word-break:break-word;';
    document.body.appendChild(errBox);
  }
  const msg = (ev.reason && ev.reason.stack) ? ev.reason.stack : String(ev.reason || 'Promise rejection sconosciuta');
  const entry = document.createElement('div');
  entry.style.cssText = 'margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid #5a2020;';
  entry.textContent = 'PROMISE: ' + msg;
  errBox.appendChild(entry);
  const closeBtn = document.createElement('button');
  closeBtn.textContent = 'Chiudi errori ✕';
  closeBtn.style.cssText = 'background:#c94040;color:#fff;border:none;border-radius:4px;padding:4px 10px;margin-top:4px;cursor:pointer;font-size:11px;';
  closeBtn.onclick = () => errBox.remove();
  if(!errBox.querySelector('button')) errBox.appendChild(closeBtn);
});

// ── INIT ──
load();applyTheme();
try{if(typeof DmToolkitSync!=='undefined')DmToolkitSync.refreshLink();}catch(e){}
// render() verrà chiamato da Supabase dopo il controllo auth
// Se Supabase non è configurato, renderizza normalmente
if(typeof sb === 'undefined') render();
