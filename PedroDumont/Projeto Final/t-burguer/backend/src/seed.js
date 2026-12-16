require("dotenv").config();

const fs = require("fs");
const path = require("path");
const connectDB = require("./db");
const Carro = require("./models/Carro");
const TipoMotor = require("./models/TipoMotor");
const TipoCambio = require("./models/TipoCambio");

async function seed() {
  await connectDB();

  const dbJsonPath = path.join(__dirname, "..", "..", "banco_mock", "db.json");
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

  console.log("Seed concluído com sucesso.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Erro ao rodar o seed:", err.message);
  process.exit(1);
});
