<template>
  <div
    :class="[
      'loading-sorveteria',
      inline ? 'd-inline-flex align-items-center gap-2' : 'loading-bloco',
    ]"
    role="status"
    aria-live="polite"
  >
    <div :class="['spinner-border', 'loading-spinner', tamanhoClasse]"></div>
    <span v-if="mensagem" :class="['loading-texto', inline ? 'small' : 'mt-2']">
      {{ mensagem }}
    </span>
  </div>
</template>

<script>
export default {
  name: "LoadingComponent",
  props: {
    mensagem: {
      type: String,
      default: "Carregando...",
    },
    tamanho: {
      type: String,
      default: "md",
    },
    inline: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    tamanhoClasse() {
      if (this.tamanho === "sm") return "spinner-border-sm";
      if (this.tamanho === "lg") return "loading-lg";
      return "";
    },
  },
};
</script>

<style scoped>
.loading-bloco {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1rem;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 16px;
  border: 1px solid #f7d6e0;
}

.loading-spinner {
  color: #d6336c;
}

.loading-lg {
  width: 3rem;
  height: 3rem;
}

.loading-texto {
  color: #6b3b4e;
  font-weight: 600;
}
</style>
