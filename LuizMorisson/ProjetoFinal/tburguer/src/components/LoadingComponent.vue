<template>
  <div class="d-flex flex-column align-items-center justify-content-center py-5 my-3">
    <div
      class="spinner-border text-danger mb-3"
      role="status"
      style="width: 3rem; height: 3rem"
    >
      <span class="visually-hidden">Carregando...</span>
    </div>
    <p class="text-muted fw-semibold mb-0">{{ mensagem }}</p>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    mensagem: {
      type: String,
      default: "Carregando informações...",
    },
  },
};
</script>
