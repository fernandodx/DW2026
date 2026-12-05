require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/db");

const carrosRouter = require("./src/routes/carros");
const tiposMotorRouter = require("./src/routes/tiposMotor");
const tiposCambioRouter = require("./src/routes/tiposCambio");
const pedidosRouter = require("./src/routes/pedidos");
const seedRouter = require("./src/routes/seed");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/carros", carrosRouter);
app.use("/tipos_motor", tiposMotorRouter);
app.use("/tipos_cambio", tiposCambioRouter);
app.use("/pedidos", pedidosRouter);
app.use("/admin/seed", seedRouter);

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erro ao conectar no MongoDB:", err.message);
    process.exit(1);
  });
