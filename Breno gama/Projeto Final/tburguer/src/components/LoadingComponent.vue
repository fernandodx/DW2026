<template>
  <div
    class="tgelato-loading"
    :class="{ 'tgelato-loading--inline': inline }"
    role="status"
    aria-live="polite"
  >
    <div class="spinner-border tgelato-loading__spinner" aria-hidden="true"></div>
    <p class="tgelato-loading__text mb-0">{{ message }}</p>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    message: {
      type: String,
      default: "Carregando informações da gelateria...",
    },
    inline: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.tgelato-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 2.5rem 1rem;
  border-radius: 1rem;
  background-color: rgba(255, 255, 255, 0.85);
  border: 1px dashed #e2c7d1;
  color: #5b2842;
}

.tgelato-loading--inline {
  flex-direction: row;
  padding: 1rem 1.25rem;
}

.tgelato-loading__spinner {
  color: #d6336c;
  width: 2.1rem;
  height: 2.1rem;
}

.tgelato-loading--inline .tgelato-loading__spinner {
  width: 1.35rem;
  height: 1.35rem;
}

.tgelato-loading__text {
  font-weight: 500;
  font-size: 0.95rem;
}
</style>
