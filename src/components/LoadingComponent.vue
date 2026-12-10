<template>
  <div v-if="show" class="loading-state" role="status" aria-live="polite">
    <div class="spinner-border text-primary" aria-hidden="true"></div>
    <span>{{ message }}</span>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    show: { type: Boolean, default: false },
    message: { type: String, default: "Carregando..." },
  },
};
</script>
