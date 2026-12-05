const mongoose = require("mongoose");

const pedidoSchema = new mongoose.Schema(
  {
    nome: String,
    car: Object,
    tipoMotor: Object,
    tipoCambio: Object,
    opcionais: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pedido", pedidoSchema);
