const { abrirBanco } = require("./db");
const { criarApp } = require("./app");

const porta = process.env.PORT || 3000;
const app = criarApp(abrirBanco());

app.listen(porta, "0.0.0.0", () => {
  console.log(`API do Fornly rodando na porta ${porta}`);
});
