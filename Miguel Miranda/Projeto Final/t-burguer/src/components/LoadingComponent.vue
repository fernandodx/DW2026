<template>
  <div class="loading text-center py-5" role="status">
    <i class="bi bi-cup-straw loading-icone"></i>
    <div class="spinner-border text-info mt-3" aria-hidden="true"></div>
    <p class="mt-3 mb-0 text-body-secondary">{{ mensagem }}</p>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    mensagem: { type: String, default: "Carregando..." },
  },
};
</script>

<style scoped>
.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.loading-icone {
  font-size: 2.5rem;
  color: var(--bar-menta);
  animation: chacoalhar 0.6s ease-in-out infinite alternate;
}
@keyframes chacoalhar {
  from {
    transform: rotate(-15deg);
  }
  to {
    transform: rotate(15deg);
  }
}
</style>
