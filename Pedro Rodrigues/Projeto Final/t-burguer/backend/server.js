const fs = require("fs");
const path = require("path");

// Em desenvolvimento as variáveis vêm do arquivo .env; na hospedagem, do painel
const arquivoEnv = path.join(__dirname, ".env");
if (fs.existsSync(arquivoEnv)) {
  process.loadEnvFile(arquivoEnv);
}

const express = require("express");
const cors = require("cors");
const pool = require("./db");
const rotas = require("./rotas");

const app = express();
const porta = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());
app.use(rotas);

app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

// Express 5 encaminha para cá também os erros das rotas async
app.use((erro, req, res, next) => {
  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "JSON inválido." });
  }
  if (erro.status >= 400 && erro.status < 500) {
    return res.status(erro.status).json({ erro: "Requisição inválida." });
  }
  console.error(erro);
  res.status(500).json({ erro: "Erro interno no servidor." });
});

async function iniciar() {
  try {
    const sql = fs.readFileSync(path.join(__dirname, "banco.sql"), "utf8");
    await pool.query(sql);
  } catch (erro) {
    console.error(
      "Não foi possível preparar o banco de dados:",
      erro.message || erro.code
    );
    process.exit(1);
  }
  app.listen(porta, () => {
    console.log(`API da Camisa 10 rodando na porta ${porta}`);
  });
}

iniciar();
