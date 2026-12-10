const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(8).max(72),
});

const loginSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(1).max(72),
});

const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
});

const productSchema = z.object({
  name: z.string().trim().min(2).max(140),
  categoryId: z.string().uuid(),
  description: z.string().trim().min(2).max(1000),
  image: z.string().url().max(2048),
  price: z.coerce.number().finite().positive().max(99999999.99),
  oldPrice: z.coerce.number().finite().positive().max(99999999.99).nullable().optional(),
  stock: z.coerce.number().int().min(0).max(1000000),
  limited: z.boolean().default(false),
  isNew: z.boolean().default(false),
});

const productUpdateSchema = productSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  "Informe ao menos um campo para atualização."
);

const orderCreateSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.coerce.number().int().min(1).max(100),
  notes: z.string().trim().max(500).default(""),
});

const orderUpdateSchema = z.object({
  status: z.enum(["Recebido", "Em separação", "Enviado", "Entregue"]),
});

function parse(schema, data) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const error = new Error("Os dados enviados são inválidos.");
    error.name = "ZodError";
    error.issues = result.error.issues;
    throw error;
  }
  return result.data;
}

module.exports = {
  parse,
  registerSchema,
  loginSchema,
  categorySchema,
  productSchema,
  productUpdateSchema,
  orderCreateSchema,
  orderUpdateSchema,
};
