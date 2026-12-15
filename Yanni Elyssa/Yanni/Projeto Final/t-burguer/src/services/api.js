// Camada única de acesso à API: aplica loading e tratamento de erro em toda requisição HTTP.
import {
  iniciarLoading,
  finalizarLoading,
  notificarErro,
} from "@/store/feedback";

export const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000";

async function requisicao(caminho, opcoes = {}) {
  iniciarLoading();
  try {
    const resposta = await fetch(API_URL + caminho, {
      headers: { "Content-Type": "application/json" },
      ...opcoes,
    });
    if (!resposta.ok) {
      throw new Error(`A API respondeu com status ${resposta.status}`);
    }
    return await resposta.json();
  } catch (erro) {
    notificarErro(
      "Não foi possível falar com o servidor. Verifique sua conexão e tente de novo.",
      { titulo: "Erro na requisição" }
    );
    throw erro;
  } finally {
    finalizarLoading();
  }
}

export const api = {
  get: (caminho) => requisicao(caminho),
  post: (caminho, corpo) =>
    requisicao(caminho, { method: "POST", body: JSON.stringify(corpo) }),
  put: (caminho, corpo) =>
    requisicao(caminho, { method: "PUT", body: JSON.stringify(corpo) }),
  patch: (caminho, corpo) =>
    requisicao(caminho, { method: "PATCH", body: JSON.stringify(corpo) }),
  delete: (caminho) => requisicao(caminho, { method: "DELETE" }),
};
