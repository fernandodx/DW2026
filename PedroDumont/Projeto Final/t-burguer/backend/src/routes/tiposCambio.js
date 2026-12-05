const express = require("express");
const TipoCambio = require("../models/TipoCambio");

const router = express.Router();

router.get("/", async (req, res) => {
  const tipos = await TipoCambio.find().lean();
  res.json(tipos);
});

module.exports = router;
