const test = require("node:test");
const assert = require("node:assert/strict");
const { abrirBanco } = require("../src/db");
const { criarApp } = require("../src/app");

let servidor, base;

test.before(async () => {
  const app = criarApp(abrirBanco(":memory:"));
  await new Promise((ok) => {
    servidor = app.listen(0, ok);
  });
  base = `http://127.0.0.1:${servidor.address().port}`;
});

test.after(() => servidor.close());

const pedir = (rota, metodo = "GET", corpo) =>
  fetch(base + rota, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });

const itemValido = {
  pizzaId: 1, // Calabresa, R$ 46
  tamanhoId: 3, // Grande, x1,25 -> 58
  bordaId: 2, // Catupiry, +8
  adicionaisIds: [1], // Queijo extra, +8
  bebidasIds: [1], // Refrigerante, +6
};

test("GET /menu devolve tradicionais e doces", async () => {
  const r = await pedir("/menu");
  assert.equal(r.status, 200);
  const menu = await r.json();
  assert.equal(menu.tradicionais.length, 5);
  assert.equal(menu.doces.length, 3);
  assert.equal(menu.doces[0].categoria, "doces");
});

test("GET das opções do pedido", async () => {
  for (const rota of ["/tamanhos", "/tipos_bordas", "/status_pedido"]) {
    const r = await pedir(rota);
    assert.equal(r.status, 200, rota);
    assert.ok((await r.json()).length > 0, rota);
  }
  const op = await (await pedir("/opcionais")).json();
  assert.ok(op.adicionais.length > 0 && op.bebidas.length > 0);
});

test("rota inexistente devolve 404 em JSON", async () => {
  const r = await pedir("/nada");
  assert.equal(r.status, 404);
  assert.ok((await r.json()).erro);
});

test("começa sem pedidos", async () => {
  assert.deepEqual(await (await pedir("/pedidos")).json(), []);
});

test("cria pedido e calcula o total no servidor", async () => {
  const r = await pedir("/pedidos", "POST", {
    nome: "  Maria ",
    total: 1, // valor forjado pelo cliente deve ser ignorado
    itens: [itemValido, { pizzaId: 201, tamanhoId: 2, bordaId: 1 }],
  });
  assert.equal(r.status, 201);
  const p = await r.json();
  assert.equal(p.nome, "Maria");
  assert.equal(p.statusId, 1);
  assert.equal(p.itens[0].subtotal, 58 + 8 + 8 + 6); // 80
  assert.equal(p.itens[1].subtotal, 48);
  assert.equal(p.total, 128);
  assert.equal(p.itens[0].pizza.nome, "Calabresa");
  assert.equal(p.itens[0].borda.descricao, "Catupiry");

  // aparece na listagem e na busca por id
  const lista = await (await pedir("/pedidos")).json();
  assert.equal(lista.length, 1);
  const um = await (await pedir(`/pedidos/${p.id}`)).json();
  assert.equal(um.total, 128);
});

test("rejeita pedidos inválidos com 400", async () => {
  const casos = {
    "sem corpo": undefined,
    "sem nome": { itens: [itemValido] },
    "nome em branco": { nome: "   ", itens: [itemValido] },
    "nome muito longo": { nome: "a".repeat(61), itens: [itemValido] },
    "sem itens": { nome: "Ana", itens: [] },
    "itens não é lista": { nome: "Ana", itens: "pizza" },
    "pizza inexistente": { nome: "Ana", itens: [{ ...itemValido, pizzaId: 999 }] },
    "sem tamanho": { nome: "Ana", itens: [{ ...itemValido, tamanhoId: undefined }] },
    "borda inexistente": { nome: "Ana", itens: [{ ...itemValido, bordaId: 99 }] },
    "adicional inexistente": { nome: "Ana", itens: [{ ...itemValido, adicionaisIds: [999] }] },
    "bebidas não é lista": { nome: "Ana", itens: [{ ...itemValido, bebidasIds: "x" }] },
    "item nulo": { nome: "Ana", itens: [null] },
  };
  for (const [nome, corpo] of Object.entries(casos)) {
    const r = await pedir("/pedidos", "POST", corpo);
    assert.equal(r.status, 400, nome);
    assert.ok((await r.json()).erro, nome);
  }
});

test("JSON malformado devolve 400", async () => {
  const r = await fetch(base + "/pedidos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{quebrado",
  });
  assert.equal(r.status, 400);
});

test("nenhum pedido inválido foi gravado", async () => {
  assert.equal((await (await pedir("/pedidos")).json()).length, 1);
});

test("atualiza o status e valida o novo valor", async () => {
  const [p] = await (await pedir("/pedidos")).json();

  const ok = await pedir(`/pedidos/${p.id}`, "PATCH", { statusId: 3 });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).statusId, 3);

  for (const statusId of [99, "2", null, undefined]) {
    const r = await pedir(`/pedidos/${p.id}`, "PATCH", { statusId });
    assert.equal(r.status, 400, String(statusId));
  }
  assert.equal((await pedir("/pedidos/999", "PATCH", { statusId: 2 })).status, 404);

  // status continua 3 depois das tentativas inválidas
  const atual = await (await pedir(`/pedidos/${p.id}`)).json();
  assert.equal(atual.statusId, 3);
});

test("PATCH não altera total nem itens", async () => {
  const [p] = await (await pedir("/pedidos")).json();
  await pedir(`/pedidos/${p.id}`, "PATCH", { statusId: 2, total: 1, nome: "Hack" });
  const depois = await (await pedir(`/pedidos/${p.id}`)).json();
  assert.equal(depois.total, 128);
  assert.equal(depois.nome, "Maria");
});

test("remove o pedido e devolve 404 se não existir", async () => {
  const [p] = await (await pedir("/pedidos")).json();
  assert.equal((await pedir(`/pedidos/${p.id}`, "DELETE")).status, 200);
  assert.equal((await pedir(`/pedidos/${p.id}`)).status, 404);
  assert.equal((await pedir(`/pedidos/${p.id}`, "DELETE")).status, 404);
  assert.deepEqual(await (await pedir("/pedidos")).json(), []);
});
