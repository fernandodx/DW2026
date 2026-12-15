// Servidor do json-server pronto para ser publicado (Render, Railway etc.).
// Usa a porta da variável PORT que a hospedagem fornece.
// Local: npm run mock   ->  http://localhost:3000
const jsonServer = require("json-server");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "banco_mock", "db.json"));
const middlewares = jsonServer.defaults(); // inclui CORS e logger

server.use(middlewares);
server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`json-server da Roxo Açaí rodando na porta ${PORT}`);
});
