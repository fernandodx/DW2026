// API mock com json-server, publicada como função serverless no Vercel.
// Rotas: /api/menu, /api/opcionais, /api/tipos_entrega, /api/status_pedido, /api/pedidos
//
// Observação: o Vercel não permite gravar em arquivos, então o banco (banco_mock/db.json)
// é carregado em memória. Pedidos criados/alterados/excluídos funcionam normalmente,
// mas podem voltar ao estado inicial quando a função reinicia (comportamento esperado de um mock).
const fs = require("fs");
const path = require("path");
const jsonServer = require("json-server");

const dbPath = path.join(process.cwd(), "banco_mock", "db.json");
const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

const server = jsonServer.create();
const router = jsonServer.router(db);

server.use(jsonServer.defaults({ logger: false, noGzip: true }));
// Remove o prefixo /api para o json-server encontrar os recursos
server.use(jsonServer.rewriter({ "/api/*": "/$1" }));
server.use(router);

module.exports = server;
