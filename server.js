import express from "express";
import {PrismaClient} from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

app.get("/spese", async (req,res)=>{
    const tutteSpese = await prisma.spesa.findMany();
    res.status(200).json(tutteSpese);
});

app.post("/spese/", async (req,res)=>{
    const {descrizione,importo,categoria} = req.body;
    
    if (!descrizione || !categoria || !importo || importo<=0)return res.status(400).json({esito:"dati mancanti o errati"});
        try{
    {
        const creation = await prisma.spesa.create({
            data: {
                descrizione,
                importo:+importo,
                categoria
            }
        });
        res.status(201).json({esito:"aggiornamento eseguito", risultatoFinale: creation});
    }
    }


    catch(error){
        res.status(500).json({esito:"problemi con il server"});
    }
});

app.patch("/spese/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { descrizione, importo, categoria } = req.body;

  try {
    const spesaAggiornata = await prisma.spesa.update({
      where: { id },
      data: {
        ...(descrizione && { descrizione }),
        ...(importo !== undefined && { importo: Number(importo) }),
        ...(categoria && { categoria })
      }
    });
    res.status(200).json({ esito: "Spesa aggiornata", risultato: spesaAggiornata });
  } catch (error) {
    res.status(404).json({ esito: "ID non trovato" });
  }
});

app.delete("/spese/:id", async (req,res) => {
    const idCercato = +(req.params.id);
    

try{
    const eliminaSpesa = await prisma.spesa.delete({
        where: {id: idCercato}
    });
    res.status(200).json({esito:"id cancellato come da richiesta.", risultato: eliminaSpesa});
}
catch(error){
    return res.status(404).json({esito:"id non trovato"});
}
});

app.get("/spese/riepilogo", async (req,res) => {
    try{
        const tutteSpese = await prisma.spesa.findMany();
        const totaleSpeso = tutteSpese.reduce((acc,cur)=>acc+cur.importo,0);
    
        res.status(200).json({
            numeroSpese: tutteSpese.length,
            totaleSpeso
        });
    }
    catch(error){
        res.status(500).json({esito:"problemi vari..."});
    }
});

app.listen(3000, () =>{
    console.log("Server attivo su http://localhost:3000");
});
