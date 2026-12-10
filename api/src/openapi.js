const ORDER_STATUSES = ["Recebido", "Em separação", "Enviado", "Entregue"];

module.exports = {
  openapi: "3.0.3",
  info: {
    title: "TechStore REST API",
    version: "1.0.0",
    description:
      "API acadêmica de comércio eletrônico. O catálogo pode ser consultado publicamente. Operações administrativas exigem JWT de usuário ADMIN; pedidos exigem autenticação e são isolados por proprietário.",
    contact: { name: "Equipe TechStore" },
  },
  servers: [
    { url: "http://localhost:3001/api", description: "Ambiente local" },
  ],
  tags: [
    { name: "Autenticação", description: "Cadastro, login e identidade da sessão" },
    { name: "Categorias", description: "CRUD de categorias de produtos" },
    { name: "Produtos", description: "CRUD de produtos e consulta do catálogo" },
    { name: "Pedidos", description: "Pedidos do usuário autenticado e gestão administrativa" },
    { name: "Sistema", description: "Disponibilidade da API" },
  ],
  paths: {
    "/health": {
      get: {
        tags: ["Sistema"],
        summary: "Verificar disponibilidade",
        responses: {
          200: {
            description: "API disponível",
            content: { "application/json": { schema: { type: "object", properties: { status: { type: "string", example: "ok" } } } } },
          },
        },
      },
    },
    "/auth/register": {
      post: {
        tags: ["Autenticação"],
        summary: "Criar conta de cliente",
        description: "A senha é armazenada como hash bcrypt; o papel ADMIN nunca pode ser definido pelo cadastro público.",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/RegisterInput" } } },
        },
        responses: {
          201: { description: "Conta criada e sessão iniciada", content: { "application/json": { schema: { $ref: "#/components/schemas/AuthSession" } } } },
          400: { $ref: "#/components/responses/ValidationError" },
          409: { $ref: "#/components/responses/Conflict" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Autenticação"],
        summary: "Autenticar usuário",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/LoginInput" } } },
        },
        responses: {
          200: { description: "Sessão autenticada", content: { "application/json": { schema: { $ref: "#/components/schemas/AuthSession" } } } },
          400: { $ref: "#/components/responses/ValidationError" },
          401: { $ref: "#/components/responses/Unauthorized" },
        },
      },
    },
    "/auth/me": {
      get: {
        tags: ["Autenticação"],
        summary: "Consultar usuário da sessão",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Identidade autenticada", content: { "application/json": { schema: { type: "object", properties: { user: { $ref: "#/components/schemas/User" } } } } } },
          401: { $ref: "#/components/responses/Unauthorized" },
        },
      },
    },
    "/categories": {
      get: {
        tags: ["Categorias"],
        summary: "Listar categorias",
        responses: { 200: { description: "Coleção de categorias", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Category" } } } } } },
      },
      post: {
        tags: ["Categorias"],
        summary: "Criar categoria",
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/CategoryInput" } } } },
        responses: {
          201: { description: "Categoria criada", content: { "application/json": { schema: { $ref: "#/components/schemas/Category" } } } },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          409: { $ref: "#/components/responses/Conflict" },
        },
      },
    },
    "/categories/{id}": {
      parameters: [{ $ref: "#/components/parameters/Id" }],
      get: {
        tags: ["Categorias"],
        summary: "Consultar categoria",
        responses: { 200: { description: "Categoria e produtos associados" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
      put: {
        tags: ["Categorias"],
        summary: "Substituir categoria",
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/CategoryInput" } } } },
        responses: { 200: { description: "Categoria atualizada" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
      delete: {
        tags: ["Categorias"],
        summary: "Excluir categoria sem produtos associados",
        security: [{ bearerAuth: [] }],
        responses: { 204: { description: "Categoria excluída" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" }, 409: { $ref: "#/components/responses/Conflict" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
    },
    "/products": {
      get: {
        tags: ["Produtos"],
        summary: "Listar produtos",
        responses: { 200: { description: "Produtos com categoria e preços", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Product" } } } } } },
      },
      post: {
        tags: ["Produtos"],
        summary: "Criar produto",
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/ProductInput" } } } },
        responses: { 201: { description: "Produto criado" }, 400: { $ref: "#/components/responses/ValidationError" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" } },
      },
    },
    "/products/{id}": {
      parameters: [{ $ref: "#/components/parameters/Id" }],
      get: {
        tags: ["Produtos"],
        summary: "Consultar produto",
        responses: { 200: { description: "Produto e categoria" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
      put: {
        tags: ["Produtos"],
        summary: "Atualizar campos do produto",
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/ProductUpdate" } } } },
        responses: { 200: { description: "Produto atualizado" }, 400: { $ref: "#/components/responses/ValidationError" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
      delete: {
        tags: ["Produtos"],
        summary: "Excluir produto sem pedidos associados",
        security: [{ bearerAuth: [] }],
        responses: { 204: { description: "Produto excluído" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" }, 409: { $ref: "#/components/responses/Conflict" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
    },
    "/orders": {
      get: {
        tags: ["Pedidos"],
        summary: "Listar pedidos",
        description: "Clientes veem somente os próprios pedidos. Administradores veem todos.",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Pedidos ordenados do mais recente para o mais antigo", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Order" } } } } }, 401: { $ref: "#/components/responses/Unauthorized" } },
      },
      post: {
        tags: ["Pedidos"],
        summary: "Criar pedido e reservar estoque",
        description: "O preço e os dados do cliente são obtidos do servidor. O cliente envia apenas produto, quantidade e observações.",
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/OrderInput" } } } },
        responses: { 201: { description: "Pedido criado" }, 400: { $ref: "#/components/responses/ValidationError" }, 401: { $ref: "#/components/responses/Unauthorized" }, 404: { $ref: "#/components/responses/NotFound" }, 409: { $ref: "#/components/responses/Conflict" } },
      },
    },
    "/orders/{id}": {
      parameters: [{ $ref: "#/components/parameters/Id" }],
      get: {
        tags: ["Pedidos"],
        summary: "Consultar pedido",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Pedido do usuário ou acessível a administrador" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
      patch: {
        tags: ["Pedidos"],
        summary: "Avançar status do pedido",
        description: "Operação administrativa. O status somente pode avançar uma etapa por requisição.",
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/OrderStatusInput" } } } },
        responses: { 200: { description: "Status atualizado" }, 400: { $ref: "#/components/responses/ValidationError" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" }, 404: { $ref: "#/components/responses/NotFound" }, 409: { $ref: "#/components/responses/Conflict" } },
      },
      delete: {
        tags: ["Pedidos"],
        summary: "Excluir pedido próprio ou administrativo",
        description: "A exclusão de um pedido ainda recebido devolve a quantidade reservada ao estoque.",
        security: [{ bearerAuth: [] }],
        responses: { 204: { description: "Pedido excluído" }, 401: { $ref: "#/components/responses/Unauthorized" }, 403: { $ref: "#/components/responses/Forbidden" }, 404: { $ref: "#/components/responses/NotFound" } },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT", description: "Token JWT obtido em POST /auth/login" },
    },
    parameters: {
      Id: { name: "id", in: "path", required: true, description: "Identificador UUID do registro", schema: { type: "string", format: "uuid" } },
    },
    schemas: {
      RegisterInput: {
        type: "object",
        required: ["name", "email", "password"],
        properties: { name: { type: "string", minLength: 2, maxLength: 120 }, email: { type: "string", format: "email" }, password: { type: "string", minLength: 8, maxLength: 72, writeOnly: true } },
      },
      LoginInput: { type: "object", required: ["email", "password"], properties: { email: { type: "string", format: "email" }, password: { type: "string", writeOnly: true } } },
      User: { type: "object", properties: { id: { type: "string", format: "uuid" }, name: { type: "string" }, email: { type: "string", format: "email" }, role: { type: "string", enum: ["CUSTOMER", "ADMIN"] } } },
      AuthSession: { type: "object", properties: { token: { type: "string", description: "JWT válido por 8 horas" }, user: { $ref: "#/components/schemas/User" } } },
      Category: { type: "object", properties: { id: { type: "string", format: "uuid" }, name: { type: "string" }, createdAt: { type: "string", format: "date-time" } } },
      CategoryInput: { type: "object", required: ["name"], properties: { name: { type: "string", minLength: 2, maxLength: 80 } } },
      Product: { type: "object", properties: { id: { type: "string", format: "uuid" }, name: { type: "string" }, categoryId: { type: "string", format: "uuid" }, categoryName: { type: "string" }, description: { type: "string" }, image: { type: "string", format: "uri" }, price: { type: "number", format: "decimal" }, oldPrice: { type: "number", nullable: true }, stock: { type: "integer" }, limited: { type: "boolean" }, isNew: { type: "boolean" } } },
      ProductInput: { type: "object", required: ["name", "categoryId", "description", "image", "price", "stock"], properties: { name: { type: "string" }, categoryId: { type: "string", format: "uuid" }, description: { type: "string" }, image: { type: "string", format: "uri" }, price: { type: "number", exclusiveMinimum: 0 }, oldPrice: { type: "number", nullable: true }, stock: { type: "integer", minimum: 0 }, limited: { type: "boolean", default: false }, isNew: { type: "boolean", default: false } } },
      ProductUpdate: { type: "object", description: "Objeto parcial; envie pelo menos um campo.", properties: { name: { type: "string" }, categoryId: { type: "string", format: "uuid" }, description: { type: "string" }, image: { type: "string", format: "uri" }, price: { type: "number", exclusiveMinimum: 0 }, oldPrice: { type: "number", nullable: true }, stock: { type: "integer", minimum: 0 }, limited: { type: "boolean" }, isNew: { type: "boolean" } } },
      OrderInput: { type: "object", required: ["productId", "quantity"], properties: { productId: { type: "string", format: "uuid" }, quantity: { type: "integer", minimum: 1, maximum: 100 }, notes: { type: "string", maxLength: 500 } } },
      OrderStatusInput: { type: "object", required: ["status"], properties: { status: { type: "string", enum: ORDER_STATUSES } } },
      Order: { type: "object", properties: { id: { type: "string", format: "uuid" }, userId: { type: "string", format: "uuid" }, customerName: { type: "string" }, email: { type: "string", format: "email" }, productName: { type: "string" }, productImage: { type: "string", format: "uri" }, unitPrice: { type: "number" }, quantity: { type: "integer" }, total: { type: "number" }, status: { type: "string", enum: ORDER_STATUSES }, notes: { type: "string" }, createdAt: { type: "string", format: "date-time" } } },
      Error: { type: "object", properties: { error: { type: "object", properties: { code: { type: "string" }, message: { type: "string" }, details: { type: "array", items: { type: "object" } } } } } },
    },
    responses: {
      ValidationError: { description: "Dados inválidos", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
      Unauthorized: { description: "Autenticação ausente, inválida ou expirada", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
      Forbidden: { description: "Permissão insuficiente ou registro de outro usuário", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
      NotFound: { description: "Registro não encontrado", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
      Conflict: { description: "Conflito de dados, estoque ou relacionamento", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
    },
  },
};
