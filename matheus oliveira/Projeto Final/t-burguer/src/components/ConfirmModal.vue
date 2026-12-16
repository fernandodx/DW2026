<template>
  <transition name="modal">
    <div
      v-if="aberto"
      class="modal-fundo"
      @click.self="$emit('cancelar')"
      @keydown.esc="$emit('cancelar')"
    >
      <div
        class="modal-caixa"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        tabindex="-1"
        ref="caixa"
      >
        <div class="modal-caixa__icone"><i class="bi bi-trash3-fill"></i></div>
        <h2 id="modal-titulo" class="h5">{{ titulo }}</h2>
        <p class="text-muted mb-4">{{ mensagem }}</p>
        <div class="d-flex gap-2 justify-content-center">
          <button type="button" class="btn btn-outline-secondary" :disabled="carregando" @click="$emit('cancelar')">
            Voltar
          </button>
          <button type="button" class="btn btn-danger" :disabled="carregando" @click="$emit('confirmar')">
            <span v-if="carregando" class="spinner-border spinner-border-sm me-1"></span>
            {{ textoConfirmar }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "ConfirmModal",
  props: {
    aberto: { type: Boolean, default: false },
    titulo: { type: String, default: "Tem certeza?" },
    mensagem: { type: String, default: "" },
    textoConfirmar: { type: String, default: "Confirmar" },
    carregando: { type: Boolean, default: false },
  },
  emits: ["confirmar", "cancelar"],
  watch: {
    aberto(valor) {
      if (valor) this.$nextTick(() => this.$refs.caixa && this.$refs.caixa.focus());
    },
  },
};
</script>

<style scoped>
.modal-fundo {
  position: fixed;
  inset: 0;
  z-index: 1900;
  background: rgba(40, 18, 10, 0.6);
  backdrop-filter: blur(2px);
  display: grid;
  place-items: center;
  padding: 1rem;
}
.modal-caixa {
  background: #fff;
  border-radius: 1.2rem;
  padding: 1.75rem 1.5rem;
  width: min(420px, 100%);
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  outline: none;
}
.modal-caixa__icone {
  width: 3.4rem;
  height: 3.4rem;
  margin: 0 auto 0.8rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #fde8ee;
  color: #c4153f;
  font-size: 1.4rem;
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
