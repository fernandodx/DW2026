<template>
  <div v-if="ativo" class="loading-fundo" role="status" aria-live="polite">
    <div class="loading-caixa">
      <div class="spinner-border text-gloss" aria-hidden="true"></div>
      <p class="mb-0 fw-bold">Carregando...</p>
      <small class="text-muted">
        Se a API estiver "dormindo", a primeira resposta pode levar até 50 segundos.
      </small>
    </div>
  </div>
</template>

<script>
import { feedback } from "@/store/feedback";

export default {
  name: "LoadingComponent",
  computed: {
    ativo() {
      return feedback.requisicoesAtivas > 0;
    },
  },
};
</script>

<style scoped>
.loading-fundo {
  position: fixed;
  inset: 0;
  z-index: 1900;
  display: grid;
  place-items: center;
  background: rgba(59, 10, 42, 0.35);
}
.loading-caixa {
  background: #fff;
  border-radius: 1rem;
  padding: 1.5rem 2rem;
  max-width: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}
.text-gloss {
  color: #ff5fa2;
}
</style>
