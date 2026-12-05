const mongoose = require("mongoose");

const tipoCambioSchema = new mongoose.Schema({
  id: Number,
  descricao: String,
});

module.exports = mongoose.model("TipoCambio", tipoCambioSchema);
