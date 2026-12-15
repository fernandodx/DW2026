// "Banco de dados" do backend: um arquivo JSON lido e gravado com o módulo fs.
// É simples de propósito: dá para abrir o arquivo e ver os pedidos mudando.
const fs = require("fs");
const path = require("path");

const CAMINHO_BANCO = path.join(__dirname, "dados", "db.json");

function lerBanco() {
  const conteudo = fs.readFileSync(CAMINHO_BANCO, "utf-8");
  return JSON.parse(conteudo);
}

function salvarBanco(dados) {
  fs.writeFileSync(CAMINHO_BANCO, JSON.stringify(dados, null, 2) + "\n");
}

module.exports = { lerBanco, salvarBanco };
