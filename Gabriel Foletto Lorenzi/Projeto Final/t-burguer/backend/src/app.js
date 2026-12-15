const express = require("express");
const cors = require("cors");

// Mesma regra de preço usada no front (src/carrinho.js)
function precoPizza(pizza, tamanho) {
  return Math.round(pizza.valor * tamanho.multiplicador);
}

function criarApp(db) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // ---------- helpers ----------
  const todos = (tabela) => db.prepare(`SELECT * FROM ${tabela} ORDER BY id`).all();
  const buscar = (tabela, id) =>
    db.prepare(`SELECT * FROM ${tabela} WHERE id = ?`).get(id);
  const inteiro = (v) => Number.isInteger(v);

  function pedidoParaJson(linha) {
    return {
      id: linha.id,
      nome: linha.nome,
      itens: JSON.parse(linha.itens),
      total: linha.total,
      statusId: linha.status_id,
      criadoEm: linha.criado_em,
    };
  }

  // Monta um item do pedido a partir dos ids enviados pelo front.
  // Retorna { item } ou { erro }.
  function montarItem(entrada, n) {
    const rotulo = `Item ${n + 1}`;
    if (!entrada || typeof entrada !== "object") {
      return { erro: `${rotulo}: formato inválido.` };
    }

    const pizza = inteiro(entrada.pizzaId) && buscar("pizzas", entrada.pizzaId);
    if (!pizza) return { erro: `${rotulo}: pizza não encontrada.` };

    const tamanho = inteiro(entrada.tamanhoId) && buscar("tamanhos", entrada.tamanhoId);
    if (!tamanho) return { erro: `${rotulo}: escolha um tamanho válido.` };

    const borda = inteiro(entrada.bordaId) && buscar("tipos_bordas", entrada.bordaId);
    if (!borda) return { erro: `${rotulo}: escolha um tipo de borda válido.` };

    const listas = {};
    for (const [campo, tabela] of [
      ["adicionaisIds", "adicionais"],
      ["bebidasIds", "bebidas"],
    ]) {
      const ids = entrada[campo] === undefined ? [] : entrada[campo];
      if (!Array.isArray(ids) || !ids.every(inteiro)) {
        return { erro: `${rotulo}: ${campo} deve ser uma lista de ids.` };
      }
      const encontrados = ids.map((id) => buscar(tabela, id));
      if (encontrados.some((x) => !x)) {
        return { erro: `${rotulo}: há itens inexistentes em ${campo}.` };
      }
      listas[tabela] = encontrados;
    }

    const extras = [...listas.adicionais, ...listas.bebidas].reduce(
      (soma, o) => soma + o.valor,
      0
    );
    return {
      item: {
        pizza,
        tamanho,
        borda,
        adicionais: listas.adicionais,
        bebidas: listas.bebidas,
        subtotal: precoPizza(pizza, tamanho) + borda.valor + extras,
      },
    };
  }

  // ---------- cardápio e opções (somente leitura) ----------
  app.get("/menu", (req, res) => {
    const pizzas = todos("pizzas");
    res.json({
      tradicionais: pizzas.filter((p) => p.categoria === "tradicionais"),
      doces: pizzas.filter((p) => p.categoria === "doces"),
    });
  });

  app.get("/tamanhos", (req, res) => res.json(todos("tamanhos")));
  app.get("/tipos_bordas", (req, res) => res.json(todos("tipos_bordas")));
  app.get("/status_pedido", (req, res) => res.json(todos("status_pedido")));
  app.get("/opcionais", (req, res) =>
    res.json({ adicionais: todos("adicionais"), bebidas: todos("bebidas") })
  );

  // ---------- pedidos ----------
  app.get("/pedidos", (req, res) => {
    res.json(todos("pedidos").map(pedidoParaJson));
  });

  app.get("/pedidos/:id", (req, res) => {
    const linha = buscar("pedidos", Number(req.params.id));
    if (!linha) return res.status(404).json({ erro: "Pedido não encontrado." });
    res.json(pedidoParaJson(linha));
  });

  app.post("/pedidos", (req, res) => {
    const { nome, itens } = req.body || {};

    if (typeof nome !== "string" || !nome.trim()) {
      return res.status(400).json({ erro: "Informe o nome do cliente." });
    }
    if (nome.trim().length > 60) {
      return res.status(400).json({ erro: "O nome deve ter até 60 caracteres." });
    }
    if (!Array.isArray(itens) || itens.length === 0) {
      return res.status(400).json({ erro: "O pedido precisa ter ao menos uma pizza." });
    }
    if (itens.length > 30) {
      return res.status(400).json({ erro: "O pedido pode ter no máximo 30 pizzas." });
    }

    const montados = [];
    for (let i = 0; i < itens.length; i++) {
      const { item, erro } = montarItem(itens[i], i);
      if (erro) return res.status(400).json({ erro });
      montados.push(item);
    }

    // o total é sempre calculado aqui, nunca vem do cliente
    const total = montados.reduce((soma, it) => soma + it.subtotal, 0);
    const info = db
      .prepare(
        "INSERT INTO pedidos (nome, itens, total, status_id) VALUES (?, ?, ?, 1)"
      )
      .run(nome.trim(), JSON.stringify(montados), total);

    const criado = buscar("pedidos", Number(info.lastInsertRowid));
    res.status(201).json(pedidoParaJson(criado));
  });

  // Só o status pode ser alterado, e o novo status precisa existir
  app.patch("/pedidos/:id", (req, res) => {
    const id = Number(req.params.id);
    const linha = buscar("pedidos", id);
    if (!linha) return res.status(404).json({ erro: "Pedido não encontrado." });

    const statusId = req.body && req.body.statusId;
    if (!inteiro(statusId) || !buscar("status_pedido", statusId)) {
      return res.status(400).json({ erro: "Status inválido." });
    }

    db.prepare("UPDATE pedidos SET status_id = ? WHERE id = ?").run(statusId, id);
    res.json(pedidoParaJson(buscar("pedidos", id)));
  });

  app.delete("/pedidos/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!buscar("pedidos", id)) {
      return res.status(404).json({ erro: "Pedido não encontrado." });
    }
    db.prepare("DELETE FROM pedidos WHERE id = ?").run(id);
    res.json({});
  });

  // ---------- erros ----------
  app.get("/", (req, res) => res.json({ api: "fornly", status: "ok" }));

  app.use((req, res) => res.status(404).json({ erro: "Rota não encontrada." }));

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
      return res.status(400).json({ erro: "JSON inválido." });
    }
    console.error(err);
    res.status(500).json({ erro: "Erro interno do servidor." });
  });

  return app;
}

module.exports = { criarApp };
