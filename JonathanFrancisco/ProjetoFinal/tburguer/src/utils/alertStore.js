import { reactive } from "vue";

let proximoId = 1;

export const alertStore = reactive({
  notificacoes: [],
});

export function notificar({
  tipo = "info",
  titulo = "",
  mensagem = "",
  itens = [],
  duracao = 5000,
}) {
  const id = proximoId++;
  alertStore.notificacoes.push({
    id,
    tipo,
    titulo,
    mensagem,
    itens,
  });

  if (duracao > 0) {
    setTimeout(() => {
      removerNotificacao(id);
    }, duracao);
  }

  return id;
}

export function removerNotificacao(id) {
  const index = alertStore.notificacoes.findIndex((item) => item.id === id);
  if (index !== -1) {
    alertStore.notificacoes.splice(index, 1);
  }
}

export function limparNotificacoes() {
  alertStore.notificacoes = [];
}
