const path = require("path");
const fs = require("fs");
const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const port = process.env.PORT || 3000;
const databasePath = path.join(__dirname, "database", "techstore.sqlite");

function start() {
  const database = new sqlite3.Database(databasePath);
  app.use(express.json());
  app.use((request, response, next) => {
    response.header("Access-Control-Allow-Origin", "*");
    response.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    response.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    next();
  });

  app.get("/produtos", (request, response) => {
    database.all("SELECT * FROM produtos ORDER BY id", (error, rows) => {
      if (error) return response.status(500).json({ error: "Erro ao consultar produtos." });
      response.json(rows.map((row) => ({
        ...row,
        preco: Number(row.preco),
        estoque: Number(row.estoque),
        promocao: Boolean(row.promocao),
      })));
    });
  });

  app.patch("/produtos/:id", (request, response) => {
    const allowed = ["nome", "descricao", "preco", "categoria", "imagem", "estoque", "promocao", "tipo"];
    const entries = Object.entries(request.body).filter(([key]) => allowed.includes(key));
    if (!entries.length) return response.status(400).json({ error: "Nenhum campo valido informado." });
    const fields = entries.map(([key]) => `${key} = ?`).join(", ");
    const values = entries.map(([key, value]) => key === "promocao" ? (value ? 1 : 0) : value);
    database.run(`UPDATE produtos SET ${fields} WHERE id = ?`, [...values, request.params.id], function(error) {
      if (error) return response.status(500).json({ error: "Erro ao atualizar produto." });
      if (!this.changes) return response.status(404).json({ error: "Produto nao encontrado." });
      response.status(200).json({ id: Number(request.params.id), message: "Produto atualizado." });
    });
  });

  app.get("/pedidos", (request, response) => {
    database.all("SELECT * FROM pedidos ORDER BY id DESC", (error, rows) => {
      if (error) return response.status(500).json({ error: "Erro ao consultar pedidos." });
      response.json(rows.map((row) => ({
        ...row,
        produtos: JSON.parse(row.produtos),
        quantidade: Number(row.quantidade),
        valorTotal: Number(row.valorTotal),
      })));
    });
  });

  app.post("/pedidos", (request, response) => {
    const { cliente, produtos, quantidade, valorTotal, data, status } = request.body;
    if (!cliente || !Array.isArray(produtos) || !produtos.length || !quantidade || !valorTotal || !data || !status) {
      return response.status(400).json({ error: "Campos obrigatorios invalidos." });
    }
    database.run(
      "INSERT INTO pedidos (cliente, produtos, quantidade, valorTotal, data, status) VALUES (?, ?, ?, ?, ?, ?)",
      [cliente, JSON.stringify(produtos), quantidade, valorTotal, data, status],
      function(error) {
        if (error) return response.status(500).json({ error: "Erro ao criar pedido." });
        response.status(201).json({ id: this.lastID, cliente, produtos, quantidade, valorTotal, data, status });
      }
    );
  });

  app.patch("/pedidos/:id", (request, response) => {
    if (!request.body.status) return response.status(400).json({ error: "Status obrigatorio." });
    database.run("UPDATE pedidos SET status = ? WHERE id = ?", [request.body.status, request.params.id], function(error) {
      if (error) return response.status(500).json({ error: "Erro ao atualizar pedido." });
      if (!this.changes) return response.status(404).json({ error: "Pedido nao encontrado." });
      response.status(200).json({ id: Number(request.params.id), status: request.body.status });
    });
  });

  app.put("/pedidos/:id", (request, response) => {
    const { cliente, produtos, quantidade, valorTotal, data, status } = request.body;
    if (!cliente || !Array.isArray(produtos) || !quantidade || !valorTotal || !data || !status) {
      return response.status(400).json({ error: "Campos obrigatorios invalidos." });
    }
    database.run(
      "UPDATE pedidos SET cliente = ?, produtos = ?, quantidade = ?, valorTotal = ?, data = ?, status = ? WHERE id = ?",
      [cliente, JSON.stringify(produtos), quantidade, valorTotal, data, status, request.params.id],
      function(error) {
        if (error) return response.status(500).json({ error: "Erro ao atualizar pedido." });
        if (!this.changes) return response.status(404).json({ error: "Pedido nao encontrado." });
        response.status(200).json({ id: Number(request.params.id), ...request.body });
      }
    );
  });

  app.delete("/pedidos/:id", (request, response) => {
    database.run("DELETE FROM pedidos WHERE id = ?", [request.params.id], function(error) {
      if (error) return response.status(500).json({ error: "Erro ao excluir pedido." });
      if (!this.changes) return response.status(404).json({ error: "Pedido nao encontrado." });
      response.status(204).send();
    });
  });

  app.listen(port, "0.0.0.0", () => {
    console.log(`TechStore API com SQLite rodando na porta ${port}`);
  });
}

if (!fs.existsSync(databasePath)) {
  require("./database/init");
  setTimeout(start, 500);
} else {
  start();
}
