const express = require("express");
const { lerBanco, atualizarBanco } = require("../storage");
const { HttpError, validarNovoPedido, validarAtualizacaoPedido } = require("../validators");

const router = express.Router();

router.get("/", (req, res) => {
  const db = lerBanco();
  let pedidos = db.pedidos || [];
  if (req.query.statusId !== undefined) {
    const statusId = Number(req.query.statusId);
    pedidos = pedidos.filter((p) => Number(p.statusId) === statusId);
  }
  return res.json(pedidos);
});

router.get("/:id", (req, res, next) => {
  const id = Number(req.params.id);
  const db = lerBanco();
  const pedido = (db.pedidos || []).find((p) => Number(p.id) === id);
  if (!pedido) return next(new HttpError(404, `Pedido #${req.params.id} não encontrado.`));
  return res.json(pedido);
});

router.post("/", async (req, res, next) => {
  try {
    const novoPedido = await atualizarBanco((db) => {
      const pedido = validarNovoPedido(req.body, db);
      db.pedidos.push(pedido);
      return pedido;
    });
    return res.status(201).json(novoPedido);
  } catch (err) {
    return next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const atualizado = await atualizarBanco((db) => {
      const indice = (db.pedidos || []).findIndex((p) => Number(p.id) === id);
      if (indice === -1) {
        throw new HttpError(404, `Pedido #${req.params.id} não encontrado.`);
      }
      const alteracoes = validarAtualizacaoPedido(req.body, db);
      db.pedidos[indice] = { ...db.pedidos[indice], ...alteracoes };
      return db.pedidos[indice];
    });
    return res.json(atualizado);
  } catch (err) {
    return next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const removido = await atualizarBanco((db) => {
      const indice = (db.pedidos || []).findIndex((p) => Number(p.id) === id);
      if (indice === -1) {
        throw new HttpError(404, `Pedido #${req.params.id} não encontrado.`);
      }
      const [pedido] = db.pedidos.splice(indice, 1);
      return pedido;
    });
    return res.json({ mensagem: "Pedido removido com sucesso.", pedido: removido });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
