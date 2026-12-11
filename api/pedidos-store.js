const { get, put } = require("@vercel/blob");

const pathname = "techstore/pedidos.json";

async function readPedidos() {
  const result = await get(pathname, {
    access: "private",
    useCache: false,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });
  if (!result) return [];

  const chunks = [];
  for await (const chunk of result.stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return [];
  }
}

async function writePedidos(pedidos) {
  await put(pathname, JSON.stringify(pedidos), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });
}

module.exports = { readPedidos, writePedidos };
