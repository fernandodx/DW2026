const express = require("express");
const { lerBanco } = require("../storage");
const { HttpError } = require("../validators");

const router = express.Router();

router.get("/menu", (req, res) => {
  const db = lerBanco();
  const tipo = req.query.tipo;
  if (tipo === "limitado" || tipo === "donuts") {
    return res.json(db.menu[tipo] || []);
  }
  return res.json(db.menu);
});

router.get("/menu/:id", (req, res, next) => {
  const id = Number(req.params.id);
  const db = lerBanco();
  const todos = [...(db.menu?.limitado || []), ...(db.menu?.donuts || [])];
  const item = todos.find((d) => Number(d.id) === id);
  if (!item) return next(new HttpError(404, "Donut não encontrado."));
  return res.json(item);
});

router.get("/embalagens", (_req, res) => {
  const db = lerBanco();
  return res.json(db.embalagens || []);
});

router.get("/opcionais", (_req, res) => {
  const db = lerBanco();
  return res.json(db.opcionais || { adicionais: [], bebidas: [] });
});

router.get("/status_pedido", (_req, res) => {
  const db = lerBanco();
  return res.json(db.status_pedido || []);
});

module.exports = router;
