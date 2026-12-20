# Oss · BJJ fondamentali

App personale per ripassare i fondamentali del Brazilian Jiu-Jitsu (cintura bianca): 45 schede tecniche con passaggi, dettagli chiave, errori comuni, sicurezza, illustrazioni schematiche e link ai video YouTube, più glossario, percorso di 8 settimane e ripasso.

È una web app installabile (PWA): funziona su iPhone e Android, anche offline, senza costi.

## Installarla sul telefono

- **iPhone:** apri l'indirizzo in Safari → Condividi → *Aggiungi alla schermata Home*. Aprila sempre dall'icona.
- **Android:** apri l'indirizzo in Chrome → menu ⋮ → *Installa app*.

## Modificare i contenuti

1. Modifica `src/contenuti.json` (schede, glossario, percorso).
2. Rigenera l'app: `python3 src/build.py` (aggiorna `index.html` e `sw.js`).
3. Carica le modifiche su `main`: GitHub Pages pubblica in 1-2 minuti e l'app si aggiorna alla prossima apertura.

## Struttura

| File | Cosa contiene |
| --- | --- |
| `index.html` | L'app completa (generata, non modificare a mano) |
| `sw.js` | Service worker per l'uso offline (generato) |
| `manifest.webmanifest`, `icons/` | Nome, colori e icone dell'app |
| `src/contenuti.json` | Contenuti scritti dall'istruttore |
| `src/template.html` | Interfaccia e logica |
| `src/poses.js` | Illustrazioni schematiche dei due atleti |
| `src/build.py` | Unisce contenuti e interfaccia in `index.html` |

## Avvertenza

L'app serve a ripassare, non sostituisce il tuo istruttore. Le schede sono state scritte con l'aiuto dell'AI: in caso di dubbio vale quello che si insegna in palestra. I video sono link a YouTube dei rispettivi autori.
