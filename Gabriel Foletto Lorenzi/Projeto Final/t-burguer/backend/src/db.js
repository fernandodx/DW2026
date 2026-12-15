const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const seed = require("../seed.json");

// Abre (ou cria) o banco SQLite e carrega o cardápio.
// Para os testes dá para passar ":memory:".
function abrirBanco(arquivo) {
  const db = new DatabaseSync(
    arquivo || process.env.DB_FILE || path.join(__dirname, "..", "fornly.db")
  );

  db.exec(`
    CREATE TABLE IF NOT EXISTS pizzas (
      id INTEGER PRIMARY KEY,
      nome TEXT NOT NULL,
      foto TEXT,
      descricao TEXT,
      valor REAL NOT NULL,
      categoria TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS tamanhos (
      id INTEGER PRIMARY KEY,
      descricao TEXT NOT NULL,
      detalhe TEXT,
      multiplicador REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS tipos_bordas (
      id INTEGER PRIMARY KEY,
      descricao TEXT NOT NULL,
      valor REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS adicionais (
      id INTEGER PRIMARY KEY,
      nome TEXT NOT NULL,
      descricao TEXT,
      foto TEXT,
      valor REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS bebidas (
      id INTEGER PRIMARY KEY,
      nome TEXT NOT NULL,
      descricao TEXT,
      foto TEXT,
      valor REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS status_pedido (
      id INTEGER PRIMARY KEY,
      descricao TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      itens TEXT NOT NULL,
      total REAL NOT NULL,
      status_id INTEGER NOT NULL REFERENCES status_pedido(id),
      criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  carregarCardapio(db);
  return db;
}

// Regrava o cardápio a cada inicialização, assim mudar o seed.json
// atualiza o banco sem apagar os pedidos já feitos.
function carregarCardapio(db) {
  const gravar = (sql, linhas) => {
    const stmt = db.prepare(sql);
    linhas.forEach((l) => stmt.run(...l));
  };

  db.exec("BEGIN");
  try {
    const pizzas = [...seed.menu.tradicionais, ...seed.menu.doces];
    gravar(
      "INSERT OR REPLACE INTO pizzas VALUES (?,?,?,?,?,?)",
      pizzas.map((p) => [p.id, p.nome, p.foto, p.descricao, p.valor, p.categoria])
    );
    gravar(
      "INSERT OR REPLACE INTO tamanhos VALUES (?,?,?,?)",
      seed.tamanhos.map((t) => [t.id, t.descricao, t.detalhe, t.multiplicador])
    );
    gravar(
      "INSERT OR REPLACE INTO tipos_bordas VALUES (?,?,?)",
      seed.tipos_bordas.map((b) => [b.id, b.descricao, b.valor])
    );
    for (const tabela of ["adicionais", "bebidas"]) {
      gravar(
        `INSERT OR REPLACE INTO ${tabela} VALUES (?,?,?,?,?)`,
        seed.opcionais[tabela].map((o) => [o.id, o.nome, o.descricao, o.foto, o.valor])
      );
    }
    gravar(
      "INSERT OR REPLACE INTO status_pedido VALUES (?,?)",
      seed.status_pedido.map((s) => [s.id, s.descricao])
    );
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

module.exports = { abrirBanco };
