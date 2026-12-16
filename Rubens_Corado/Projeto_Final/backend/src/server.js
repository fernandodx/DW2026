const app = require("./app");
const { ARQUIVO } = require("./repositorio");

const porta = process.env.PORT || 3000;
app.listen(porta, () => {
  console.log(`Sakura Sushi API rodando em http://localhost:${porta}`);
  console.log(`Banco de dados: ${ARQUIVO}`);
});
