<template>
  <div
    class="alert alert-dismissible fade show shadow"
    :class="[`alert-${type}`, inline ? 'alert-inline' : 'alert-toast']"
    :role="type === 'danger' ? 'alert' : 'status'"
    aria-live="polite"
  >
    <i class="bi me-2" :class="icon" aria-hidden="true"></i>
    {{ message }}
    <button
      type="button"
      class="btn-close"
      aria-label="Fechar aviso"
      @click="$emit('dismiss')"
    ></button>
  </div>
</template>

<script>
const alertIcons = {
  success: "bi-check-circle-fill",
  danger: "bi-exclamation-triangle-fill",
  warning: "bi-exclamation-circle-fill",
  info: "bi-info-circle-fill",
};

export default {
  name: "AlertComponent",
  props: {
    type: {
      type: String,
      default: "info",
      validator: (value) => Object.keys(alertIcons).includes(value),
    },
    message: { type: String, required: true },
    inline: { type: Boolean, default: false },
  },
  emits: ["dismiss"],
  computed: {
    icon() {
      return alertIcons[this.type] || alertIcons.info;
    },
  },
};
</script>

<style scoped>
.alert-toast {
  position: fixed;
  z-index: 1100;
  top: 1rem;
  right: 1rem;
  width: min(28rem, calc(100vw - 2rem));
  margin: 0;
  text-align: left;
}

.alert-inline {
  position: relative;
  margin-bottom: 1.5rem;
  text-align: left;
}
</style>
