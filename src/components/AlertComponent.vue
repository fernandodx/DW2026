<template>
  <div
    v-if="show"
    class="alert d-flex align-items-start gap-2 shadow-sm"
    :class="alertClass"
    role="alert"
  >
    <i class="bi fs-5" :class="iconClass"></i>
    <div class="flex-grow-1">{{ message }}</div>
    <button
      type="button"
      class="btn-close"
      aria-label="Fechar"
      @click="$emit('close')"
    ></button>
  </div>
</template>

<script>
export default {
  name: "AlertComponent",
  props: {
    type: { type: String, default: "info" },
    message: { type: String, default: "" },
    show: { type: Boolean, default: false },
  },
  emits: ["close"],
  computed: {
    alertClass() {
      return (
        {
          success: "alert-success",
          error: "alert-danger",
          warning: "alert-warning",
          info: "alert-info",
        }[this.type] || "alert-info"
      );
    },
    iconClass() {
      return (
        {
          success: "bi-check-circle-fill",
          error: "bi-exclamation-octagon-fill",
          warning: "bi-exclamation-triangle-fill",
          info: "bi-info-circle-fill",
        }[this.type] || "bi-info-circle-fill"
      );
    },
  },
};
</script>
