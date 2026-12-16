<template>
  <div class="alerta-container" aria-live="polite">
    <alerta-component
      v-for="alerta in alertas"
      :key="alerta.id"
      :tipo="alerta.tipo"
      :titulo="alerta.titulo"
      :mensagem="alerta.mensagem"
      fechavel
      @fechar="remover(alerta.id)"
    />
  </div>
</template>

<script>
import AlertaComponent from "./AlertaComponent.vue";
import { feedback, removerAlerta } from "@/store/feedback";

export default {
  name: "AlertaContainer",
  components: { AlertaComponent },
  computed: {
    alertas() {
      return feedback.alertas;
    },
  },
  methods: {
    remover(id) {
      removerAlerta(id);
    },
  },
};
</script>

<style scoped>
.alerta-container {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: min(380px, calc(100vw - 2rem));
  box-shadow: none;
}
</style>
