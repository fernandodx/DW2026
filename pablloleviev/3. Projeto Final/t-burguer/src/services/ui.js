import { reactive } from "vue";

export const API_URL = process.env.VUE_APP_API_URL || "http://localhost:3000";

// Estado global de UI: loading (2.1) e alertas (2.2)
export const ui = reactive({ requisicoes: 0, alertas: [] });

let seq = 0;
export function alertar(tipo, mensagem, tempo = 4500) {
  const id = ++seq;
  ui.alertas.push({ id, tipo, mensagem });
  if (tempo) setTimeout(() => fechar(id), tempo);
  return id;
}
export function fechar(id) {
  ui.alertas = ui.alertas.filter((a) => a.id !== id);
}

// Wrapper do fetch: liga/desliga o loading e trata erros de rede/HTTP
export async function api(caminho, opcoes = {}) {
  ui.requisicoes++;
  try {
    const resposta = await fetch(API_URL + caminho, {
      headers: { "Content-Type": "application/json" },
      ...opcoes,
    });
    if (!resposta.ok) throw new Error("Erro " + resposta.status);
    return resposta.status === 204 ? null : await resposta.json();
  } catch (e) {
    alertar(
      "erro",
      "Não foi possível falar com o servidor. Verifique se a API está no ar."
    );
    throw e;
  } finally {
    ui.requisicoes--;
  }
}
