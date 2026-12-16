import { loading } from "@/stores/loading";

const BASE_URL = (process.env.VUE_APP_API_BASE_URL || "").replace(/\/$/, "");

export class ErroApi extends Error {
  constructor(mensagem, status) {
    super(mensagem);
    this.name = "ErroApi";
    this.status = status;
  }
}

/**
 * Ponto único de acesso à API.
 * - monta a URL a partir da variável de ambiente (nada de localhost fixo);
 * - liga/desliga o loading global automaticamente;
 * - transforma respostas com erro em exceções com mensagem amigável.
 */
async function requisicao(caminho, { method = "GET", body } = {}) {
  loading.iniciar();
  try {
    let resposta;
    try {
      resposta = await fetch(`${BASE_URL}${caminho}`, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (e) {
      throw new ErroApi(
        "Não foi possível conectar ao servidor. Verifique sua internet ou se a API está no ar.",
        0
      );
    }

    const texto = await resposta.text();
    let dados = null;
    try {
      dados = texto ? JSON.parse(texto) : null;
    } catch (e) {
      dados = null;
    }

    if (!resposta.ok) {
      const mensagem =
        (dados && (dados.mensagem || dados.erro)) ||
        mensagemPorStatus(resposta.status);
      throw new ErroApi(mensagem, resposta.status);
    }
    return dados;
  } finally {
    loading.finalizar();
  }
}

function mensagemPorStatus(status) {
  if (status === 404) return "Registro não encontrado.";
  if (status === 400 || status === 422)
    return "Os dados enviados são inválidos.";
  if (status >= 500) return "O servidor teve um problema. Tente novamente.";
  return `Erro inesperado (${status}).`;
}

export const api = {
  get: (caminho) => requisicao(caminho),
  post: (caminho, body) => requisicao(caminho, { method: "POST", body }),
  patch: (caminho, body) => requisicao(caminho, { method: "PATCH", body }),
  delete: (caminho) => requisicao(caminho, { method: "DELETE" }),
};
