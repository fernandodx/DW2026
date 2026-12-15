import { reactive } from "vue";

// Estado global e reativo das notificações (toasts).
// Qualquer tela pode chamar notificar(...) e o NotificacoesComponent,
// que fica no App.vue, mostra a mensagem — inclusive depois de trocar
// de rota (ex.: criar pedido e redirecionar para /pedidos).
export const estadoNotificacoes = reactive({ lista: [] });

let proximoId = 1;

export function removerNotificacao(id) {
  const i = estadoNotificacoes.lista.findIndex((n) => n.id === id);
  if (i !== -1) estadoNotificacoes.lista.splice(i, 1);
}

export function notificar(tipo, titulo, mensagem, duracao = 4000) {
  const id = proximoId++;
  estadoNotificacoes.lista.push({ id, tipo, titulo, mensagem });
  if (duracao) setTimeout(() => removerNotificacao(id), duracao);
}
