/**
 * Servidor da API mock (json-server).
 *
 * - Local / Render / Railway: `node banco_mock/server.js` (usa a variável PORT, padrão 3000)
 * - Vercel: api/index.js reexporta este app como Serverless Function.
 *
 * Na Vercel o disco é somente-leitura (exceto /tmp), então o db.json é copiado
 * para /tmp na primeira execução. Os dados gravados duram enquanto a instância
 * estiver "quente" e voltam ao estado inicial nos cold starts (ok para um mock).
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const jsonServer = require("json-server");

const origem = path.join(__dirname, "db.json");
const naVercel = Boolean(process.env.VERCEL);

let arquivoDb = origem;
if (naVercel) {
  arquivoDb = path.join(os.tmpdir(), "db.json");
  if (!fs.existsSync(arquivoDb)) fs.copyFileSync(origem, arquivoDb);
}

const app = jsonServer.create();
const router = jsonServer.router(arquivoDb);
const middlewares = jsonServer.defaults({ noGzip: false }); // já inclui CORS

app.use(middlewares);
app.use(router);

if (require.main === module) {
  const porta = process.env.PORT || 3000;
  app.listen(porta, () => console.log(`API mock T-Donuts em http://localhost:${porta}`));
}

module.exports = app;
