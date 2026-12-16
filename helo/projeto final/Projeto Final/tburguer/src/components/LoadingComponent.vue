<template>
  <div class="d-flex flex-column align-items-center justify-content-center py-5">
    <div class="spinner-border spinner-acai" role="status">
      <span class="visually-hidden">Carregando...</span>
    </div>
    <p class="mt-3 mb-0 text-muted">{{ texto }}</p>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    texto: { type: String, default: "Carregando..." },
  },
};
</script>

<style scoped>
.spinner-acai {
  width: 3rem;
  height: 3rem;
  color: var(--acai-roxo);
  border-width: 0.35em;
}
</style>
