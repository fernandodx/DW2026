const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const databasePath = path.join(__dirname, "techstore.sqlite");
const seedPath = path.join(__dirname, "..", "banco_mock", "db.json");
const database = new sqlite3.Database(databasePath);
const seed = JSON.parse(fs.readFileSync(seedPath, "utf8"));

database.serialize(() => {
  database.run("PRAGMA foreign_keys = ON");
  database.run(`CREATE TABLE IF NOT EXISTS produtos (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL,
    descricao TEXT NOT NULL,
    preco REAL NOT NULL,
    categoria TEXT NOT NULL,
    imagem TEXT NOT NULL,
    estoque INTEGER NOT NULL DEFAULT 0,
    promocao INTEGER NOT NULL DEFAULT 0,
    tipo TEXT
  )`);
  database.run(`CREATE TABLE IF NOT EXISTS pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT NOT NULL,
    produtos TEXT NOT NULL,
    quantidade INTEGER NOT NULL,
    valorTotal REAL NOT NULL,
    data TEXT NOT NULL,
    status TEXT NOT NULL
  )`);

  database.run("DELETE FROM produtos");
  const insertProduct = database.prepare(`INSERT INTO produtos
    (id, nome, descricao, preco, categoria, imagem, estoque, promocao, tipo)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  seed.produtos.forEach((product) => {
    insertProduct.run(
      product.id,
      product.nome,
      product.descricao,
      product.preco,
      product.categoria,
      product.imagem,
      product.estoque,
      product.promocao ? 1 : 0,
      product.tipo || null
    );
  });
  insertProduct.finalize();

  database.run("DELETE FROM pedidos");
  database.close((error) => {
    if (error) throw error;
    console.log(`Banco SQLite criado em ${databasePath}`);
  });
});
