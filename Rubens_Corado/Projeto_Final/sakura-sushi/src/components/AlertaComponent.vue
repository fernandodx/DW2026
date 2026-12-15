<template>
  <div
    class="alerta"
    :class="`alerta--${tipoValido}`"
    :role="tipoValido === 'erro' || tipoValido === 'alerta' ? 'alert' : 'status'"
    :aria-live="tipoValido === 'erro' ? 'assertive' : 'polite'"
  >
    <i class="alerta__icone bi" :class="config.icone" aria-hidden="true"></i>
    <div class="alerta__conteudo">
      <strong v-if="titulo || config.rotulo" class="alerta__titulo">
        {{ titulo || config.rotulo }}
      </strong>
      <p v-if="mensagem" class="alerta__mensagem">{{ mensagem }}</p>
      <ul v-if="itens && itens.length" class="alerta__itens">
        <li v-for="item in itens" :key="item">{{ item }}</li>
      </ul>
      <slot />
    </div>
    <button
      v-if="fechavel"
      type="button"
      class="alerta__fechar"
      aria-label="Fechar"
      @click="$emit('fechar')"
    >
      <i class="bi bi-x-lg" aria-hidden="true"></i>
    </button>
    <span
      v-if="duracao > 0"
      class="alerta__tempo"
      :style="{ animationDuration: `${duracao}ms` }"
    ></span>
  </div>
</template>

<script>
/**
 * Alerta dinâmico: o mesmo componente muda de cor, ícone e rótulo
 * conforme o "tipo". Usado tanto dentro das telas (ex.: campos
 * obrigatórios) quanto nas notificações flutuantes (toasts).
 */
const TIPOS = {
  erro: { icone: "bi-x-octagon-fill", rotulo: "Erro" },
  alerta: { icone: "bi-exclamation-triangle-fill", rotulo: "Atenção" },
  info: { icone: "bi-info-circle-fill", rotulo: "Informação" },
  sucesso: { icone: "bi-check-circle-fill", rotulo: "Sucesso" },
};

export default {
  name: "AlertaComponent",
  emits: ["fechar"],
  props: {
    tipo: {
      type: String,
      default: "info",
      validator: (valor) => Object.keys(TIPOS).includes(valor),
    },
    titulo: { type: String, default: "" },
    mensagem: { type: String, default: "" },
    itens: { type: Array, default: () => [] },
    fechavel: { type: Boolean, default: false },
    duracao: { type: Number, default: 0 },
  },
  computed: {
    tipoValido() {
      return TIPOS[this.tipo] ? this.tipo : "info";
    },
    config() {
      return TIPOS[this.tipoValido];
    },
  },
};
</script>

<style scoped>
.alerta {
  position: relative;
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  text-align: left;
  padding: 0.85rem 1rem;
  border-radius: 10px;
  border: 1px solid transparent;
  border-left-width: 6px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(27, 20, 20, 0.06);
}
.alerta__icone {
  font-size: 1.35rem;
  line-height: 1.2;
  flex-shrink: 0;
}
.alerta__conteudo {
  flex: 1;
  min-width: 0;
}
.alerta__titulo {
  display: block;
  font-size: 0.98rem;
}
.alerta__mensagem {
  margin: 0.15rem 0 0;
  font-size: 0.92rem;
}
.alerta__itens {
  margin: 0.35rem 0 0;
  padding-left: 1.1rem;
  font-size: 0.92rem;
}
.alerta__fechar {
  background: none;
  border: 0;
  padding: 0.1rem 0.25rem;
  color: inherit;
  opacity: 0.6;
  cursor: pointer;
}
.alerta__fechar:hover,
.alerta__fechar:focus-visible {
  opacity: 1;
}
.alerta__tempo {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  width: 100%;
  background: currentColor;
  opacity: 0.35;
  transform-origin: left;
  animation: encolher linear forwards;
}
@keyframes encolher {
  to {
    transform: scaleX(0);
  }
}

/* Um layout para cada tipo */
.alerta--erro {
  background: #fdecee;
  border-color: #f3b8c0;
  border-left-color: #b00020;
  color: #7a0016;
}
.alerta--erro .alerta__icone {
  color: #b00020;
}

.alerta--alerta {
  background: #fff6dc;
  border-color: #f1d998;
  border-left-color: #d99a00;
  color: #6b4b00;
}
.alerta--alerta .alerta__icone {
  color: #d99a00;
}

.alerta--info {
  background: #eaf2fb;
  border-color: #bcd4ef;
  border-left-color: #1f5fa8;
  color: #163f6e;
}
.alerta--info .alerta__icone {
  color: #1f5fa8;
}

.alerta--sucesso {
  background: #e9f6ec;
  border-color: #b5dcc0;
  border-left-color: #2e7d4f;
  color: #1c5135;
}
.alerta--sucesso .alerta__icone {
  color: #2e7d4f;
}
</style>
