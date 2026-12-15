<template>
  <transition name="alert-fade">
    <div
      v-if="visible"
      :class="['tgelato-alert', `tgelato-alert--${normalizedType}`]"
      role="alert"
      aria-live="polite"
    >
      <div class="tgelato-alert__icon">
        <i :class="iconClass" aria-hidden="true"></i>
      </div>
      <div class="tgelato-alert__content">
        <strong v-if="resolvedTitle" class="tgelato-alert__title">
          {{ resolvedTitle }}
        </strong>
        <p v-if="message" class="tgelato-alert__message mb-0">
          {{ message }}
        </p>
        <ul v-if="items && items.length" class="tgelato-alert__list mb-0 mt-1">
          <li v-for="(item, index) in items" :key="index">{{ item }}</li>
        </ul>
      </div>
      <button
        v-if="dismissible"
        type="button"
        class="tgelato-alert__close"
        aria-label="Fechar alerta"
        @click="$emit('close')"
      >
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>
    </div>
  </transition>
</template>

<script>
const ALERT_CONFIG = {
  success: {
    icon: "bi bi-check-circle-fill",
    defaultTitle: "Sucesso",
  },
  info: {
    icon: "bi bi-info-circle-fill",
    defaultTitle: "Informação",
  },
  warning: {
    icon: "bi bi-exclamation-triangle-fill",
    defaultTitle: "Atenção",
  },
  error: {
    icon: "bi bi-x-octagon-fill",
    defaultTitle: "Erro",
  },
};

export default {
  name: "AlertMessageComponent",
  emits: ["close"],
  props: {
    visible: {
      type: Boolean,
      default: true,
    },
    type: {
      type: String,
      default: "info",
      validator: (val) => ["success", "info", "warning", "error"].includes(val),
    },
    title: {
      type: String,
      default: "",
    },
    message: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default: () => [],
    },
    dismissible: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    normalizedType() {
      return ALERT_CONFIG[this.type] ? this.type : "info";
    },
    iconClass() {
      return ALERT_CONFIG[this.normalizedType].icon;
    },
    resolvedTitle() {
      return this.title || ALERT_CONFIG[this.normalizedType].defaultTitle;
    },
  },
};
</script>

<style scoped>
.tgelato-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  padding: 0.95rem 1.15rem;
  border-radius: 0.85rem;
  border: 1px solid transparent;
  border-left-width: 5px;
  box-shadow: 0 8px 20px rgba(59, 31, 43, 0.08);
  text-align: left;
}

.tgelato-alert__icon {
  font-size: 1.3rem;
  line-height: 1.2;
  flex-shrink: 0;
  margin-top: 0.05rem;
}

.tgelato-alert__content {
  flex: 1;
}

.tgelato-alert__title {
  display: block;
  font-size: 0.95rem;
  margin-bottom: 0.15rem;
}

.tgelato-alert__message {
  font-size: 0.92rem;
  line-height: 1.4;
}

.tgelato-alert__list {
  padding-left: 1.2rem;
  font-size: 0.88rem;
}

.tgelato-alert__close {
  background: transparent;
  border: 0;
  color: inherit;
  opacity: 0.7;
  cursor: pointer;
  padding: 0.15rem 0.35rem;
  line-height: 1;
  border-radius: 0.4rem;
  transition: opacity 0.2s ease, background-color 0.2s ease;
}

.tgelato-alert__close:hover {
  opacity: 1;
  background-color: rgba(0, 0, 0, 0.06);
}

.tgelato-alert--success {
  background-color: #eafaf5;
  border-color: #9ae6d0;
  border-left-color: #1f8a70;
  color: #135343;
}

.tgelato-alert--info {
  background-color: #eef6ff;
  border-color: #b6d4fe;
  border-left-color: #0d6efd;
  color: #084298;
}

.tgelato-alert--warning {
  background-color: #fff6e6;
  border-color: #ffd591;
  border-left-color: #d97706;
  color: #7c3f00;
}

.tgelato-alert--error {
  background-color: #fdf0f3;
  border-color: #f5b5c4;
  border-left-color: #c92a54;
  color: #7d1532;
}

.alert-fade-enter-active,
.alert-fade-leave-active {
  transition: all 0.25s ease;
}

.alert-fade-enter-from,
.alert-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
