<template>
  <div
    v-if="mensagem"
    :class="`alert alert-${tipo} alert-dismissible fade show d-flex align-items-center justify-content-between`"
    role="alert"
  >
    <div>
      <i :class="iconeClasse" class="me-2"></i>
      <span>{{ mensagem }}</span>
    </div>
    <button
      type="button"
      class="btn-close"
      aria-label="Fechar"
      @click="$emit('fechar')"
    ></button>
  </div>
</template>

<script>
export default {
  name: "AlertaComponent",
  props: {
    mensagem: {
      type: String,
      default: "",
    },
    tipo: {
      type: String,
      default: "info", // success, danger, warning, info
    },
  },
  emits: ["fechar"],
  computed: {
    iconeClasse() {
      const icones = {
        success: "bi bi-check-circle-fill",
        danger: "bi bi-exclamation-triangle-fill",
        warning: "bi bi-exclamation-circle-fill",
        info: "bi bi-info-circle-fill",
      };
      return icones[this.tipo] || icones.info;
    },
  },
};
</script>