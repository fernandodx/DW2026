const express = require("express");
const TipoMotor = require("../models/TipoMotor");

const router = express.Router();

router.get("/", async (req, res) => {
  const tipos = await TipoMotor.find().lean();
  res.json(tipos);
});

module.exports = router;
