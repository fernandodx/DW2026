import { reactive } from "vue";

export const notificacaoState = reactive({
  visivel: false,
  tipo: "info",
  titulo: "",
  mensagem: "",
  itens: [],
});

let timerId = null;

export function mostrarNotificacao({
  tipo = "info",
  titulo = "",
  mensagem = "",
  itens = [],
  duracao = 5000,
}) {
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }

  notificacaoState.tipo = tipo;
  notificacaoState.titulo = titulo;
  notificacaoState.mensagem = mensagem;
  notificacaoState.itens = Array.isArray(itens) ? itens : [];
  notificacaoState.visivel = true;

  if (duracao > 0) {
    timerId = setTimeout(() => {
      notificacaoState.visivel = false;
      timerId = null;
    }, duracao);
  }
}

export function fecharNotificacao() {
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }
  notificacaoState.visivel = false;
}
