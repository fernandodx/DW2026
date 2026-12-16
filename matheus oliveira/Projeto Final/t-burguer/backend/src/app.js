const express = require("express");
const cors = require("cors");
const catalogoRouter = require("./routes/catalogo");
const pedidosRouter = require("./routes/pedidos");
const { HttpError } = require("./validators");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({
    servico: "T-Donuts API",
    status: "online",
    endpoints: [
      "GET /health",
      "GET /menu",
      "GET /menu/:id",
      "GET /embalagens",
      "GET /opcionais",
      "GET /status_pedido",
      "GET /pedidos",
      "POST /pedidos",
      "PATCH /pedidos/:id",
      "DELETE /pedidos/:id",
    ],
  });
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.use("/", catalogoRouter);
app.use("/pedidos", pedidosRouter);

app.use((req, _res, next) => {
  next(new HttpError(404, `Rota não encontrada: ${req.method} ${req.originalUrl}`));
});

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ erro: "JSON inválido no corpo da requisição." });
  }
  const status = err instanceof HttpError ? err.status : 500;
  const mensagem = status >= 500 ? "Erro interno no servidor." : err.message;
  if (status >= 500) console.error(err);
  return res.status(status).json({ erro: mensagem });
});

module.exports = app;
