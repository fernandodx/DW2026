<template>
  <div
    :class="['loading-box', { 'loading-box--inline': inline }]"
    role="status"
    aria-live="polite"
  >
    <div
      :class="['spinner-border loading-spinner', tamanhoClasse]"
      aria-hidden="true"
    ></div>
    <span class="loading-texto">{{ mensagem }}</span>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    mensagem: {
      type: String,
      default: "Carregando informações...",
    },
    tamanho: {
      type: String,
      default: "md",
      validator: (val) => ["sm", "md", "lg"].includes(val),
    },
    inline: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    tamanhoClasse() {
      if (this.tamanho === "sm") return "spinner-border-sm";
      if (this.tamanho === "lg") return "loading-spinner--lg";
      return "";
    },
  },
};
</script>

<style scoped>
.loading-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 2.5rem 1rem;
  border-radius: 0.85rem;
  background: rgba(255, 255, 255, 0.85);
  border: 1px dashed #e5d5c5;
}

.loading-box--inline {
  flex-direction: row;
  padding: 0.5rem 0.75rem;
  border: none;
  background: transparent;
}

.loading-spinner {
  color: #b91c1c;
}

.loading-spinner--lg {
  width: 3rem;
  height: 3rem;
  border-width: 0.3em;
}

.loading-texto {
  font-weight: 600;
  color: #5c4338;
  font-size: 0.95rem;
}
</style>
