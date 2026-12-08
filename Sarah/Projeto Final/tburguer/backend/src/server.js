const express = require("express");
const cors = require("cors");
const { db } = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

function mapPizzaRow(row) {
  return {
    id: row.id,
    nome: row.nome,
    descricao: row.descricao,
    foto: row.foto,
    valor: Number(row.valor),
    eh_limitado: Boolean(row.eh_limitado),
    eh_novidade: Boolean(row.eh_novidade),
    categoria: row.categoria,
  };
}

function mapPedidoRow(row) {
  return {
    id: row.id,
    nome: row.nome,
    pizza: JSON.parse(row.pizza_json),
    massa: JSON.parse(row.massa_json),
    tamanho: JSON.parse(row.tamanho_json),
    bordas: JSON.parse(row.bordas_json),
    bebidas: JSON.parse(row.bebidas_json),
    observacoes: row.observacoes || "",
    valorTotal: Number(row.valor_total),
    statusId: row.status_id,
    criadoEm: row.criado_em,
  };
}

function calcularValorTotal({ pizza, massa, tamanho, bordas, bebidas }) {
  const multiplicador = Number(tamanho?.multiplicador) || 1;
  const precoBase = (Number(pizza?.valor) || 0) * multiplicador;
  const acrescimoMassa = Number(massa?.acrescimo) || 0;
  const somaBordas = (bordas || []).reduce((acc, b) => acc + (Number(b.valor) || 0), 0);
  const somaBebidas = (bebidas || []).reduce((acc, b) => acc + (Number(b.valor) || 0), 0);
  return Number((precoBase + acrescimoMassa + somaBordas + somaBebidas).toFixed(2));
}

app.get("/", (req, res) => {
  res.json({
    servico: "Monteiro Pizzaria API",
    versao: "1.0.0",
    banco: "SQLite (node:sqlite)",
    rotas: [
      "/health",
      "/menu",
      "/tipos_massas",
      "/tamanhos",
      "/opcionais",
      "/status_pedido",
      "/pedidos",
    ],
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", database: "sqlite", service: "monteiro-pizzaria-api" });
});

app.get("/menu", (req, res) => {
  const rows = db.prepare("SELECT * FROM pizzas ORDER BY eh_limitado DESC, id ASC").all();
  const mapped = rows.map(mapPizzaRow);
  res.json({
    limitado: mapped.filter((p) => p.eh_limitado),
    pizzas: mapped.filter((p) => !p.eh_limitado),
  });
});

app.get("/tipos_massas", (req, res) => {
  const rows = db.prepare("SELECT id, descricao, acrescimo FROM tipos_massas ORDER BY id ASC").all();
  res.json(rows);
});

app.get("/tamanhos", (req, res) => {
  const rows = db
    .prepare("SELECT id, descricao, fatias, multiplicador FROM tamanhos_pizza ORDER BY id ASC")
    .all();
  res.json(rows);
});

app.get("/opcionais", (req, res) => {
  const rows = db.prepare("SELECT * FROM opcionais ORDER BY id ASC").all();
  const formatted = rows.map((r) => ({
    id: r.id,
    nome: r.nome,
    descricao: r.descricao,
    valor: Number(r.valor),
    eh_novidade: Boolean(r.eh_novidade),
  }));

  res.json({
    bordas: formatted.filter((_, idx) => rows[idx].tipo === "borda"),
    bebidas: formatted.filter((_, idx) => rows[idx].tipo === "bebida"),
  });
});

app.get("/status_pedido", (req, res) => {
  const rows = db.prepare("SELECT id, descricao FROM status_pedido ORDER BY id ASC").all();
  res.json(rows);
});

app.get("/pedidos", (req, res) => {
  const rows = db.prepare("SELECT * FROM pedidos ORDER BY id DESC").all();
  res.json(rows.map(mapPedidoRow));
});

app.post("/pedidos", (req, res) => {
  const { nome, pizza, massa, tamanho, bordas = [], bebidas = [], observacoes = "" } = req.body || {};

  const camposFaltantes = [];
  if (!nome || !String(nome).trim()) camposFaltantes.push("Nome do Cliente");
  if (!pizza || !pizza.nome) camposFaltantes.push("Pizza");
  if (!massa || !massa.descricao) camposFaltantes.push("Tipo da Massa");
  if (!tamanho || !tamanho.descricao) camposFaltantes.push("Tamanho da Pizza");

  if (camposFaltantes.length > 0) {
    return res.status(400).json({
      error: `Campos obrigatórios não preenchidos: ${camposFaltantes.join(", ")}.`,
      camposFaltantes,
    });
  }

  // Busca dados oficiais no banco quando o ID existir para garantir integridade do cálculo
  const pizzaDb = pizza.id
    ? db.prepare("SELECT * FROM pizzas WHERE id = ?").get(pizza.id)
    : null;
  const massaDb = massa.id
    ? db.prepare("SELECT * FROM tipos_massas WHERE id = ?").get(massa.id)
    : null;
  const tamanhoDb = tamanho.id
    ? db.prepare("SELECT * FROM tamanhos_pizza WHERE id = ?").get(tamanho.id)
    : null;

  const pizzaFinal = pizzaDb ? mapPizzaRow(pizzaDb) : pizza;
  const massaFinal = massaDb || massa;
  const tamanhoFinal = tamanhoDb || tamanho;

  const bordasLista = Array.isArray(bordas) ? bordas : [];
  const bebidasLista = Array.isArray(bebidas) ? bebidas : [];
  const valorTotal = calcularValorTotal({
    pizza: pizzaFinal,
    massa: massaFinal,
    tamanho: tamanhoFinal,
    bordas: bordasLista,
    bebidas: bebidasLista,
  });

  const info = db
    .prepare(`
      INSERT INTO pedidos (nome, pizza_json, massa_json, tamanho_json, bordas_json, bebidas_json, observacoes, valor_total, status_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
    `)
    .run(
      String(nome).trim(),
      JSON.stringify(pizzaFinal),
      JSON.stringify(massaFinal),
      JSON.stringify(tamanhoFinal),
      JSON.stringify(bordasLista),
      JSON.stringify(bebidasLista),
      String(observacoes || "").trim(),
      valorTotal
    );

  const created = db.prepare("SELECT * FROM pedidos WHERE id = ?").get(info.lastInsertRowid);
  return res.status(201).json(mapPedidoRow(created));
});

app.patch("/pedidos/:id", (req, res) => {
  const id = Number(req.params.id);
  const { statusId } = req.body || {};

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID de pedido inválido." });
  }

  const pedidoExistente = db.prepare("SELECT * FROM pedidos WHERE id = ?").get(id);
  if (!pedidoExistente) {
    return res.status(404).json({ error: "Pedido não encontrado." });
  }

  const novoStatusId = Number(statusId);
  const statusValido = db
    .prepare("SELECT id, descricao FROM status_pedido WHERE id = ?")
    .get(novoStatusId);

  if (!statusValido) {
    return res.status(400).json({ error: "Status de pedido inválido." });
  }

  db.prepare("UPDATE pedidos SET status_id = ? WHERE id = ?").run(novoStatusId, id);
  const updated = db.prepare("SELECT * FROM pedidos WHERE id = ?").get(id);
  return res.json(mapPedidoRow(updated));
});

app.delete("/pedidos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID de pedido inválido." });
  }

  const pedidoExistente = db.prepare("SELECT * FROM pedidos WHERE id = ?").get(id);
  if (!pedidoExistente) {
    return res.status(404).json({ error: "Pedido não encontrado." });
  }

  db.prepare("DELETE FROM pedidos WHERE id = ?").run(id);
  return res.json({ message: "Pedido removido com sucesso", id });
});

app.use((err, req, res, next) => {
  console.error("Erro interno na API:", err);
  res.status(500).json({ error: "Erro interno no servidor." });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Monteiro Pizzaria API rodando em http://localhost:${PORT}`);
  });
}

module.exports = app;
