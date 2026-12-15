<template>
  <div class="notificacoes">
    <transition-group name="toast">
      <alerta-component
        v-for="n in estado.lista"
        :key="n.id"
        :tipo="n.tipo"
        :titulo="n.titulo"
        :mensagem="n.mensagem"
        fechavel
        class="shadow mb-2"
        @fechar="remover(n.id)"
      />
    </transition-group>
  </div>
</template>

<script>
import AlertaComponent from "./AlertaComponent.vue";
import {
  estadoNotificacoes,
  removerNotificacao,
} from "@/store/notificacoes";

export default {
  name: "NotificacoesComponent",
  components: { AlertaComponent },
  data() {
    return { estado: estadoNotificacoes };
  },
  methods: {
    remover(id) {
      removerNotificacao(id);
    },
  },
};
</script>

<style scoped>
.notificacoes {
  position: fixed;
  top: 80px;
  right: 16px;
  width: min(360px, calc(100vw - 32px));
  z-index: 1080;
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
