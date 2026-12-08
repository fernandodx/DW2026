const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

function resolveDbPath() {
  if (process.env.DB_PATH) {
    return process.env.DB_PATH;
  }

  if (process.env.VERCEL) {
    return path.join("/tmp", "pizzaria.sqlite");
  }

  const localDir = path.join(__dirname, "..", "data");
  try {
    fs.mkdirSync(localDir, { recursive: true });
    fs.accessSync(localDir, fs.constants.W_OK);
    return path.join(localDir, "pizzaria.sqlite");
  } catch {
    return path.join("/tmp", "pizzaria.sqlite");
  }
}

const db = new DatabaseSync(resolveDbPath());
db.exec("PRAGMA foreign_keys = ON;");

function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS pizzas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      descricao TEXT NOT NULL,
      foto TEXT NOT NULL,
      valor REAL NOT NULL,
      eh_limitado INTEGER NOT NULL DEFAULT 0,
      eh_novidade INTEGER NOT NULL DEFAULT 0,
      categoria TEXT NOT NULL DEFAULT 'Tradicional'
    );

    CREATE TABLE IF NOT EXISTS tipos_massas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL,
      acrescimo REAL NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS tamanhos_pizza (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL,
      fatias INTEGER NOT NULL,
      multiplicador REAL NOT NULL DEFAULT 1.0
    );

    CREATE TABLE IF NOT EXISTS opcionais (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo TEXT NOT NULL,
      nome TEXT NOT NULL,
      descricao TEXT NOT NULL DEFAULT '',
      valor REAL NOT NULL,
      eh_novidade INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS status_pedido (
      id INTEGER PRIMARY KEY,
      descricao TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      pizza_json TEXT NOT NULL,
      massa_json TEXT NOT NULL,
      tamanho_json TEXT NOT NULL,
      bordas_json TEXT NOT NULL DEFAULT '[]',
      bebidas_json TEXT NOT NULL DEFAULT '[]',
      observacoes TEXT NOT NULL DEFAULT '',
      valor_total REAL NOT NULL DEFAULT 0,
      status_id INTEGER NOT NULL DEFAULT 1,
      criado_em TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (status_id) REFERENCES status_pedido(id)
    );
  `);

  seedInitialData();
}

function seedInitialData() {
  const pizzaCount = db.prepare("SELECT COUNT(*) AS total FROM pizzas").get().total;
  if (pizzaCount === 0) {
    const insertPizza = db.prepare(`
      INSERT INTO pizzas (nome, descricao, foto, valor, eh_limitado, eh_novidade, categoria)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const pizzas = [
      [
        "Trufada de Cogumelos & Parma",
        "Edição sazonal: massa de longa fermentação, creme de trufas negras, mix de cogumelos assados no forno a lenha, presunto de Parma, rúcula fresca e lascas de parmesão.",
        "/img/pizza-trufada.jpg",
        74.9,
        1,
        1,
        "Edição Limitada",
      ],
      [
        "Burrata Fresca & Pesto",
        "Edição sazonal: molho de tomate San Marzano, burrata inteira cremosa no centro, tomatinhos cereja confitados e pesto artesanal de manjericão.",
        "/img/pizza-burrata.jpg",
        72.9,
        1,
        1,
        "Edição Limitada",
      ],
      [
        "Margherita Clássica",
        "Molho de tomate italiano artesanal, mozzarella de búfala fresca, folhas de manjericão colhidas na hora e fio de azeite extravirgem.",
        "/img/pizza-margherita.jpg",
        52.0,
        0,
        0,
        "Tradicional",
      ],
      [
        "Calabresa Artesanal",
        "Molho de tomate da casa, mozzarella derretida, calabresa defumada fatiada, anéis de cebola roxa caramelizada, azeitonas pretas e orégano.",
        "/img/pizza-calabresa.jpg",
        54.0,
        0,
        0,
        "Tradicional",
      ],
      [
        "Quatro Queijos Nobres",
        "Combinação cremosa de mozzarella especial, gorgonzola, provolone defumado, parmesão maturado e toque de Catupiry original.",
        "/img/pizza-quatro-queijos.jpg",
        59.0,
        0,
        1,
        "Especial",
      ],
      [
        "Pepperoni Crocante",
        "Molho de tomate temperado, camada generosa de mozzarella gratinada e fatias crocantes de pepperoni levemente picante.",
        "/img/pizza-pepperoni.jpg",
        62.0,
        0,
        1,
        "Especial",
      ],
    ];

    for (const pizza of pizzas) {
      insertPizza.run(...pizza);
    }
  }

  const massaCount = db.prepare("SELECT COUNT(*) AS total FROM tipos_massas").get().total;
  if (massaCount === 0) {
    const insertMassa = db.prepare(
      "INSERT INTO tipos_massas (descricao, acrescimo) VALUES (?, ?)"
    );
    const massas = [
      ["Tradicional Italiana", 0],
      ["Fina e Crocante", 0],
      ["Massa Pan (Alta e Macia)", 5],
      ["Fermentação Natural 48h", 6],
      ["Massa Integral", 4],
    ];
    for (const massa of massas) {
      insertMassa.run(...massa);
    }
  }

  const tamanhoCount = db.prepare("SELECT COUNT(*) AS total FROM tamanhos_pizza").get().total;
  if (tamanhoCount === 0) {
    const insertTamanho = db.prepare(
      "INSERT INTO tamanhos_pizza (descricao, fatias, multiplicador) VALUES (?, ?, ?)"
    );
    const tamanhos = [
      ["Broto (4 fatias)", 4, 0.75],
      ["Média (6 fatias)", 6, 0.9],
      ["Grande (8 fatias)", 8, 1.0],
      ["Família (12 fatias)", 12, 1.3],
    ];
    for (const tamanho of tamanhos) {
      insertTamanho.run(...tamanho);
    }
  }

  const opcionaisCount = db.prepare("SELECT COUNT(*) AS total FROM opcionais").get().total;
  if (opcionaisCount === 0) {
    const insertOpcional = db.prepare(
      "INSERT INTO opcionais (tipo, nome, descricao, valor, eh_novidade) VALUES (?, ?, ?, ?, ?)"
    );
    const opcionais = [
      [
        "borda",
        "Borda Recheada de Catupiry",
        "Borda assada e recheada com requeijão Catupiry original",
        12,
        0,
      ],
      [
        "borda",
        "Borda de Cheddar Cremoso",
        "Borda generosa com cheddar cremoso derretido",
        11,
        0,
      ],
      [
        "borda",
        "Borda de Cream Cheese",
        "Borda suave e cremosa com cream cheese",
        13,
        1,
      ],
      [
        "borda",
        "Borda Doce de Chocolate",
        "Borda recheada com chocolate ao leite derretido",
        14,
        1,
      ],
      [
        "borda",
        "Azeite Trufado & Orégano",
        "Finalização aromática especial do chef",
        6,
        1,
      ],
      ["bebida", "Coca-Cola 2L", "Garrafa 2 litros gelada", 14, 0],
      ["bebida", "Guaraná Antarctica 2L", "Garrafa 2 litros gelada", 12, 0],
      ["bebida", "Coca-Cola Zero Lata 350ml", "Lata 350ml sem açúcar", 7, 0],
      ["bebida", "Suco de Uva Integral 500ml", "Suco 100% natural sem conservantes", 11, 1],
      ["bebida", "Água Mineral com Gás 500ml", "Garrafa 500ml", 5, 0],
      ["bebida", "Cerveja Artesanal IPA 350ml", "Long neck / lata artesanal gelada", 16, 1],
    ];
    for (const op of opcionais) {
      insertOpcional.run(...op);
    }
  }

  const statusCount = db.prepare("SELECT COUNT(*) AS total FROM status_pedido").get().total;
  if (statusCount === 0) {
    const insertStatus = db.prepare(
      "INSERT INTO status_pedido (id, descricao) VALUES (?, ?)"
    );
    const statuses = [
      [1, "Pedido realizado"],
      [2, "Em espera"],
      [3, "Preparando massa"],
      [4, "No forno a lenha"],
      [5, "Saiu para entrega"],
      [6, "Entregue"],
    ];
    for (const st of statuses) {
      insertStatus.run(...st);
    }
  }

  const pedidosCount = db.prepare("SELECT COUNT(*) AS total FROM pedidos").get().total;
  if (pedidosCount === 0) {
    const insertPedido = db.prepare(`
      INSERT INTO pedidos (nome, pizza_json, massa_json, tamanho_json, bordas_json, bebidas_json, observacoes, valor_total, status_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertPedido.run(
      "Sarah Monteiro",
      JSON.stringify({
        id: 1,
        nome: "Trufada de Cogumelos & Parma",
        foto: "/img/pizza-trufada.jpg",
        valor: 74.9,
        eh_limitado: true,
      }),
      JSON.stringify({ id: 4, descricao: "Fermentação Natural 48h", acrescimo: 6 }),
      JSON.stringify({ id: 3, descricao: "Grande (8 fatias)", fatias: 8, multiplicador: 1 }),
      JSON.stringify([{ id: 1, nome: "Borda Recheada de Catupiry", valor: 12 }]),
      JSON.stringify([{ id: 9, nome: "Suco de Uva Integral 500ml", valor: 11 }]),
      "Caprichar na rúcula fresca",
      103.9,
      4
    );

    insertPedido.run(
      "Fernando",
      JSON.stringify({
        id: 4,
        nome: "Calabresa Artesanal",
        foto: "/img/pizza-calabresa.jpg",
        valor: 54.0,
        eh_limitado: false,
      }),
      JSON.stringify({ id: 1, descricao: "Tradicional Italiana", acrescimo: 0 }),
      JSON.stringify({ id: 3, descricao: "Grande (8 fatias)", fatias: 8, multiplicador: 1 }),
      JSON.stringify([]),
      JSON.stringify([{ id: 6, nome: "Coca-Cola 2L", valor: 14 }]),
      "Sem cebola, por favor",
      68.0,
      5
    );
  }
}

initializeDatabase();

module.exports = { db };
