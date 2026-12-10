const test = require("node:test");
const assert = require("node:assert/strict");
const bcrypt = require("bcryptjs");
const request = require("supertest");
const { createApp } = require("../src/app");

const ADMIN_ID = "11111111-1111-4111-8111-111111111111";
const CUSTOMER_ID = "22222222-2222-4222-8222-222222222222";
const OTHER_ID = "33333333-3333-4333-8333-333333333333";
const PRODUCT_ID = "44444444-4444-4444-8444-444444444444";
const ORDER_ID = "55555555-5555-4555-8555-555555555555";
const CATEGORY_ID = "66666666-6666-4666-8666-666666666666";
const JWT_SECRET = "test-secret-with-more-than-thirty-two-characters";

async function setup() {
  const passwordHash = await bcrypt.hash("SenhaSegura123", 4);
  const users = [
    { id: ADMIN_ID, name: "Admin", email: "admin@example.com", role: "ADMIN", passwordHash },
    { id: CUSTOMER_ID, name: "Cliente", email: "cliente@example.com", role: "CUSTOMER", passwordHash },
  ];
  const category = { id: CATEGORY_ID, name: "Periféricos" };
  const price = {
    toString: () => "100.00",
    mul: (quantity) => 100 * quantity,
  };
  const product = {
    id: PRODUCT_ID,
    name: "Headset",
    categoryId: CATEGORY_ID,
    description: "Áudio sem fio",
    image: "https://example.com/headset.jpg",
    price,
    oldPrice: null,
    stock: 3,
    limited: false,
    isNew: false,
    category,
  };
  const orders = [
    { id: ORDER_ID, userId: CUSTOMER_ID, status: "Recebido", total: 100, quantity: 1 },
    { id: OTHER_ID, userId: OTHER_ID, status: "Recebido", total: 200, quantity: 2 },
  ];
  const prisma = {
    user: {
      findUnique: async ({ where }) => users.find((user) => user.email === where.email) || null,
      create: async ({ data }) => ({ id: OTHER_ID, role: "CUSTOMER", ...data }),
    },
    category: {
      findMany: async () => [category],
      findUnique: async () => category,
      create: async ({ data }) => ({ id: CATEGORY_ID, ...data }),
      update: async ({ data }) => ({ id: CATEGORY_ID, ...data }),
      delete: async () => category,
    },
    product: {
      findMany: async () => [product],
      findUnique: async () => product,
      create: async ({ data }) => ({ id: PRODUCT_ID, ...data, category }),
      update: async ({ data }) => ({ ...product, ...data, category }),
      updateMany: async ({ where, data }) => {
        if (product.stock < where.stock.gte) return { count: 0 };
        product.stock -= data.stock.decrement;
        return { count: 1 };
      },
      delete: async () => product,
    },
    order: {
      findMany: async ({ where }) =>
        orders.filter((order) => !where.userId || order.userId === where.userId),
      findUnique: async ({ where }) => orders.find((order) => order.id === where.id) || null,
      create: async ({ data }) => {
        const order = { id: OTHER_ID, ...data, status: "Recebido" };
        orders.push(order);
        return order;
      },
      update: async ({ where, data }) => {
        const order = orders.find((item) => item.id === where.id);
        Object.assign(order, data);
        return order;
      },
      delete: async ({ where }) => {
        const index = orders.findIndex((order) => order.id === where.id);
        return orders.splice(index, 1)[0];
      },
    },
    $transaction: async (callback) => callback(prisma),
  };
  const app = createApp({ prisma, jwtSecret: JWT_SECRET });
  const login = async (email, password = "SenhaSegura123") => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email, password });
    assert.equal(response.status, 200);
    return response.body.token;
  };
  return { app, login, product };
}

test("health endpoint reports the API as available", async () => {
  const { app } = await setup();
  const response = await request(app).get("/api/health");
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: "ok" });
});

test("Swagger UI and OpenAPI document are served", async () => {
  const { app } = await setup();
  const specification = await request(app).get("/api/docs.json");
  const swaggerPage = await request(app).get("/api/docs/");
  assert.equal(specification.status, 200);
  assert.ok(specification.body.paths["/products/{id}"].delete);
  assert.equal(swaggerPage.status, 200);
  assert.match(swaggerPage.text, /swagger-ui/);
});

test("malformed JSON receives a client error instead of an internal error", async () => {
  const { app } = await setup();
  const response = await request(app)
    .post("/api/auth/login")
    .set("Content-Type", "application/json")
    .send('{"email":');
  assert.equal(response.status, 400);
  assert.equal(response.body.error.code, "INVALID_JSON");
});

test("product catalog can be read without authentication", async () => {
  const { app } = await setup();
  const response = await request(app).get("/api/products");
  assert.equal(response.status, 200);
  assert.equal(response.body[0].categoryName, "Periféricos");
  assert.equal(response.body[0].price, 100);
});

test("login returns a JWT and never returns the password hash", async () => {
  const { app } = await setup();
  const response = await request(app)
    .post("/api/auth/login")
    .send({ email: "ADMIN@example.com", password: "SenhaSegura123" });
  assert.equal(response.status, 200);
  assert.ok(response.body.token);
  assert.equal(response.body.user.role, "ADMIN");
  assert.equal("passwordHash" in response.body.user, false);
});

test("invalid credentials are rejected with a generic response", async () => {
  const { app } = await setup();
  const response = await request(app)
    .post("/api/auth/login")
    .send({ email: "cliente@example.com", password: "incorreta" });
  assert.equal(response.status, 401);
  assert.equal(response.body.error.code, "INVALID_CREDENTIALS");
});

test("product writes require both authentication and the admin role", async () => {
  const { app, login } = await setup();
  const response = await request(app)
    .post("/api/products")
    .set("Authorization", `Bearer ${await login("cliente@example.com")}`)
    .send({});
  assert.equal(response.status, 403);
});

test("order history is scoped to the authenticated customer", async () => {
  const { app, login } = await setup();
  const response = await request(app)
    .get("/api/orders")
    .set("Authorization", `Bearer ${await login("cliente@example.com")}`);
  assert.equal(response.status, 200);
  assert.equal(response.body.length, 1);
  assert.equal(response.body[0].userId, CUSTOMER_ID);
});

test("order creation rejects invalid quantities", async () => {
  const { app, login } = await setup();
  const response = await request(app)
    .post("/api/orders")
    .set("Authorization", `Bearer ${await login("cliente@example.com")}`)
    .send({ productId: PRODUCT_ID, quantity: 0 });
  assert.equal(response.status, 400);
  assert.equal(response.body.error.code, "VALIDATION_ERROR");
});

test("order creation calculates the total from the catalog price and reserves stock", async () => {
  const { app, login, product } = await setup();
  const response = await request(app)
    .post("/api/orders")
    .set("Authorization", `Bearer ${await login("cliente@example.com")}`)
    .send({ productId: PRODUCT_ID, quantity: 2 });
  assert.equal(response.status, 201);
  assert.equal(response.body.total, 200);
  assert.equal(response.body.customerName, "Cliente");
  assert.equal(product.stock, 1);
});

test("authenticated routes reject missing bearer tokens", async () => {
  const { app } = await setup();
  const response = await request(app).get("/api/orders");
  assert.equal(response.status, 401);
  assert.equal(response.body.error.code, "UNAUTHENTICATED");
});
