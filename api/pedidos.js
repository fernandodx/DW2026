const store = require("./pedidos-store");

function sendJson(response, status, data) {
  response.status(status).setHeader("Content-Type", "application/json");
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  response.end(JSON.stringify(data));
}

module.exports = function handler(request, response) {
  if (request.method === "OPTIONS") return sendJson(response, 204, {});

  if (request.method === "GET") {
    return sendJson(response, 200, [...store.pedidos].sort((a, b) => b.id - a.id));
  }

  if (request.method === "POST") {
    const { cliente, produtos, quantidade, valorTotal, data, status } = request.body || {};
    if (!cliente || !Array.isArray(produtos) || !produtos.length || !quantidade || !valorTotal || !data || !status) {
      return sendJson(response, 400, { error: "Campos obrigatorios invalidos." });
    }

    const pedido = {
      id: store.nextId++,
      cliente,
      produtos,
      quantidade,
      valorTotal,
      data,
      status,
    };
    store.pedidos.push(pedido);
    return sendJson(response, 201, pedido);
  }

  return sendJson(response, 405, { error: "Metodo nao permitido." });
};
