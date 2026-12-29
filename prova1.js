import express from "express";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// 1. CREA UNA SPESA
app.post("/expenses", async (req, res) => {
  try {
    const { title, amount, category } = req.body;
    if (!title || !amount) {
      return res.status(400).json({ esito: "titolo e importo sono obbligatori!" });
    }
    const spesaCreata = await prisma.expense.create({
      data: { title, amount, category }
    });
    return res.status(201).json({ risultato: spesaCreata });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ esito: "problemi col server!", dettaglio: err.message });
  }
});

// 2. LEGGI TUTTE LE SPESE (CON FILTRO OPZIONALE ?category=...)
app.get("/expenses", async (req, res) => {
  try {
    const { category } = req.query;
    const tutteSpese = await prisma.expense.findMany({
      where: category ? { category: category } : undefined
    });
    return res.status(200).json({ esito: "tutto ok", risultato: tutteSpese });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ esito: "problemi col server", dettaglio: err.message });
  }
});

// 3. RIEPILOGO CONTABILE (COMPLETA QUI IL CALCOLO DI mediaSpesa!)
app.get("/expenses/riepilogo", async (req, res) => {
  try {
    const tutteSpese = await prisma.expense.findMany();
    const numeroSpese = tutteSpese.length;
    const totaleImporto = tutteSpese.reduce((acc, spesa) => acc + spesa.amount, 0);

    
    // Se numeroSpese > 0 calcola totaleImporto / numeroSpese, altrimenti 0
    const mediaSpesa = numeroSpese>0?(totaleImporto/numeroSpese):0;

    return res.status(200).json({
      esito: "tutto ok",
      numeroSpese,
      totaleImporto,
      mediaSpesa
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ esito: "problemi col server", dettaglio: err.message });
  }
});

// 4. AGGIORNA UNA SPESA
app.patch("/expenses/:id", async (req, res) => {
  try {
    const idCercato = +(req.params.id);
    const idTrovato = await prisma.expense.findUnique({
      where: { id: idCercato }
    });
    if (!idTrovato) return res.status(404).json({ esito: "id non trovato" });

    const { title, amount, category } = req.body;
    const aggiornamento1 = await prisma.expense.update({
      where: { id: idCercato },
      data: { title, amount, category }
    });
    return res.status(200).json({ esito: "tutto ok", risultato: aggiornamento1 });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ esito: "problemi col server!", dettaglio: err.message });
  }
});

// 5. ELIMINA UNA SPESA
app.delete("/expenses/:id", async (req, res) => {
  try {
    const idCercato = +(req.params.id);
    const idTrovato = await prisma.expense.findUnique({
      where: { id: idCercato }
    });
    if (!idTrovato) return res.status(404).json({ esito: "id non trovato" });

    const nuovoBody = await prisma.expense.delete({
      where: { id: idCercato }
    });
    return res.status(200).json({ esito: "eliminazione eseguita correttamente", risultato: nuovoBody });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ esito: "problemi col server!", dettaglio: err.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server avviato su http://localhost:${PORT}/expenses`);
});
