<template>
  <div
    v-if="message"
    class="alert d-flex align-items-start gap-2 text-start"
    :class="alertClass"
    :role="type === 'error' ? 'alert' : 'status'"
    aria-live="polite"
  >
    <i :class="iconClass" aria-hidden="true"></i>
    <div class="flex-grow-1">{{ message }}</div>
    <button
      v-if="dismissible"
      type="button"
      class="btn-close"
      aria-label="Fechar aviso"
      @click="$emit('dismiss')"
    ></button>
  </div>
</template>

<script>
export default {
  name: "AlertComponent",
  props: {
    message: { type: String, default: "" },
    type: { type: String, default: "info" },
    dismissible: { type: Boolean, default: true },
  },
  emits: ["dismiss"],
  computed: {
    alertClass() {
      return {
        "alert-success": this.type === "success",
        "alert-danger": this.type === "error",
        "alert-warning": this.type === "warning",
        "alert-info": this.type === "info",
      };
    },
    iconClass() {
      return {
        "bi bi-check-circle-fill": this.type === "success",
        "bi bi-exclamation-circle-fill": this.type === "error",
        "bi bi-exclamation-triangle-fill": this.type === "warning",
        "bi bi-info-circle-fill": this.type === "info",
      };
    },
  },
};
</script>
