<img src="icons/icon-192.png" alt="" width="72" height="72">

# Pocket Hero

**La scheda del tuo personaggio, in tasca.** La scheda di D&D 5e, edizioni 2014 e 2024, per chi gioca: creazione guidata passo passo, calcoli automatici, tiri con i dadi dell'app o con i tuoi, e il collegamento dal vivo con il master. Fa parte della famiglia di [Pocket GM Screen](https://pocketgmscreen.pages.dev/), [Pocket Grimoire](https://pocket-grimoire.pages.dev/), [Pocket Bestiary](https://pocket-bestiary.pages.dev/), [Pocket Inventory](https://pocket-inventory.pages.dev/) e [Pocket Scribe](https://pocket-scribe.pages.dev/).

È gratis e senza pubblicità: se ti è utile al tavolo, puoi [offrirmi un caffè su Ko-fi](https://ko-fi.com/noemimarcolini).

Gratis, in italiano, senza pubblicità.

## Cosa fa

| Area | Cosa offre |
|---|---|
| Edizioni | Ogni personaggio è del 2014 o del 2024 (razza o specie, background, talenti, regole di riposo), con la possibilità di forzare singole parti all'altra edizione |
| Creazione guidata | Nove passi: classe, specie e lignaggio, background con attrezzatura e lingue, caratteristiche (point buy, serie standard o dadi), abilità, incantesimi, dettagli con "Un'idea". Il personaggio nasce solo alla fine |
| Sali di livello | Punti ferita (media, tiro o "Ho tirato io"), privilegi delle regole libere, sottoclasse, aumenti o talento, suppliche, metamagia, padronanza, maestria, incantesimi nuovi e slot. Si può tornare al livello precedente |
| Combattimento | Punti ferita, difesa, slot, risorse di classe, attacchi e incantesimi divisi in attacco, supporto e cura; azioni del turno; interruttore "Al tavolo" per vedere solo l'essenziale |
| Dadi | Ogni tiro si fa con l'app oppure si scrive il risultato del dado vero: i bonus li aggiunge la scheda. Le cure aggiungono i PF con un tocco |
| Riposi | Riposo breve con i dadi vita da spendere e riposo lungo che dice cosa torna, secondo l'edizione |
| Inventario | Armi, armature ed equipaggiamento dell'SRD, monete, borsa conservante, peso |
| Diario | Note di sessione, PNG, luoghi, fazioni, lore; "Dal master" con quello che il master sceglie di mostrare |
| Con il master | Con il codice della campagna di Pocket GM Screen: il master aggiunge il personaggio al gruppo con un tocco e vede dal vivo PF, condizioni, concentrazione e slot |
| Account | Facoltativo, lo stesso della Scheda personaggio D&D interattiva: i personaggi su ogni dispositivo |
| Dati | Tutto resta sul dispositivo (localStorage); salvataggio e caricamento da file |
| App installabile | Funziona anche senza internet dopo la prima apertura |

## Avviarla

Sito statico, senza build:

```
npx http-server -c-1 .
```

poi apri `http://localhost:8080`. A ogni rilascio cambia `CACHE_NAME` in `sw.js`.

- I dati SRD sono in `data/` (incantesimi, oggetti, livelli delle classi).
- Per l'accesso con Google: in Supabase > Authentication > URL Configuration il dominio dell'app deve stare tra i Redirect URLs.

## Licenza

© 2026 Noemi Marcolini. Tutti i diritti riservati: vedi [LICENSE](LICENSE). I dati di gioco vengono dal System Reference Document 5.1 e 5.2.1 (CC BY 4.0). Pocket Hero è un progetto indipendente, non affiliato a Wizards of the Coast.
