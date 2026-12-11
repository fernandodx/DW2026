const { readPedidos, writePedidos } = require("../pedidos-store");

function sendJson(response, status, data) {
  response.status(status).setHeader("Content-Type", "application/json");
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, PUT, PATCH, DELETE, OPTIONS");
  response.end(JSON.stringify(data));
}

module.exports = async function handler(request, response) {
  if (request.method === "OPTIONS") return sendJson(response, 204, {});

  const id = Number(request.query.id);
  const pedidos = await readPedidos();
  const index = pedidos.findIndex((pedido) => pedido.id === id);
  if (index < 0) return sendJson(response, 404, { error: "Pedido nao encontrado." });

  if (request.method === "PATCH") {
    if (!request.body || !request.body.status) {
      return sendJson(response, 400, { error: "Status obrigatorio." });
    }
    pedidos[index].status = request.body.status;
    await writePedidos(pedidos);
    return sendJson(response, 200, pedidos[index]);
  }

  if (request.method === "PUT") {
    const pedido = request.body || {};
    if (!pedido.cliente || !Array.isArray(pedido.produtos) || !pedido.quantidade || !pedido.valorTotal || !pedido.data || !pedido.status) {
      return sendJson(response, 400, { error: "Campos obrigatorios invalidos." });
    }
    pedidos[index] = { ...pedido, id };
    await writePedidos(pedidos);
    return sendJson(response, 200, pedidos[index]);
  }

  if (request.method === "DELETE") {
    const removed = pedidos.splice(index, 1)[0];
    await writePedidos(pedidos);
    return sendJson(response, 200, removed);
  }

  return sendJson(response, 405, { error: "Metodo nao permitido." });
};
