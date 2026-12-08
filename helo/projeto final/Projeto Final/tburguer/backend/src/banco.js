// Camada de dados: guarda tudo num arquivo JSON (data/db.json).
// Na primeira execução copia o seed (data/seed.json) para data/db.json.
const fs = require("fs");
const path = require("path");

const PASTA = path.join(__dirname, "..", "data");
const ARQUIVO = process.env.DB_FILE || path.join(PASTA, "db.json");
const SEED = path.join(PASTA, "seed.json");

function carregar() {
  if (!fs.existsSync(ARQUIVO)) {
    fs.copyFileSync(SEED, ARQUIVO);
  }
  return JSON.parse(fs.readFileSync(ARQUIVO, "utf-8"));
}

let dados = carregar();

// Escreve em arquivo temporário e renomeia: evita corromper o JSON
// se o processo cair no meio da escrita.
function salvar() {
  const tmp = `${ARQUIVO}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(dados, null, 2));
  fs.renameSync(tmp, ARQUIVO);
}

module.exports = {
  get: () => dados,
  salvar,
};
