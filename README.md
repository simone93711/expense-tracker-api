# Expense Tracker API

API REST per la gestione delle spese personali, sviluppata con **Node.js**, **Express** e **Prisma ORM** su database **SQLite**.

## Funzionalità principali
- Visualizzazione di tutte le spese salvate (`GET /spese`)
- Calcolo automatico del numero totale di spese e dell'importo complessivo (`GET /spese/riepilogo`)
- Inserimento di nuove spese con validazione dei dati (`POST /spese`)
- Modifica parziale di una spesa esistente (`PATCH /spese/:id`)
- Eliminazione di una spesa tramite ID (`DELETE /spese/:id`)

## Tecnologie utilizzate
- **Runtime:** Node.js (ES Modules)
- **Framework Web:** Express.js
- **ORM & Database:** Prisma ORM + SQLite

## Come avviare il progetto in locale
1. Clona il repository e installa le dipendenze:
   ```bash
   npm install