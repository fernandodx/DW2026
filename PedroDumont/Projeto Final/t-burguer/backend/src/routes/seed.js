const express = require("express");
const fs = require("fs");
const path = require("path");
const Carro = require("../models/Carro");
const TipoMotor = require("../models/TipoMotor");
const TipoCambio = require("../models/TipoCambio");

const router = express.Router();

router.post("/", async (req, res) => {
  if (!process.env.SEED_SECRET || req.query.secret !== process.env.SEED_SECRET) {
    return res.status(401).json({ error: "Não autorizado" });
  }

  try {
    const dbJsonPath = path.join(__dirname, "..", "..", "..", "banco_mock", "db.json");
    const dbJson = JSON.parse(fs.readFileSync(dbJsonPath, "utf-8"));

    await Carro.deleteMany({});
    await TipoMotor.deleteMany({});
    await TipoCambio.deleteMany({});

    const cars = dbJson.carros.cars.map((car) => ({ ...car, limitado: false }));
    const limitado = dbJson.carros.limitado.map((car) => ({
      ...car,
      limitado: true,
    }));

    await Carro.insertMany([...cars, ...limitado]);
    await TipoMotor.insertMany(dbJson.tipos_motor);
    await TipoCambio.insertMany(dbJson.tipos_cambio);

    res.json({ ok: true, message: "Seed concluído com sucesso." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
