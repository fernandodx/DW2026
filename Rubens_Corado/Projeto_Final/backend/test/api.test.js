// Testes automáticos com o test runner nativo do Node (node --test)
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const os = require("os");
const path = require("path");

process.env.DATA_FILE = path.join(os.tmpdir(), `sakura-teste-${process.pid}.json`);
const app = require("../src/app");
const repo = require("../src/repositorio");

let servidor;
let base;

before(async () => {
  await repo.reiniciar();
  servidor = app.listen(0);
  await new Promise((r) => servidor.once("listening", r));
  base = `http://127.0.0.1:${servidor.address().port}`;
});
after(() => servidor.close());

const json = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

test("GET /menu traz itens limitados e pratos", async () => {
  const r = await fetch(`${base}/menu`);
  const menu = await r.json();
  assert.equal(r.status, 200);
  assert.ok(menu.limitado.length > 0);
  assert.ok(menu.pratos.length > 0);
});

test("POST /pedidos sem campos obrigatórios retorna 400 com os campos", async () => {
  const r = await fetch(`${base}/pedidos`, json("POST", { nome: "" }));
  const corpo = await r.json();
  assert.equal(r.status, 400);
  assert.ok(corpo.campos.nome);
  assert.ok(corpo.campos.preparo);
  assert.ok(corpo.campos.prato);
});

test("POST /pedidos usa o preço do cardápio, não o enviado", async () => {
  const r = await fetch(
    `${base}/pedidos`,
    json("POST", {
      nome: "Hana",
      preparo: { id: 2 },
      prato: { id: 101, valor: 1 },
      bebidas: [{ id: 1, valor: 0 }],
      total: 1,
    })
  );
  const pedido = await r.json();
  assert.equal(r.status, 201);
  assert.equal(pedido.total, 149 + 9);
  assert.equal(pedido.prato.limitado, true);
  assert.equal(pedido.statusId, 5);
});

test("PATCH altera só o status e valida o valor", async () => {
  assert.equal((await fetch(`${base}/pedidos/1`, json("PATCH", { statusId: 3 }))).status, 200);
  assert.equal((await fetch(`${base}/pedidos/1`, json("PATCH", { statusId: 99 }))).status, 400);
  assert.equal((await fetch(`${base}/pedidos/1`, json("PATCH", { total: 0 }))).status, 400);
  assert.equal((await fetch(`${base}/pedidos/999`, json("PATCH", { statusId: 1 }))).status, 404);
});

test("DELETE remove e depois retorna 404", async () => {
  assert.equal((await fetch(`${base}/pedidos/2`, { method: "DELETE" })).status, 204);
  assert.equal((await fetch(`${base}/pedidos/2`)).status, 404);
  assert.equal((await fetch(`${base}/pedidos/2`, { method: "DELETE" })).status, 404);
});
