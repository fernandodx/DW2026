<template>
  <div class="d-flex flex-column align-items-center justify-content-center py-5 my-3">
    <div
      class="spinner-border text-primary" style="width: 3rem; height: 3rem" role="status"
    >
      <span class="visually-hidden">Carregando...</span>
    </div>
    <p class="mt-3 fw-semibold text-primary mb-0">{{ mensagem }}</p>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    mensagem: {
      type: String,
      default: "Carregando informações da DM Distribuidor...",
    },
  },
};
</script>
