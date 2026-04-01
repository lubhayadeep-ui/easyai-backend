const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/ai", (req,res)=>{
  const testo = req.body.testo;

  res.json({
    cliente: "Cliente AI",
    descrizione: testo,
    imponibile: 1000,
    iva: 220,
    totale: 1220,
    data: new Date().toLocaleDateString()
  });
});

app.post("/pay", (req,res)=>{
  res.json({
    url: "https://checkout.stripe.com"
  });
});

app.get("/", (req,res)=>{
  res.send("Backend online 🚀");
});

app.listen(3000, ()=>{
  console.log("Server avviato");
});
