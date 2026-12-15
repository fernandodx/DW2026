<template>
  <div class="carregando" :class="{ 'carregando--linha': linha }" role="status" aria-live="polite">
    <span class="spinner-border carregando__spinner" :class="{ 'spinner-border-sm': linha }"></span>
    <div>
      <div class="carregando__texto">{{ mensagem }}</div>
      <div v-if="demorando" class="carregando__dica">
        Está demorando um pouco… a API gratuita pode levar alguns segundos para "acordar".
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    mensagem: { type: String, default: "Carregando…" },
    linha: { type: Boolean, default: false },
  },
  data() {
    return { demorando: false, timer: null };
  },
  mounted() {
    this.timer = setTimeout(() => (this.demorando = true), 4000);
  },
  beforeUnmount() {
    clearTimeout(this.timer);
  },
};
</script>

<style scoped>
.carregando {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  padding: 3.5rem 1rem;
  color: var(--acai-700);
  text-align: center;
}
.carregando__spinner {
  width: 3rem;
  height: 3rem;
  color: var(--acai-600);
  border-width: 0.3rem;
}
.carregando__texto {
  font-family: var(--fonte-titulo);
  font-size: 1.1rem;
}
.carregando__dica {
  margin-top: 0.3rem;
  font-size: 0.85rem;
  color: #7a6a88;
  max-width: 28rem;
}
.carregando--linha {
  flex-direction: row;
  padding: 0;
  gap: 0.5rem;
  font-size: 0.9rem;
}
.carregando--linha .carregando__spinner {
  width: 1rem;
  height: 1rem;
  border-width: 0.15rem;
}
.carregando--linha .carregando__texto {
  font-family: inherit;
  font-size: inherit;
}
</style>
