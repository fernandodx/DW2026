const express = require("express");
const Carro = require("../models/Carro");

const router = express.Router();

router.get("/", async (req, res) => {
  const cars = await Carro.find({ limitado: false }).lean();
  const limitado = await Carro.find({ limitado: true }).lean();
  res.json({ cars, limitado });
});

module.exports = router;
