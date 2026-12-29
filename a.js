const ordini = [
  {
    id: 101,
    cliente: "Marco",
    stato: "completato",
    prodotti: [
      { nome: "Tastiera Meccanica", prezzo: 80, quantita: 1 },
      { nome: "Mouse Wireless", prezzo: 30, quantita: 2 }
    ]
  },
  {
    id: 102,
    cliente: "Giulia",
    stato: "annullato",
    prodotti: [
      { nome: "Monitor 24 pollici", prezzo: 150, quantita: 2 }
    ]
  },
  {
    id: 103,
    cliente: "Marco",
    stato: "completato",
    prodotti: [
      { nome: "Cavo HDMI", prezzo: 10, quantita: 3 }
    ]
  },
  {
    id: 104,
    cliente: "Elena",
    stato: "completato",
    prodotti: [
      { nome: "Mouse Wireless", prezzo: 30, quantita: 2 },
      { nome: "Monitor 24 pollici", prezzo: 150, quantita: 1 }
    ]
  },
  {
    id: 105,
    cliente: "Luca",
    stato: "in_elaborazione",
    prodotti: [
      { nome: "Tastiera Meccanica", prezzo: 80, quantita: 5 }
    ]
  }
];

const analizzaOrdini = (array) =>{
  let totaleCompletati = 0;
  let maxQuantita = 0;
  let maxQuantitaProd = "";
  let maxSpesaPerCliente = 0;
  let maxSpesaPerClienteNome = "";
for (const scheda of array){
if (scheda.stato!=="completato")continue;
for (const schedaInside of scheda.prodotti){
totaleCompletati += schedaInside.prezzo*schedaInside.quantita;
if (schedaInside.quantita>maxQuantita){
  maxQuantita = schedaInside.quantita;
  maxQuantitaProd = schedaInside.nome;
}
if ((schedaInside.quantita*schedaInside.prezzo)>maxSpesaPerCliente){
  maxSpesaPerCliente = schedaInside.quantita*schedaInside.prezzo;
  maxSpesaPerClienteNome = scheda.cliente;
}
}
}

return {incassoTotale: totaleCompletati, prodottoPiuVenduto: maxQuantitaProd, clienteTop: maxSpesaPerClienteNome};
}

console.log(analizzaOrdini(ordini));