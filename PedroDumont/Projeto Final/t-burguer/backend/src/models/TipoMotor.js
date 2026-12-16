const mongoose = require("mongoose");

const tipoMotorSchema = new mongoose.Schema({
  id: Number,
  descricao: String,
});

module.exports = mongoose.model("TipoMotor", tipoMotorSchema);
