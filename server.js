const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let bots = {};

// Recebe status do bot
app.post("/api/status", (req, res) => {
  const data = req.body;
  bots[data.bot] = { ...data, lastUpdate: new Date().toLocaleTimeString() };
  res.send({ ok: true });
});

// Retorna todos os bots
app.get("/api/bots", (req, res) => res.json(bots));

// Serve dashboard
app.use(express.static("public"));

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
