app.get("/books/:id", (req, res) => {

  const bookId = req.params.id;
  const author = req.query.author;
  const year = req.query.year;

  console.log(bookId);
  console.log(author);
  console.log(year);

});

bookId = "27";
author = "Manzoni";
year = "1827";

/*ora vorrei capire il valore dei nomi della route, es. "id" della richiesta è = "id" del const bookId?*/