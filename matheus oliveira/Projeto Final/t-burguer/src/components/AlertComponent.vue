<template>
  <div
    class="alerta"
    :class="`alerta--${tipo}`"
    :role="tipo === 'erro' || tipo === 'alerta' ? 'alert' : 'status'"
  >
    <div class="alerta__icone" aria-hidden="true">
      <i class="bi" :class="icone"></i>
    </div>
    <div class="alerta__corpo">
      <strong v-if="titulo" class="alerta__titulo">{{ titulo }}</strong>
      <p v-if="mensagem" class="alerta__mensagem">{{ mensagem }}</p>
      <ul v-if="itens.length" class="alerta__lista">
        <li v-for="item in itens" :key="item">{{ item }}</li>
      </ul>
      <div v-if="$slots.default" class="alerta__acoes"><slot /></div>
    </div>
    <button
      v-if="fechavel"
      type="button"
      class="alerta__fechar"
      aria-label="Fechar aviso"
      @click="$emit('fechar')"
    >
      <i class="bi bi-x-lg"></i>
    </button>
  </div>
</template>

<script>
const ICONES = {
  erro: "bi-x-octagon-fill",
  alerta: "bi-exclamation-triangle-fill",
  info: "bi-info-circle-fill",
  sucesso: "bi-check-circle-fill",
};

/**
 * Alerta dinâmico. Cada tipo tem um layout próprio (não só outra cor):
 *  - erro:    bloco sólido, ícone em coluna lateral escura, animação de "tremida"
 *  - alerta:  fundo âmbar com faixa grossa à esquerda
 *  - info:    contorno tracejado com ícone em círculo
 *  - sucesso: cartão claro com barra de destaque na base
 */
export default {
  name: "AlertComponent",
  props: {
    tipo: {
      type: String,
      default: "info",
      validator: (v) => ["erro", "alerta", "info", "sucesso"].includes(v),
    },
    titulo: { type: String, default: "" },
    mensagem: { type: String, default: "" },
    itens: { type: Array, default: () => [] },
    fechavel: { type: Boolean, default: false },
  },
  emits: ["fechar"],
  computed: {
    icone() {
      return ICONES[this.tipo];
    },
  },
};
</script>

<style scoped>
.alerta {
  position: relative;
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
  text-align: left;
  border-radius: var(--raio);
  padding: 0.9rem 1rem;
  font-size: 0.95rem;
  line-height: 1.4;
}
.alerta__icone {
  flex: none;
  font-size: 1.4rem;
  line-height: 1;
  padding-top: 0.1rem;
}
.alerta__corpo {
  flex: 1;
  min-width: 0;
}
.alerta__titulo {
  display: block;
  font-family: var(--fonte-titulo);
  font-weight: 500;
  font-size: 1.02rem;
}
.alerta__mensagem {
  margin: 0.15rem 0 0;
}
.alerta__lista {
  margin: 0.4rem 0 0;
  padding-left: 1.15rem;
}
.alerta__acoes {
  margin-top: 0.65rem;
}
.alerta__fechar {
  flex: none;
  border: 0;
  background: transparent;
  color: inherit;
  opacity: 0.65;
  padding: 0.15rem 0.3rem;
  margin: -0.2rem -0.3rem 0 0;
  border-radius: 6px;
}
.alerta__fechar:hover {
  opacity: 1;
  background: rgba(0, 0, 0, 0.08);
}

/* ERRO: bloco sólido com coluna de ícone */
.alerta--erro {
  background: #b3123f;
  color: #fff;
  padding-left: 0;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(179, 18, 63, 0.3);
  animation: tremer 0.4s ease-in-out 1;
}
.alerta--erro .alerta__icone {
  align-self: stretch;
  display: flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.22);
  padding: 0 0.9rem;
  margin: -0.9rem 0 -0.9rem 0;
  font-size: 1.6rem;
}
.alerta--erro .alerta__lista {
  opacity: 0.95;
}
.alerta--erro :deep(.btn) {
  --bs-btn-color: #fff;
  --bs-btn-border-color: rgba(255, 255, 255, 0.7);
  --bs-btn-hover-bg: rgba(255, 255, 255, 0.18);
  --bs-btn-hover-border-color: #fff;
  --bs-btn-hover-color: #fff;
}

/* ALERTA: faixa grossa lateral */
.alerta--alerta {
  background: #fff6dd;
  color: #5c4300;
  border: 1px solid #f1d98a;
  border-left: 8px solid #f2a900;
}
.alerta--alerta .alerta__icone {
  color: #d98f00;
}

/* INFO: contorno tracejado, ícone em círculo */
.alerta--info {
  background: #f4f9ff;
  color: #1c3d63;
  border: 2px dashed #8dbaf0;
}
.alerta--info .alerta__icone {
  width: 2.2rem;
  height: 2.2rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #2f80ed;
  color: #fff;
  font-size: 1.15rem;
  padding: 0;
}

/* SUCESSO: cartão claro com barra inferior */
.alerta--sucesso {
  background: #effaf2;
  color: #14532d;
  border: 1px solid #bfe8cb;
  border-bottom: 5px solid #22a559;
  box-shadow: 0 4px 14px rgba(34, 165, 89, 0.12);
}
.alerta--sucesso .alerta__icone {
  color: #22a559;
  font-size: 1.6rem;
}

@keyframes tremer {
  0%,
  100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .alerta--erro {
    animation: none;
  }
}
</style>
