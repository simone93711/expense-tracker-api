import express from "express";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;

const app = express();
const prisma = new PrismaClient();

console.log("TABELLE IN PRISMA:", Object.keys(prisma).filter((k) => !k.startsWith("_") && !k.startsWith("$")));


app.use(express.json());

app.post("/expenses", async (req,res) => {
  try {
    const {title,amount,category} = req.body;
  if (!title || !amount)return res.status(400).json({esito: "titolo e importo sono obbligatori!"});
  const spesaCreata = await prisma.expense.create({
    data: {
      title,
      amount,
      category
    }
  });
  return res.status(201).json({risultato: spesaCreata});
  }
  catch(err) {
    return res.status(500).json({esito: "problemi col server!", motivo: err.message});
  }
});

app.get("/expenses", async (req, res) => {
  try {
    const { category, sort } = req.query;

    const tutteSpese = await prisma.expense.findMany({
      where: category ? { category: category } : undefined,
      orderBy: {
        amount: sort === "asc" ? "asc" : "desc"
      }
    });

    return res.status(200).json({ esito: "tutto ok", risultato: tutteSpese });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ esito: "problemi col server", dettaglio: err.message });
  }
});

app.patch("/expenses/:id", async (req,res) => {
  try{
    const idCercato = +(req.params.id);
  const idTrovato = await prisma.expense.findUnique({
    where: {id: idCercato}
  });
  if (!idTrovato)return res.status(404).json({esito: "id non trovato"});
  const {title, amount, category} = req.body;
  const aggiornamento1 = await prisma.expense.update({
    where: {id: idCercato},
    data: {
      title,
      amount,
      category
    }
  });
  return res.status(201).json({esito: "tutto ok", risultato: aggiornamento1});
}
catch(err){
  return res.status(500).json({esito: "problemi col server!", motivo: err.message});
}
});

app.delete("/expenses/:id", async (req,res) => {
  try{
    const idCercato = +(req.params.id);
  const idTrovato = await prisma.expense.findUnique({
    where: {id: idCercato}
  });
  if(!idTrovato)return res.status(404).json("id non trovato");
const nuovoBody = await prisma.expense.delete({
  where: {id: idCercato}
});
return res.status(200).json({esito: "eliminazione eseguita correttamente", risultato: nuovoBody});
  }
  catch(err) {
    return res.status(500).json({esito: "problemi col server!", motivo: err.message});
  }
});

const PORT =3001;
app.listen(PORT, () => {
  console.log(`Server avviato su http://localhost:${PORT}/expenses`);
});