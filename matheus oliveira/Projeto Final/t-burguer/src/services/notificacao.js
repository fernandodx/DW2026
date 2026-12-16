import { reactive } from "vue";

/**
 * Fila global de notificações (toasts). Como vive fora dos componentes,
 * uma notificação disparada antes de trocar de rota continua visível na página seguinte.
 */
export const notificacoes = reactive([]);

let sequencia = 0;

export function removerNotificacao(id) {
  const indice = notificacoes.findIndex((n) => n.id === id);
  if (indice >= 0) notificacoes.splice(indice, 1);
}

export function notificar({ tipo = "info", titulo = "", mensagem = "", itens = [], duracao = 5000 }) {
  const id = ++sequencia;
  notificacoes.push({ id, tipo, titulo, mensagem, itens });
  if (duracao > 0) setTimeout(() => removerNotificacao(id), duracao);
  return id;
}

export const notify = {
  sucesso: (titulo, mensagem) => notificar({ tipo: "sucesso", titulo, mensagem }),
  erro: (titulo, mensagem) => notificar({ tipo: "erro", titulo, mensagem, duracao: 8000 }),
  alerta: (titulo, mensagem) => notificar({ tipo: "alerta", titulo, mensagem, duracao: 7000 }),
  info: (titulo, mensagem) => notificar({ tipo: "info", titulo, mensagem }),
};
