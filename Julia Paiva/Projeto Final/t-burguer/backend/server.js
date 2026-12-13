const fs = require("fs");
const http = require("http");
const path = require("path");

const seedDatabasePath = path.join(__dirname, "..", "banco_mock", "db.json");
const databasePath = process.env.DATABASE_PATH || seedDatabasePath;
const port = Number(process.env.PORT) || 3000;
const maxBodySize = 1024 * 1024;
if (!fs.existsSync(databasePath)) {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });
  fs.copyFileSync(seedDatabasePath, databasePath);
}
const database = JSON.parse(fs.readFileSync(databasePath, "utf8"));

function send(response, status, payload) {
  response.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(payload === undefined ? "" : JSON.stringify(payload));
}

function persistDatabase() {
  fs.writeFileSync(databasePath, `${JSON.stringify(database, null, 2)}\n`);
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let bodySize = 0;
    let bodyTooLarge = false;
    request.on("data", (chunk) => {
      bodySize += chunk.length;
      if (bodySize > maxBodySize && !bodyTooLarge) {
        bodyTooLarge = true;
        reject(
          Object.assign(
            new Error("O corpo da requisição excede o limite permitido."),
            { status: 413 },
          ),
        );
        return;
      }
      if (!bodyTooLarge) chunks.push(chunk);
    });
    request.on("end", () => {
      if (bodyTooLarge) return;
      const body = Buffer.concat(chunks).toString("utf8");
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(
          Object.assign(
            new Error("O corpo da requisição deve ser um JSON válido."),
            { status: 400 },
          ),
        );
      }
    });
    request.on("error", reject);
  });
}

function findById(items, id) {
  return items.find((item) => item.id === Number(id));
}

function findPizza(id) {
  return [...database.menu.limitado, ...database.menu.pizzas].find(
    (pizza) => pizza.id === Number(id),
  );
}

function findOptionals(items, ids) {
  if (!Array.isArray(ids)) {
    return null;
  }
  const selected = ids.map((id) => findById(items, id));
  return selected.some((item) => !item) ? null : selected;
}

async function handleRequest(request, response) {
  if (request.method === "OPTIONS") {
    send(response, 204);
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host}`);
  const route = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method === "GET") {
    const resources = {
      "/": { name: "Forno da Vila API", status: "online" },
      "/menu": database.menu,
      "/opcionais": database.opcionais,
      "/tamanhos": database.tamanhos,
      "/bordas": database.bordas,
      "/status_pedido": database.status_pedido,
      "/pedidos": database.pedidos,
    };
    if (Object.prototype.hasOwnProperty.call(resources, route)) {
      send(response, 200, resources[route]);
      return;
    }
  }

  if (route === "/pedidos" && request.method === "POST") {
    const body = await readBody(request);
    const nome = typeof body.nome === "string" ? body.nome.trim() : "";
    const pizza = findPizza(body.pizzaId);
    const tamanho = findById(database.tamanhos, body.tamanhoId);
    const borda = findById(database.bordas, body.bordaId);
    const complemento = findOptionals(
      database.opcionais.complemento,
      body.complementoIds || [],
    );
    const bebidas = findOptionals(
      database.opcionais.bebidas,
      body.bebidasIds || [],
    );

    if (!nome || !pizza || !tamanho || !borda || !complemento || !bebidas) {
      send(response, 400, {
        message:
          "Informe um nome, uma pizza, um tamanho e uma borda válidos. Confira também os adicionais selecionados.",
      });
      return;
    }

    const opcionaisTotal = [...complemento, ...bebidas].reduce(
      (total, item) => total + Number(item.valor),
      0,
    );
    const pedido = {
      id:
        database.pedidos.reduce(
          (maiorId, item) => Math.max(maiorId, Number(item.id) || 0),
          0,
        ) + 1,
      nome,
      pizza,
      tamanho,
      borda,
      complemento,
      bebidas,
      total:
        Number(pizza.valor) +
        Number(tamanho.acrescimo) +
        Number(borda.valor) +
        opcionaisTotal,
      statusId: 1,
    };
    database.pedidos.push(pedido);
    persistDatabase();
    send(response, 201, pedido);
    return;
  }

  const pedidoRoute = route.match(/^\/pedidos\/(\d+)$/);
  if (pedidoRoute && request.method === "PATCH") {
    const pedido = findById(database.pedidos, pedidoRoute[1]);
    if (!pedido) {
      send(response, 404, { message: "Pedido não encontrado." });
      return;
    }
    const body = await readBody(request);
    if (!findById(database.status_pedido, body.statusId)) {
      send(response, 400, { message: "Selecione um status válido." });
      return;
    }
    pedido.statusId = Number(body.statusId);
    persistDatabase();
    send(response, 200, pedido);
    return;
  }

  if (pedidoRoute && request.method === "DELETE") {
    const pedidoIndex = database.pedidos.findIndex(
      (pedido) => pedido.id === Number(pedidoRoute[1]),
    );
    if (pedidoIndex === -1) {
      send(response, 404, { message: "Pedido não encontrado." });
      return;
    }
    database.pedidos.splice(pedidoIndex, 1);
    persistDatabase();
    send(response, 204);
    return;
  }

  send(response, 404, { message: "Rota não encontrada." });
}

const server = http.createServer((request, response) => {
  handleRequest(request, response).catch((error) => {
    if (!response.headersSent) {
      send(response, error.status || 500, {
        message: error.message,
      });
    } else {
      response.destroy(error);
    }
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Forno da Vila API disponível na porta ${port}.`);
});
