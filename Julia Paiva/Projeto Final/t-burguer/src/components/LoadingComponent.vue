<template>
  <div class="loading-state" role="status" aria-live="polite">
    <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
    <span>{{ message }}</span>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    message: { type: String, default: "Carregando..." },
  },
};
</script>

<style scoped>
.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 7rem;
  color: #7a3e16;
  font-weight: 600;
}

.spinner-border {
  color: #c65a24;
}
</style>
