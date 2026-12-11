require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { createApp } = require("./src/app");

const required = ["DATABASE_URL", "JWT_SECRET"];
const missing = required.filter((name) => !process.env[name]);

let prisma;
let app;

if (missing.length) {
  app = require("express")();
  app.use(require("express").json());
  app.use((_req, res) => {
    res.status(500).json({
      error: {
        code: "SERVER_CONFIG_ERROR",
        message: `Variáveis obrigatórias ausentes: ${missing.join(", ")}`,
      },
    });
  });
} else {
  prisma =
    global.techstorePrisma ||
    new PrismaClient();
  global.techstorePrisma = prisma;

  app = createApp({
    prisma,
    jwtSecret: process.env.JWT_SECRET,
    frontendUrl: process.env.FRONTEND_URL || "*",
  });
}

module.exports = app;
