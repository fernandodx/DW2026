const express = require("express");
const Pedido = require("../models/Pedido");

const router = express.Router();

router.get("/", async (req, res) => {
  const pedidos = await Pedido.find().sort({ createdAt: -1 }).lean();
  res.json(pedidos);
});

router.post("/", async (req, res) => {
  const pedido = await Pedido.create(req.body);
  res.status(201).json(pedido);
});

router.delete("/:id", async (req, res) => {
  await Pedido.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

module.exports = router;
