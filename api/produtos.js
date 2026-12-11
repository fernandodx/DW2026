const fs = require("fs");
const path = require("path");

function sendJson(response, status, data) {
  response.status(status).setHeader("Content-Type", "application/json");
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, PATCH, OPTIONS");
  response.end(JSON.stringify(data));
}

module.exports = function handler(request, response) {
  if (request.method === "OPTIONS") {
    return sendJson(response, 204, {});
  }
  if (request.method !== "GET") {
    return sendJson(response, 405, { error: "Metodo nao permitido." });
  }

  try {
    const databasePath = path.join(process.cwd(), "banco_mock", "db.json");
    const database = JSON.parse(fs.readFileSync(databasePath, "utf8"));
    return sendJson(response, 200, database.produtos);
  } catch (error) {
    return sendJson(response, 500, { error: "Nao foi possivel carregar os produtos." });
  }
};
