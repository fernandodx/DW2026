const express = require("express");
const cors = require("cors");
const banco = require("./banco");

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Rotas de leitura (catálogo) ----------
app.get("/", (req, res) => {
  res.json({ api: "Roxo Açaí", status: "ok" });
});
app.get("/menu", (req, res) => res.json(banco.get().menu));
app.get("/opcionais", (req, res) => res.json(banco.get().opcionais));
app.get("/tamanhos", (req, res) => res.json(banco.get().tamanhos));
app.get("/status_pedido", (req, res) => res.json(banco.get().status_pedido));

// ---------- Pedidos (CRUD) ----------
function buscarAcai(id) {
  const { menu } = banco.get();
  const limitado = menu.limitado.find((a) => a.id === id);
  if (limitado) return { ...limitado, limitado: true };
  return menu.acais.find((a) => a.id === id);
}

// Recebe só os ids do que o cliente escolheu e monta o pedido com os
// dados (e preços) do próprio servidor: o cliente não consegue mandar
// um preço falso.
function montarPedido(body) {
  const db = banco.get();
  const erros = [];

  const nome = typeof body.nome === "string" ? body.nome.trim() : "";
  if (!nome) erros.push("Nome do cliente é obrigatório");

  const acai = body.acai && buscarAcai(Number(body.acai.id));
  if (!acai) erros.push("Açaí inválido ou não informado");

  const tamanho =
    body.tamanho && db.tamanhos.find((t) => t.id === Number(body.tamanho.id));
  if (!tamanho) erros.push("Tamanho é obrigatório");

  const escolher = (lista, escolhidos, rotulo) =>
    (Array.isArray(escolhidos) ? escolhidos : []).map((e) => {
      const item = lista.find((i) => i.id === Number(e && e.id));
      if (!item) erros.push(`${rotulo} inválido(a): ${e && e.id}`);
      return item && { id: item.id, nome: item.nome, valor: item.valor };
    });
  const complementos = escolher(
    db.opcionais.complementos,
    body.complementos,
    "Complemento"
  );
  const coberturas = escolher(
    db.opcionais.coberturas,
    body.coberturas,
    "Cobertura"
  );

  if (erros.length) return { erros };

  const soma = (l) => l.reduce((t, i) => t + i.valor, 0);
  const valorTotal =
    acai.valor + tamanho.acrescimo + soma(complementos) + soma(coberturas);

  return {
    pedido: {
      nome,
      acai: {
        id: acai.id,
        nome: acai.nome,
        foto: acai.foto,
        valor: acai.valor,
        limitado: !!acai.limitado,
      },
      tamanho,
      complementos,
      coberturas,
      valorTotal,
    },
  };
}

app.get("/pedidos", (req, res) => {
  res.json(banco.get().pedidos);
});

app.get("/pedidos/:id", (req, res) => {
  const pedido = banco.get().pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.status(404).json({ erro: "Pedido não encontrado" });
  res.json(pedido);
});

app.post("/pedidos", (req, res) => {
  const { pedido, erros } = montarPedido(req.body || {});
  if (erros) return res.status(400).json({ erro: erros.join(". "), erros });

  const db = banco.get();
  const id = db.pedidos.reduce((max, p) => Math.max(max, p.id), 0) + 1;
  const novo = { ...pedido, statusId: 1, criadoEm: new Date().toISOString(), id };
  db.pedidos.push(novo);
  banco.salvar();
  res.status(201).json(novo);
});

// Só o status pode ser alterado depois que o pedido é feito.
app.patch("/pedidos/:id", (req, res) => {
  const db = banco.get();
  const pedido = db.pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.status(404).json({ erro: "Pedido não encontrado" });

  const statusId = Number(req.body && req.body.statusId);
  if (!db.status_pedido.some((s) => s.id === statusId)) {
    return res.status(400).json({ erro: "Status inválido" });
  }
  pedido.statusId = statusId;
  banco.salvar();
  res.json(pedido);
});

app.delete("/pedidos/:id", (req, res) => {
  const db = banco.get();
  const i = db.pedidos.findIndex((p) => p.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ erro: "Pedido não encontrado" });
  db.pedidos.splice(i, 1);
  banco.salvar();
  res.status(204).end();
});

// ---------- Erros ----------
app.use((req, res) => res.status(404).json({ erro: "Rota não encontrada" }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "JSON inválido no corpo da requisição" });
  }
  console.error(err);
  res.status(500).json({ erro: "Erro interno no servidor" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API Roxo Açaí rodando em http://localhost:${PORT}`);
});
