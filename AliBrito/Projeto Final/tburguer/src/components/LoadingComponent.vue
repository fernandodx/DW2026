<template>
  <div class="loading-state py-5 text-center" role="status" aria-live="polite">
    <span class="spinner-border text-pizza" aria-hidden="true"></span>
    <p class="mt-3 mb-0">{{ label }}</p>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    label: { type: String, default: "Carregando..." },
  },
};
</script>
