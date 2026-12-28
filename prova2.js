import express from "/express";

app.get("/users/:id", (req, res) => {

    const id1 = +(req.params.id);
    const citta = req.query.city;
    const eta = req.query.age;

    if (id1>0 && eta>=18){
        console.log("Utente maggiorenne valido");
    } else {
        console.log("Utente non valido");
    }
});

