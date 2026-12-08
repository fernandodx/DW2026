<template>
  <div
    class="alerta d-flex gap-3 text-start"
    :class="['alerta-' + tipo, config.classe]"
    role="alert"
  >
    <i class="bi alerta-icone" :class="config.icone"></i>

    <div class="flex-grow-1">
      <!-- Erro: título em destaque com faixa -->
      <strong v-if="titulo" class="d-block alerta-titulo">{{ titulo }}</strong>

      <p v-if="mensagem" class="mb-0">{{ mensagem }}</p>

      <!-- Alerta: mostra lista de itens (ex.: campos obrigatórios) -->
      <ul v-if="itens.length" class="mb-0 mt-1 ps-3">
        <li v-for="item in itens" :key="item">{{ item }}</li>
      </ul>

      <slot />
    </div>

    <button
      v-if="fechavel"
      type="button"
      class="btn-close btn-sm"
      aria-label="Fechar"
      @click="$emit('fechar')"
    ></button>
  </div>
</template>

<script>
// Componente de alerta dinâmico: o layout muda conforme o "tipo".
// - erro:    fundo vermelho forte, ícone de X, título em caixa alta
// - alerta:  amarelo com borda lateral grossa, ideal para listas
// - info:    azul claro, compacto
// - sucesso: verde com ícone de check
const TIPOS = {
  erro: { icone: "bi-x-octagon-fill", classe: "alert alert-danger" },
  alerta: {
    icone: "bi-exclamation-triangle-fill",
    classe: "alert alert-warning",
  },
  info: { icone: "bi-info-circle-fill", classe: "alert alert-info py-2" },
  sucesso: { icone: "bi-check-circle-fill", classe: "alert alert-success" },
};

export default {
  name: "AlertaComponent",
  props: {
    tipo: {
      type: String,
      default: "info",
      validator: (v) => Object.keys(TIPOS).includes(v),
    },
    titulo: { type: String, default: "" },
    mensagem: { type: String, default: "" },
    itens: { type: Array, default: () => [] },
    fechavel: { type: Boolean, default: false },
  },
  emits: ["fechar"],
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
}
.alerta-icone {
  font-size: 1.4rem;
  line-height: 1;
}
.alerta-erro {
  border: 2px solid #b02a37;
  box-shadow: 0 4px 14px rgba(176, 42, 55, 0.2);
}
.alerta-erro .alerta-titulo {
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.85rem;
}
.alerta-alerta {
  border: 0;
  border-left: 6px solid #e0a800;
}
.alerta-info {
  border: 1px dashed #3d8bfd;
  font-size: 0.92rem;
}
.alerta-info .alerta-icone {
  font-size: 1.1rem;
}
.alerta-sucesso {
  border: 0;
  border-left: 6px solid #198754;
}
</style>
