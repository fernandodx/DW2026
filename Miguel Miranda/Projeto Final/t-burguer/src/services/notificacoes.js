// Lista global de notificações (os "toasts" do canto da tela).
// Por ser um objeto reactive fora dos componentes, qualquer tela pode chamar
// notificar() e a notificação continua aparecendo mesmo depois de trocar de rota.
import { reactive } from "vue";

export const notificacoes = reactive({ lista: [] });

let proximoId = 1;

export function fecharNotificacao(id) {
  const indice = notificacoes.lista.findIndex((n) => n.id === id);
  if (indice !== -1) notificacoes.lista.splice(indice, 1);
}

// tipo: "sucesso" | "erro" | "alerta" | "info"
export function notificar(tipo, mensagem, titulo) {
  const id = proximoId++;
  notificacoes.lista.push({ id, tipo, mensagem, titulo });
  setTimeout(() => fecharNotificacao(id), 5000);
}
