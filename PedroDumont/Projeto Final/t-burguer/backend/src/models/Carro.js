const mongoose = require("mongoose");

const carroSchema = new mongoose.Schema({
  id: Number,
  nome: String,
  foto: String,
  descricao: String,
  valor: Number,
  eh_novidade: Boolean,
  limitado: { type: Boolean, default: false },
});

module.exports = mongoose.model("Carro", carroSchema);
