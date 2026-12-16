// Backend próprio do T-Gloss: substitui o json-server mantendo as MESMAS rotas,
// então o front-end só precisa trocar VUE_APP_API_URL.
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const ARQUIVO_DB = path.join(__dirname, "db.json");
const PORTA = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());

const lerBanco = () => JSON.parse(fs.readFileSync(ARQUIVO_DB, "utf-8"));
const salvarBanco = (db) =>
  fs.writeFileSync(ARQUIVO_DB, JSON.stringify(db, null, 2), "utf-8");

// Validação do corpo de um pedido (regras de negócio ficam no servidor também)
function validarPedido(corpo) {
  const erros = [];
  if (!corpo.nome || !String(corpo.nome).trim()) erros.push("nome é obrigatório");
  if (!corpo.acabamento || !corpo.acabamento.id) erros.push("acabamento é obrigatório");
  if (!corpo.gloss || !corpo.gloss.id) erros.push("gloss é obrigatório");
  return erros;
}

// GET /:recurso  -> lista (array) ou objeto (menu, opcionais)
app.get("/:recurso", (req, res) => {
  const db = lerBanco();
  if (!(req.params.recurso in db)) return res.status(404).json({ erro: "Recurso não encontrado" });
  res.json(db[req.params.recurso]);
});

// GET /:recurso/:id
app.get("/:recurso/:id", (req, res) => {
  const lista = lerBanco()[req.params.recurso];
  if (!Array.isArray(lista)) return res.status(404).json({ erro: "Recurso não encontrado" });
  const item = lista.find((i) => String(i.id) === req.params.id);
  if (!item) return res.status(404).json({ erro: "Item não encontrado" });
  res.json(item);
});

// POST /pedidos
app.post("/pedidos", (req, res) => {
  const erros = validarPedido(req.body);
  if (erros.length) return res.status(400).json({ erros });
  const db = lerBanco();
  const novoId = db.pedidos.reduce((maior, p) => Math.max(maior, p.id), 0) + 1;
  const pedido = { ...req.body, id: novoId, statusId: req.body.statusId || 1 };
  db.pedidos.push(pedido);
  salvarBanco(db);
  res.status(201).json(pedido);
});

// PUT /pedidos/:id (substitui) e PATCH /pedidos/:id (altera campos)
function atualizar(substituir) {
  return (req, res) => {
    const db = lerBanco();
    const indice = db.pedidos.findIndex((p) => String(p.id) === req.params.id);
    if (indice === -1) return res.status(404).json({ erro: "Pedido não encontrado" });
    const id = db.pedidos[indice].id;
    const novo = substituir ? { ...req.body, id } : { ...db.pedidos[indice], ...req.body, id };
    const erros = validarPedido(novo);
    if (erros.length) return res.status(400).json({ erros });
    db.pedidos[indice] = novo;
    salvarBanco(db);
    res.json(novo);
  };
}
app.put("/pedidos/:id", atualizar(true));
app.patch("/pedidos/:id", atualizar(false));

// DELETE /pedidos/:id
app.delete("/pedidos/:id", (req, res) => {
  const db = lerBanco();
  const antes = db.pedidos.length;
  db.pedidos = db.pedidos.filter((p) => String(p.id) !== req.params.id);
  if (db.pedidos.length === antes) return res.status(404).json({ erro: "Pedido não encontrado" });
  salvarBanco(db);
  res.json({});
});

app.listen(PORTA, () => console.log(`Backend T-Gloss rodando na porta ${PORTA}`));
