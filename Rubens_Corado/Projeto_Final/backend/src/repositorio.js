// Camada de dados: lê e grava o banco em um arquivo JSON.
// As rotas nunca mexem no arquivo diretamente, só por estas funções;
// se um dia o banco virar PostgreSQL/MongoDB, só este arquivo muda.
const fs = require("fs/promises");
const path = require("path");
const os = require("os");

const SEED = path.join(__dirname, "dados", "seed.json");

// No Vercel só a pasta /tmp aceita escrita.
const ARQUIVO =
  process.env.DATA_FILE ||
  (process.env.VERCEL
    ? path.join(os.tmpdir(), "sakura-db.json")
    : path.join(__dirname, "dados", "db.json"));

let cache = null;
let filaEscrita = Promise.resolve();

async function carregar() {
  if (cache) return cache;
  try {
    cache = JSON.parse(await fs.readFile(ARQUIVO, "utf-8"));
  } catch (erro) {
    if (erro.code !== "ENOENT") throw erro;
    // primeira execução: copia os dados iniciais
    cache = JSON.parse(await fs.readFile(SEED, "utf-8"));
    await salvar();
  }
  return cache;
}

// As gravações entram numa fila para duas requisições simultâneas
// não corromperem o arquivo. Escreve num temporário e renomeia (atômico).
function salvar() {
  filaEscrita = filaEscrita.then(async () => {
    const temporario = `${ARQUIVO}.tmp`;
    await fs.mkdir(path.dirname(ARQUIVO), { recursive: true });
    await fs.writeFile(temporario, JSON.stringify(cache, null, 2));
    await fs.rename(temporario, ARQUIVO);
  });
  return filaEscrita;
}

async function catalogo() {
  const db = await carregar();
  return {
    menu: db.menu,
    opcionais: db.opcionais,
    tipos_preparo: db.tipos_preparo,
    status_pedido: db.status_pedido,
  };
}

async function listarPedidos() {
  const db = await carregar();
  return db.pedidos;
}

async function buscarPedido(id) {
  const db = await carregar();
  return db.pedidos.find((p) => p.id === id) || null;
}

async function criarPedido(dados) {
  const db = await carregar();
  const proximoId = db.pedidos.reduce((maior, p) => Math.max(maior, p.id), 0) + 1;
  const pedido = { id: proximoId, ...dados, criadoEm: new Date().toISOString() };
  db.pedidos.push(pedido);
  await salvar();
  return pedido;
}

async function atualizarPedido(id, campos) {
  const pedido = await buscarPedido(id);
  if (!pedido) return null;
  Object.assign(pedido, campos, { atualizadoEm: new Date().toISOString() });
  await salvar();
  return pedido;
}

async function removerPedido(id) {
  const db = await carregar();
  const indice = db.pedidos.findIndex((p) => p.id === id);
  if (indice === -1) return false;
  db.pedidos.splice(indice, 1);
  await salvar();
  return true;
}

// usado pelos testes
async function reiniciar() {
  cache = JSON.parse(await fs.readFile(SEED, "utf-8"));
  await salvar();
}

module.exports = {
  ARQUIVO,
  catalogo,
  listarPedidos,
  buscarPedido,
  criarPedido,
  atualizarPedido,
  removerPedido,
  reiniciar,
};
