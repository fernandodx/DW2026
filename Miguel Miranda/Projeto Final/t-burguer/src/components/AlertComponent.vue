<template>
  <div
    class="alerta d-flex gap-3 text-start"
    :class="`alerta-${config.classe}`"
    role="alert"
  >
    <i class="bi alerta-icone" :class="config.icone"></i>
    <div class="flex-grow-1">
      <strong class="d-block">{{ titulo || config.tituloPadrao }}</strong>
      <span v-if="mensagem">{{ mensagem }}</span>
      <ul v-if="itens.length" class="mb-0 mt-1 ps-3">
        <li v-for="item in itens" :key="item">{{ item }}</li>
      </ul>
      <div v-if="$slots.default"><slot></slot></div>
    </div>
    <button
      v-if="fechavel"
      type="button"
      class="btn-close btn-close-white"
      aria-label="Fechar"
      @click="$emit('fechar')"
    ></button>
  </div>
</template>

<script>
// Cada tipo tem ícone, título e visual próprios (ver o CSS abaixo).
const TIPOS = {
  sucesso: {
    classe: "sucesso",
    icone: "bi-check-circle-fill",
    tituloPadrao: "Tudo certo!",
  },
  erro: {
    classe: "erro",
    icone: "bi-x-octagon-fill",
    tituloPadrao: "Algo deu errado",
  },
  alerta: {
    classe: "aviso",
    icone: "bi-exclamation-triangle-fill",
    tituloPadrao: "Atenção",
  },
  info: {
    classe: "info",
    icone: "bi-info-circle-fill",
    tituloPadrao: "Informação",
  },
};

export default {
  name: "AlertComponent",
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
  },
  computed: {
    config() {
      return TIPOS[this.tipo];
    },
  },
};
</script>

<style scoped>
.alerta {
  border-radius: 12px;
  padding: 14px 16px;
  font-size: 0.95rem;
}
.alerta-icone {
  font-size: 1.5rem;
  line-height: 1;
}

/* Sucesso: verde menta, borda lateral */
.alerta-sucesso {
  background: rgba(46, 230, 192, 0.12);
  border-left: 6px solid var(--bar-menta);
  color: #d6fff5;
}
.alerta-sucesso .alerta-icone {
  color: var(--bar-menta);
}

/* Erro: fundo vermelho sólido, chama mais atenção */
.alerta-erro {
  background: #8f1d2c;
  border: 2px solid #ff5c6c;
  color: #fff;
  box-shadow: 0 0 18px rgba(255, 92, 108, 0.35);
}

/* Aviso: borda tracejada âmbar */
.alerta-aviso {
  background: rgba(255, 179, 71, 0.1);
  border: 2px dashed var(--bar-ambar);
  color: #ffe2b8;
}
.alerta-aviso .alerta-icone {
  color: var(--bar-ambar);
}

/* Informação: discreto, roxo */
.alerta-info {
  background: rgba(177, 74, 237, 0.12);
  border: 1px solid rgba(177, 74, 237, 0.5);
  color: #ead6ff;
}
.alerta-info .alerta-icone {
  color: #c98bff;
}
</style>
