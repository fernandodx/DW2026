require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const path = require("path");
const data = require(path.join(__dirname, "..", "..", "banco_mock", "db.json"));

const prisma = new PrismaClient();

async function seed() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@techstore.local").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || adminPassword.length < 12) {
    throw new Error("Defina ADMIN_PASSWORD com pelo menos 12 caracteres para criar o administrador.");
  }

  const categories = new Map();
  for (const category of data.categories) {
    const saved = await prisma.category.upsert({
      where: { name: category.name },
      update: {},
      create: { name: category.name },
    });
    categories.set(category.id, saved.id);
  }

  for (const product of data.products) {
    const categoryId = categories.get(product.categoryId);
    await prisma.product.upsert({
      where: { name: product.name },
      update: {},
      create: {
        name: product.name,
        categoryId,
        description: product.description,
        image: product.image,
        price: product.price,
        oldPrice: product.oldPrice,
        stock: product.stock,
        limited: product.limited,
        isNew: product.isNew,
      },
    });
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: "Administrador TechStore", passwordHash, role: "ADMIN" },
    create: {
      name: "Administrador TechStore",
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log(`Dados iniciais carregados. Administrador: ${adminEmail}`);
}

seed()
  .catch((error) => {
    console.error("Falha ao carregar dados iniciais:", error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
