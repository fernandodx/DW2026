<template>
  <Transition name="alert">
    <div v-if="alert" :class="['alert-toast', `alert-${alert.type}`]" role="alert">
      <i :class="icon"></i>
      <span>{{ alert.message }}</span>
      <button type="button" aria-label="Fechar alerta" @click="close">
        <i class="bi bi-x-lg"></i>
      </button>
    </div>
  </Transition>
</template>

<script>
import { cartState } from "@/store/cart";

export default {
  name: "AlertComponent",
  data: () => ({ timer: null }),
  computed: {
    alert: () => cartState.alert,
    icon() {
      const icons = {
        success: "bi bi-check-circle-fill",
        error: "bi bi-x-circle-fill",
        warning: "bi bi-exclamation-triangle-fill",
        info: "bi bi-info-circle-fill",
      };
      return icons[this.alert?.type] || icons.info;
    },
  },
  watch: {
    "alert.id"(id) {
      if (!id) return;
      clearTimeout(this.timer);
      this.timer = setTimeout(this.close, 4500);
    },
  },
  methods: {
    close() {
      cartState.alert = null;
      clearTimeout(this.timer);
    },
  },
  beforeUnmount() {
    clearTimeout(this.timer);
  },
};
</script>

<style scoped>
.alert-toast { position:fixed; top:92px; right:24px; z-index:1000; min-width:300px; max-width:min(420px, calc(100vw - 32px)); display:grid; grid-template-columns:20px 1fr 24px; gap:10px; align-items:center; padding:14px 14px; border-radius:10px; color:#fff; box-shadow:0 12px 30px #0b1f3a33; }
.alert-success { background:#198754; }.alert-warning { background:#d97706; }.alert-error { background:#dc3545; }.alert-info { background:#1769aa; }
.alert-toast button { width:24px; height:24px; border:0; border-radius:50%; background:#ffffff22; color:#fff; display:grid; place-items:center; }
.alert-enter-active,.alert-leave-active { transition:.25s ease; }.alert-enter-from,.alert-leave-to { opacity:0; transform:translateY(-8px); }
@media(max-width:800px){.alert-toast{top:132px;right:16px}}
</style>
