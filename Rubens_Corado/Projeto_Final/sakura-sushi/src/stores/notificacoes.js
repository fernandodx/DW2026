import { reactive } from "vue";

/**
 * Fila global de notificações (toasts).
 * Qualquer componente pode chamar notificar.sucesso(...), notificar.erro(...)
 * etc. e o NotificacoesComponent (montado no App.vue) exibe a mensagem,
 * inclusive depois de uma troca de rota.
 */
let proximoId = 1;

const DURACAO_PADRAO = {
  sucesso: 4000,
  info: 5000,
  alerta: 6000,
  erro: 8000,
};

export const notificacoes = reactive({
  lista: [],

  adicionar({ tipo = "info", titulo = "", mensagem = "", duracao }) {
    const id = proximoId++;
    const tempo = duracao ?? DURACAO_PADRAO[tipo] ?? 5000;
    this.lista.push({ id, tipo, titulo, mensagem, duracao: tempo });
    if (tempo > 0) {
      setTimeout(() => this.remover(id), tempo);
    }
    return id;
  },

  remover(id) {
    const indice = this.lista.findIndex((n) => n.id === id);
    if (indice !== -1) this.lista.splice(indice, 1);
  },
});

export const notificar = {
  sucesso: (titulo, mensagem) =>
    notificacoes.adicionar({ tipo: "sucesso", titulo, mensagem }),
  info: (titulo, mensagem) =>
    notificacoes.adicionar({ tipo: "info", titulo, mensagem }),
  alerta: (titulo, mensagem) =>
    notificacoes.adicionar({ tipo: "alerta", titulo, mensagem }),
  erro: (titulo, mensagem) =>
    notificacoes.adicionar({ tipo: "erro", titulo, mensagem }),
};
