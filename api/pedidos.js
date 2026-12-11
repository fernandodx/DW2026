const { readPedidos, writePedidos } = require("./pedidos-store");

function sendJson(response, status, data) {
  response.status(status).setHeader("Content-Type", "application/json");
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  response.end(JSON.stringify(data));
}

module.exports = async function handler(request, response) {
  if (request.method === "OPTIONS") return sendJson(response, 204, {});

  if (request.method === "GET") {
    try {
      const pedidos = await readPedidos();
      return sendJson(response, 200, [...pedidos].sort((a, b) => b.id - a.id));
    } catch (error) {
      return sendJson(response, 500, { error: "Nao foi possivel consultar pedidos." });
    }
  }

  if (request.method === "POST") {
    const { cliente, produtos, quantidade, valorTotal, data, status } = request.body || {};
    if (!cliente || !Array.isArray(produtos) || !produtos.length || !quantidade || !valorTotal || !data || !status) {
      return sendJson(response, 400, { error: "Campos obrigatorios invalidos." });
    }

    const pedidos = await readPedidos();
    const pedido = {
      id: pedidos.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1,
      cliente,
      produtos,
      quantidade,
      valorTotal,
      data,
      status,
    };
    try {
      pedidos.push(pedido);
      await writePedidos(pedidos);
      return sendJson(response, 201, pedido);
    } catch (error) {
      return sendJson(response, 500, { error: "Nao foi possivel salvar o pedido." });
    }
  }

  return sendJson(response, 405, { error: "Metodo nao permitido." });
};
