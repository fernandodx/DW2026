// Estado global simples (sem Vuex/Pinia) para loading e alertas.
import { reactive } from "vue";

export const feedback = reactive({
  requisicoesAtivas: 0,
  alertas: [],
});

let proximoId = 1;

export function iniciarLoading() {
  feedback.requisicoesAtivas++;
}

export function finalizarLoading() {
  feedback.requisicoesAtivas = Math.max(0, feedback.requisicoesAtivas - 1);
}

export function removerAlerta(id) {
  feedback.alertas = feedback.alertas.filter((a) => a.id !== id);
}

// tipo: "sucesso" | "erro" | "alerta" | "info"
export function notificar(tipo, mensagem, { titulo = "", duracao = 4500 } = {}) {
  const id = proximoId++;
  feedback.alertas.push({ id, tipo, titulo, mensagem });
  if (duracao > 0) setTimeout(() => removerAlerta(id), duracao);
  return id;
}

export const notificarSucesso = (m, o) => notificar("sucesso", m, o);
export const notificarErro = (m, o) => notificar("erro", m, { duracao: 7000, ...o });
export const notificarAlerta = (m, o) => notificar("alerta", m, o);
export const notificarInfo = (m, o) => notificar("info", m, o);
