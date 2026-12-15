// json-server rodando como função serverless no Vercel.
// No Vercel o disco é somente leitura, então o banco é carregado em memória:
// os pedidos criados ficam salvos enquanto a função estiver "quente" e
// voltam ao estado do db.json quando o Vercel recicla a instância.
const jsonServer = require("json-server");
const fs = require("fs");
const path = require("path");

const arquivo = path.join(__dirname, "..", "db.json");
const banco = JSON.parse(fs.readFileSync(arquivo, "utf-8"));

const server = jsonServer.create();
const router = jsonServer.router(banco);
const middlewares = jsonServer.defaults(); // inclui CORS e logger

server.use(middlewares);
// permite chamar tanto /menu quanto /api/menu
server.use(jsonServer.rewriter({ "/api/*": "/$1" }));
server.use(router);

if (require.main === module) {
  const porta = process.env.PORT || 3000;
  server.listen(porta, () => {
    console.log(`json-server rodando em http://localhost:${porta}`);
  });
}

module.exports = server;
