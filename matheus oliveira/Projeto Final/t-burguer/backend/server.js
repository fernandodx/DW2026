const app = require("./src/app");

const porta = process.env.PORT || 3000;
app.listen(porta, () => {
  console.log(`API T-Donuts rodando em http://localhost:${porta}`);
});
