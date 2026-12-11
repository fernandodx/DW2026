const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const swaggerUi = require("swagger-ui-express");
const { AppError } = require("./errors");
const { authenticate, requireAdmin } = require("./middleware/auth");
const {
  parse,
  registerSchema,
  loginSchema,
  categorySchema,
  productSchema,
  productUpdateSchema,
  orderCreateSchema,
  orderUpdateSchema,
} = require("./validation");
const openapi = require("./openapi");

const ORDER_STATUSES = ["Recebido", "Em separação", "Enviado", "Entregue"];

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function readId(value) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) {
    throw new AppError(400, "INVALID_ID", "Identificador inválido.");
  }
  return value;
}

function productResponse(product) {
  return {
    ...product,
    price: Number(product.price),
    oldPrice: product.oldPrice === null ? null : Number(product.oldPrice),
    categoryName: product.category.name,
  };
}

function orderResponse(order) {
  return {
    ...order,
    unitPrice: Number(order.unitPrice),
    total: Number(order.total),
  };
}

function createApp({ prisma, jwtSecret, frontendUrl = "http://localhost:8080" }) {
  if (!prisma || !jwtSecret) {
    throw new Error("A instância do Prisma e o segredo JWT são obrigatórios.");
  }

  const app = express();
  const allowedOrigins = frontendUrl.split(",").map((origin) => origin.trim());
  const corsOrigin =
    allowedOrigins.includes("*")
      ? true
      : (origin, callback) => {
          callback(null, allowedOrigins.includes(origin));
        };
  const auth = authenticate(jwtSecret);
  const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) =>
      res.status(429).json({
        error: {
          code: "RATE_LIMITED",
          message: "Muitas tentativas. Aguarde antes de tentar novamente.",
        },
      }),
  });

  app.use(helmet());
  app.use(cors({ origin: corsOrigin }));
  app.use(express.json({ limit: "32kb" }));

  app.get("/api/health", (req, res) => res.json({ status: "ok" }));
  app.get("/api/docs.json", (req, res) => res.json(openapi));
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapi));

  app.post(
    "/api/auth/register",
    authRateLimit,
    asyncRoute(async (req, res) => {
      const input = parse(registerSchema, req.body);
      const passwordHash = await bcrypt.hash(input.password, 12);
      const user = await prisma.user.create({
        data: { name: input.name, email: input.email, passwordHash },
      });
      const token = jwt.sign(
        { email: user.email, name: user.name, role: user.role },
        jwtSecret,
        { subject: user.id, expiresIn: "8h" }
      );
      res.status(201).json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    })
  );

  app.post(
    "/api/auth/login",
    authRateLimit,
    asyncRoute(async (req, res) => {
      const input = parse(loginSchema, req.body);
      const user = await prisma.user.findUnique({ where: { email: input.email } });
      if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
        throw new AppError(401, "INVALID_CREDENTIALS", "E-mail ou senha incorretos.");
      }

      const token = jwt.sign(
        { email: user.email, name: user.name, role: user.role },
        jwtSecret,
        { subject: user.id, expiresIn: "8h" }
      );
      res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    })
  );

  app.get("/api/auth/me", auth, (req, res) => res.json({ user: req.user }));

  app.get(
    "/api/categories",
    asyncRoute(async (req, res) => {
      res.json(await prisma.category.findMany({ orderBy: { name: "asc" } }));
    })
  );
  app.post(
    "/api/categories",
    auth,
    requireAdmin,
    asyncRoute(async (req, res) => {
      const data = parse(categorySchema, req.body);
      res.status(201).json(await prisma.category.create({ data }));
    })
  );
  app.get(
    "/api/categories/:id",
    asyncRoute(async (req, res) => {
      const category = await prisma.category.findUnique({
        where: { id: readId(req.params.id) },
        include: { products: true },
      });
      if (!category) throw new AppError(404, "NOT_FOUND", "Categoria não encontrada.");
      res.json(category);
    })
  );
  app.put(
    "/api/categories/:id",
    auth,
    requireAdmin,
    asyncRoute(async (req, res) => {
      const data = parse(categorySchema, req.body);
      res.json(
        await prisma.category.update({
          where: { id: readId(req.params.id) },
          data,
        })
      );
    })
  );
  app.delete(
    "/api/categories/:id",
    auth,
    requireAdmin,
    asyncRoute(async (req, res) => {
      await prisma.category.delete({ where: { id: readId(req.params.id) } });
      res.status(204).end();
    })
  );

  app.get(
    "/api/products",
    asyncRoute(async (req, res) => {
      const products = await prisma.product.findMany({
        include: { category: true },
        orderBy: { createdAt: "desc" },
      });
      res.json(products.map(productResponse));
    })
  );
  app.post(
    "/api/products",
    auth,
    requireAdmin,
    asyncRoute(async (req, res) => {
      const data = parse(productSchema, req.body);
      const product = await prisma.product.create({
        data: { ...data, price: String(data.price), oldPrice: data.oldPrice == null ? null : String(data.oldPrice) },
        include: { category: true },
      });
      res.status(201).json(productResponse(product));
    })
  );
  app.get(
    "/api/products/:id",
    asyncRoute(async (req, res) => {
      const product = await prisma.product.findUnique({
        where: { id: readId(req.params.id) },
        include: { category: true },
      });
      if (!product) throw new AppError(404, "NOT_FOUND", "Produto não encontrado.");
      res.json(productResponse(product));
    })
  );
  app.put(
    "/api/products/:id",
    auth,
    requireAdmin,
    asyncRoute(async (req, res) => {
      const data = parse(productUpdateSchema, req.body);
      const product = await prisma.product.update({
        where: { id: readId(req.params.id) },
        data: {
          ...data,
          ...(data.price === undefined ? {} : { price: String(data.price) }),
          ...(data.oldPrice === undefined
            ? {}
            : { oldPrice: data.oldPrice === null ? null : String(data.oldPrice) }),
        },
        include: { category: true },
      });
      res.json(productResponse(product));
    })
  );
  app.delete(
    "/api/products/:id",
    auth,
    requireAdmin,
    asyncRoute(async (req, res) => {
      await prisma.product.delete({ where: { id: readId(req.params.id) } });
      res.status(204).end();
    })
  );

  app.get(
    "/api/orders",
    auth,
    asyncRoute(async (req, res) => {
      const where = req.user.role === "ADMIN" ? {} : { userId: req.user.id };
      const orders = await prisma.order.findMany({
        where,
        orderBy: { createdAt: "desc" },
      });
      res.json(orders.map(orderResponse));
    })
  );
  app.post(
    "/api/orders",
    auth,
    asyncRoute(async (req, res) => {
      const input = parse(orderCreateSchema, req.body);
      const order = await prisma.$transaction(async (transaction) => {
        const product = await transaction.product.findUnique({
          where: { id: input.productId },
          include: { category: true },
        });
        if (!product) throw new AppError(404, "PRODUCT_NOT_FOUND", "Produto não encontrado.");
        if (product.stock < input.quantity) {
          throw new AppError(409, "INSUFFICIENT_STOCK", "Estoque insuficiente.");
        }

        const reserved = await transaction.product.updateMany({
          where: { id: product.id, stock: { gte: input.quantity } },
          data: { stock: { decrement: input.quantity } },
        });
        if (reserved.count !== 1) {
          throw new AppError(409, "INSUFFICIENT_STOCK", "Estoque insuficiente.");
        }

        return transaction.order.create({
          data: {
            userId: req.user.id,
            productId: product.id,
            customerName: req.user.name,
            email: req.user.email,
            productName: product.name,
            productImage: product.image,
            unitPrice: product.price,
            quantity: input.quantity,
            total: product.price.mul(input.quantity),
            notes: input.notes,
          },
        });
      });
      res.status(201).json(orderResponse(order));
    })
  );
  app.get(
    "/api/orders/:id",
    auth,
    asyncRoute(async (req, res) => {
      const order = await prisma.order.findUnique({ where: { id: readId(req.params.id) } });
      if (!order) throw new AppError(404, "NOT_FOUND", "Pedido não encontrado.");
      if (req.user.role !== "ADMIN" && order.userId !== req.user.id) {
        throw new AppError(403, "FORBIDDEN", "Você não pode acessar este pedido.");
      }
      res.json(orderResponse(order));
    })
  );
  app.patch(
    "/api/orders/:id",
    auth,
    requireAdmin,
    asyncRoute(async (req, res) => {
      const input = parse(orderUpdateSchema, req.body);
      const id = readId(req.params.id);
      const current = await prisma.order.findUnique({ where: { id } });
      if (!current) throw new AppError(404, "NOT_FOUND", "Pedido não encontrado.");
      const currentIndex = ORDER_STATUSES.indexOf(current.status);
      if (ORDER_STATUSES.indexOf(input.status) !== currentIndex + 1) {
        throw new AppError(409, "INVALID_STATUS_TRANSITION", "O pedido só pode avançar uma etapa por vez.");
      }
      res.json(
        orderResponse(
          await prisma.order.update({ where: { id }, data: { status: input.status } })
        )
      );
    })
  );
  app.delete(
    "/api/orders/:id",
    auth,
    asyncRoute(async (req, res) => {
      const id = readId(req.params.id);
      await prisma.$transaction(async (transaction) => {
        const order = await transaction.order.findUnique({ where: { id } });
        if (!order) throw new AppError(404, "NOT_FOUND", "Pedido não encontrado.");
        if (req.user.role !== "ADMIN" && order.userId !== req.user.id) {
          throw new AppError(403, "FORBIDDEN", "Você não pode excluir este pedido.");
        }
        if (order.status === "Recebido" && order.productId) {
          await transaction.product.update({
            where: { id: order.productId },
            data: { stock: { increment: order.quantity } },
          });
        }
        await transaction.order.delete({ where: { id } });
      });
      res.status(204).end();
    })
  );

  app.use((req, res, next) => {
    next(new AppError(404, "NOT_FOUND", "Endpoint não encontrado."));
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);

    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
      return res.status(400).json({
        error: { code: "INVALID_JSON", message: "O corpo da requisição não contém JSON válido." },
      });
    }

    if (error.name === "ZodError") {
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: error.message,
          details: error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
      });
    }

    if (error.code === "P2002") {
      return res.status(409).json({
        error: { code: "CONFLICT", message: "Já existe um registro com esses dados." },
      });
    }
    if (error.code === "P2003") {
      return res.status(409).json({
        error: { code: "RELATION_CONFLICT", message: "O registro está relacionado a outros dados." },
      });
    }
    if (error.code === "P2025") {
      return res.status(404).json({
        error: { code: "NOT_FOUND", message: "Registro não encontrado." },
      });
    }
    if (error instanceof AppError) {
      return res.status(error.status).json({
        error: { code: error.code, message: error.message },
      });
    }

    console.error("Erro não tratado na API:", error);
    return res.status(500).json({
      error: { code: "INTERNAL_ERROR", message: "Ocorreu um erro interno. Tente novamente." },
    });
  });

  return app;
}

module.exports = { createApp };
