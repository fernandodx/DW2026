const { Pool } = require("pg");

if (!process.env.DATABASE_URL) {
  console.error(
    "A variável DATABASE_URL não foi definida. Copie o arquivo .env.example para .env e preencha os dados do banco."
  );
  process.exit(1);
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Sem este tratamento, uma queda do banco derrubaria o servidor inteiro
pool.on("error", (erro) => {
  console.error(
    "Erro na conexão com o banco de dados:",
    erro.message || erro.code
  );
});

module.exports = pool;
