# Expense Tracker API

API REST per la gestione delle spese personali, sviluppata con **Node.js**, **Express** e **Prisma ORM** su database **SQLite**.

## Funzionalità principali
- Inserimento di nuove spese con validazione dei dati (`POST /expenses`)
- Visualizzazione di tutte le spese salvate (`GET /expenses`)
- Modifica parziale di una spesa esistente (`PATCH /expenses/:id`)
- Eliminazione di una spesa tramite ID (`DELETE /expenses/:id`)

## Tecnologie utilizzate
- **Runtime:** Node.js (ES Modules)
- **Framework Web:** Express.js
- **ORM & Database:** Prisma ORM + SQLite
- **API Testing:** Thunder Client

## Come avviare il progetto in locale
1. Clona il repository e installa le dipendenze:
   ```bash
   npm install
   ```
2. Crea un file `.env` nella radice del progetto e aggiungi:
   ```env
   DATABASE_URL="file:./dev.db"
   ```
3. Crea il database SQLite ed esegui le migrazioni:
   ```bash
   npx prisma migrate dev
   ```
4. Avvia il server in modalità sviluppo:
   ```bash
   node --watch server.js
   ```
## Funzionalità principali
- Inserimento di nuove spese con validazione dei dati (`POST /expenses`)
- Visualizzazione di tutte le spese con filtro opzionale per categoria tramite query string (`GET /expenses?category=...`)
- Riepilogo contabile automatico con conteggio totale, somma degli importi e spesa media (`GET /expenses/riepilogo`)
- Modifica parziale di una spesa esistente (`PATCH /expenses/:id`)
- Eliminazione di una spesa tramite ID (`DELETE /expenses/:id`)
