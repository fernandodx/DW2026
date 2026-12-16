// URL base da API.
// - Desenvolvimento: json-server local (npm run bancojson) em http://localhost:3000
// - Produção (Vercel): API serverless do próprio projeto, em /api
// - Pode ser sobrescrita pela variável VUE_APP_API_URL (ex.: API publicada em outro lugar)
export const API_URL =
  process.env.VUE_APP_API_URL ||
  (process.env.NODE_ENV === "production" ? "/api" : "http://localhost:3000");

// Imagem usada quando a foto de um produto não carrega
export const IMG_FALLBACK = "/img/produtos/receptor.svg";
