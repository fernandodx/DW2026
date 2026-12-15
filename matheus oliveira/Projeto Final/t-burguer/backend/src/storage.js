const fs = require("fs");
const os = require("os");
const path = require("path");
const seedData = require("../data/seed.json");

const DATA_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), "tdonuts-store.json")
  : path.join(__dirname, "..", "data", "store.json");

let writeQueue = Promise.resolve();

function garantirArquivo() {
  if (!fs.existsSync(DATA_PATH)) {
    fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
    fs.writeFileSync(DATA_PATH, JSON.stringify(seedData, null, 2), "utf-8");
  }
}

/**
 * Lê o estado completo do banco JSON (inicializa a partir de seed.json na primeira execução).
 */
function lerBanco() {
  garantirArquivo();
  const bruto = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(bruto);
}

/**
 * Persiste alterações de forma sequencial e atômica para evitar corrupção em requisições simultâneas.
 */
function atualizarBanco(mutador) {
  const operacao = writeQueue.then(() => {
    const db = lerBanco();
    const resultado = mutador(db);
    const tempPath = `${DATA_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(db, null, 2), "utf-8");
    fs.renameSync(tempPath, DATA_PATH);
    return resultado;
  });
  // Mantém a fila saudável mesmo se a operação anterior falhar por erro de validação
  writeQueue = operacao.catch(() => {});
  return operacao;
}

module.exports = { lerBanco, atualizarBanco };
