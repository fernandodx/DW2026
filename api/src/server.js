require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { createApp } = require("./app");

const required = ["DATABASE_URL", "JWT_SECRET"];
const missing = required.filter((name) => !process.env[name]);
if (missing.length) {
  throw new Error(`Variáveis de ambiente obrigatórias ausentes: ${missing.join(", ")}`);
}
if (process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET deve conter pelo menos 32 caracteres.");
}

const prisma = new PrismaClient();
const app = createApp({
  prisma,
  jwtSecret: process.env.JWT_SECRET,
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:8080",
});
const port = Number(process.env.PORT) || 3001;

const server = app.listen(port, "0.0.0.0", () => {
  console.log(`TechStore API disponível na porta ${port}`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
