app.put("/posts/:id", async (req, res) => {
  try {

    const id1 = +(req.params.id);

    const idTrovato = await prisma.post.findUnique({
      where: {id: id1}
    });

    const titolo = req.body.title;

if (!idTrovato)return res.status(404).json({esito: "id non trovato"});
if (!titolo) return res.status(400).json({esito: "post mancante"});

    const risultato = await prisma.post.update({
      where: {id: id1},
      data: {title: titolo}
    });

    return res.status(200).json({esito: "tutto ok", risultato});

  } catch (err) {
    res.status(500).json({ esito: "Problemi col server" });
  }
});

