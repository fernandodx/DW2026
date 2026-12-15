<template>
  <div class="toasts" aria-live="polite">
    <transition-group name="toast">
      <alert-component
        v-for="n in notificacoes"
        :key="n.id"
        class="toasts__item"
        :tipo="n.tipo"
        :titulo="n.titulo"
        :mensagem="n.mensagem"
        :itens="n.itens"
        fechavel
        @fechar="removerNotificacao(n.id)"
      />
    </transition-group>
  </div>
</template>

<script>
import AlertComponent from "./AlertComponent.vue";
import { notificacoes, removerNotificacao } from "@/services/notificacao";

export default {
  name: "ToastContainer",
  components: { AlertComponent },
  setup() {
    return { notificacoes, removerNotificacao };
  },
};
</script>

<style scoped>
.toasts {
  position: fixed;
  top: 76px;
  right: 1rem;
  z-index: 2000;
  width: min(400px, calc(100vw - 2rem));
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  pointer-events: none;
}
.toasts__item {
  pointer-events: auto;
  box-shadow: 0 10px 28px rgba(40, 10, 60, 0.22);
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
