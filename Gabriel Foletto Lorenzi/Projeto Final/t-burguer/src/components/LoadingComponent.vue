<template>
  <div class="d-flex align-items-center justify-content-center gap-2 py-4 text-muted" role="status">
    <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
    <span>{{ texto }}</span>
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
