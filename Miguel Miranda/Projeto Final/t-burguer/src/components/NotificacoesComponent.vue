<template>
  <div class="notificacoes">
    <transition-group name="toast">
      <alert-component
        v-for="notificacao in notificacoes.lista"
        :key="notificacao.id"
        :tipo="notificacao.tipo"
        :titulo="notificacao.titulo"
        :mensagem="notificacao.mensagem"
        fechavel
        class="mb-2 shadow"
        @fechar="fechar(notificacao.id)"
      />
    </transition-group>
  </div>
</template>

<script>
import AlertComponent from "./AlertComponent.vue";
import {
  notificacoes,
  fecharNotificacao,
} from "@/services/notificacoes.js";

export default {
  name: "NotificacoesComponent",
  components: { AlertComponent },
  data() {
    return { notificacoes };
  },
  methods: {
    fechar(id) {
      fecharNotificacao(id);
    },
  },
};
</script>

<style scoped>
.notificacoes {
  position: fixed;
  top: 16px;
  right: 16px;
  width: min(360px, calc(100vw - 32px));
  z-index: 2000;
}
.notificacoes :deep(.alerta) {
  backdrop-filter: blur(6px);
  background-color: rgba(27, 16, 40, 0.92);
}
.notificacoes :deep(.alerta-erro) {
  background-color: #8f1d2c;
}
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(40px);
}
</style>
