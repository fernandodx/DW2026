import { reactive } from "vue";

const BASE = (process.env.VUE_APP_API_BASE_URL || "").replace(/\/+$/, "");

/**
 * Estado global de carregamento: conta quantas requisições HTTP estão em andamento.
 * O App usa isso para exibir a barra de progresso no topo da página.
 */
export const estadoApi = reactive({ pendentes: 0 });

export class ApiError extends Error {
  constructor(mensagem, status = 0) {
    super(mensagem);
    this.name = "ApiError";
    this.status = status;
  }
}

async function requisitar(caminho, { metodo = "GET", corpo } = {}) {
  estadoApi.pendentes++;
  try {
    let resposta;
    try {
      resposta = await fetch(`${BASE}${caminho}`, {
        method: metodo,
        // Content-Type só quando há corpo: evita preflight CORS desnecessário nos GET
        headers: corpo !== undefined ? { "Content-Type": "application/json" } : undefined,
        body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
      });
    } catch (e) {
      throw new ApiError(
        "Não foi possível conectar ao servidor. Verifique sua internet e tente novamente."
      );
    }
    if (!resposta.ok) {
      let mensagemServidor = "";
      try {
        const dadosErro = await resposta.json();
        mensagemServidor = dadosErro?.erro || dadosErro?.mensagem || dadosErro?.message || "";
      } catch {
        // resposta não trouxe JSON
      }
      throw new ApiError(
        mensagemServidor ||
          (resposta.status === 404
            ? "Não encontramos o que você procurava (erro 404)."
            : `O servidor respondeu com um erro (${resposta.status}). Tente novamente em instantes.`),
        resposta.status
      );
    }
    if (resposta.status === 204) return null;
    const texto = await resposta.text();
    return texto ? JSON.parse(texto) : null;
  } finally {
    estadoApi.pendentes--;
  }
}

export const api = {
  get: (caminho) => requisitar(caminho),
  post: (caminho, corpo) => requisitar(caminho, { metodo: "POST", corpo }),
  patch: (caminho, corpo) => requisitar(caminho, { metodo: "PATCH", corpo }),
  delete: (caminho) => requisitar(caminho, { metodo: "DELETE" }),
};
