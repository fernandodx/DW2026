const express = require("express");
const cors = require("cors");
const repo = require("./repositorio");
const { ErroValidacao, montarPedido, validarAtualizacao } = require("./validacao");

const app = express();

// CORS: em produção, limite ao domínio do front (ex.: https://sakura-sushi.vercel.app)
const origens = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : "*";
app.use(cors({ origin: origens }));
app.use(express.json({ limit: "50kb" }));

// Envolve rotas assíncronas para que erros caiam no tratador central.
const rota = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const idDaUrl = (req) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ErroValidacao("Id inválido.", { id: "Use um número inteiro positivo." });
  }
  return id;
};

const router = express.Router();

router.get("/saude", (req, res) => res.json({ status: "ok" }));

// ---------- Catálogo (somente leitura) ----------
// Mesmos caminhos e formato do json-server: o front não precisa mudar.
for (const recurso of ["menu", "opcionais", "tipos_preparo", "status_pedido"]) {
  router.get(
    `/${recurso}`,
    rota(async (req, res) => {
      const catalogo = await repo.catalogo();
      res.json(catalogo[recurso]);
    })
  );
}

// ---------- Pedidos (CRUD) ----------
router.get(
  "/pedidos",
  rota(async (req, res) => {
    res.json(await repo.listarPedidos());
  })
);

router.get(
  "/pedidos/:id",
  rota(async (req, res) => {
    const pedido = await repo.buscarPedido(idDaUrl(req));
    if (!pedido) return res.status(404).json({ mensagem: "Pedido não encontrado." });
    res.json(pedido);
  })
);

router.post(
  "/pedidos",
  rota(async (req, res) => {
    const dados = montarPedido(req.body, await repo.catalogo());
    const pedido = await repo.criarPedido(dados);
    res.status(201).location(`/pedidos/${pedido.id}`).json(pedido);
  })
);

router.patch(
  "/pedidos/:id",
  rota(async (req, res) => {
    const id = idDaUrl(req);
    const campos = validarAtualizacao(req.body, await repo.catalogo());
    const pedido = await repo.atualizarPedido(id, campos);
    if (!pedido) return res.status(404).json({ mensagem: "Pedido não encontrado." });
    res.json(pedido);
  })
);

router.delete(
  "/pedidos/:id",
  rota(async (req, res) => {
    const removido = await repo.removerPedido(idDaUrl(req));
    if (!removido) return res.status(404).json({ mensagem: "Pedido não encontrado." });
    res.status(204).end();
  })
);

// Aceita /menu e /api/menu (útil no Vercel)
app.use("/api", router);
app.use("/", router);

app.use((req, res) => {
  res.status(404).json({ mensagem: `Rota ${req.method} ${req.path} não existe.` });
});

// Tratador central de erros
// eslint-disable-next-line no-unused-vars
app.use((erro, req, res, next) => {
  if (erro instanceof ErroValidacao) {
    return res.status(400).json({ mensagem: erro.message, campos: erro.campos });
  }
  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({ mensagem: "JSON inválido no corpo da requisição." });
  }
  console.error(erro);
  res.status(500).json({ mensagem: "Erro interno no servidor." });
});

module.exports = app;
