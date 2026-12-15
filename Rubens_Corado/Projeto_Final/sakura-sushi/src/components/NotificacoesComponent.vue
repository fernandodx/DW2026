<template>
  <div class="notificacoes" aria-live="polite">
    <transition-group name="toast">
      <alerta-component
        v-for="n in notificacoes.lista"
        :key="n.id"
        class="notificacoes__item"
        :tipo="n.tipo"
        :titulo="n.titulo"
        :mensagem="n.mensagem"
        :duracao="n.duracao"
        fechavel
        @fechar="notificacoes.remover(n.id)"
      />
    </transition-group>
  </div>
</template>

<script>
import AlertaComponent from "./AlertaComponent.vue";
import { notificacoes } from "@/stores/notificacoes";

export default {
  name: "NotificacoesComponent",
  components: { AlertaComponent },
  data() {
    return { notificacoes };
  },
};
</script>

<style scoped>
.notificacoes {
  position: fixed;
  top: 4.75rem;
  right: 1rem;
  z-index: 2000;
  width: min(380px, calc(100vw - 2rem));
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  pointer-events: none;
}
.notificacoes__item {
  pointer-events: auto;
  box-shadow: 0 10px 30px rgba(27, 20, 20, 0.18);
}
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
