<template>
  <div
    v-if="visivel" class="alerta-dinamico rounded-3 p-3 mb-4 shadow-sm d-flex align-items-start justify-content-between gap-3"
    :class="classeLayout" role="alert"
  >
    <div class="d-flex align-items-start gap-3">
      <span class="alerta-icone fs-4 lh-1">{{ icone }}</span>
      <div>
        <h4 class="h6 fw-bold mb-1">{{ tituloExibicao }}</h4>
        <p class="mb-0 small">{{ mensagem }}</p>
        <ul v-if="listaItens && listaItens.length > 0" class="mb-0 mt-1 ps-3 small fw-semibold">
          <li v-for="(item, index) in listaItens" :key="index">{{ item }}</li>
        </ul>
      </div>
    </div>
    <button
      type="button" class="btn-close" aria-label="Fechar"
      @click="$emit('fechar')"
    ></button>
  </div>
</template>

<script>
export default {
  name: "AlertaComponent",
  emits: ["fechar"],
  props: {
    visivel: {
      type: Boolean,
      default: false,
    },
    tipo: {
      type: String,
      default: "info",
      validator: (val) => ["erro", "alerta", "info"].includes(val),
    },
    titulo: {
      type: String,
      default: "",
    },
    mensagem: {
      type: String,
      required: true,
    },
    listaItens: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    classeLayout() {
      const layouts = {
        erro: "layout-erro",
        alerta: "layout-alerta",
        info: "layout-info",
      };
      return layouts[this.tipo] || "layout-info";
    },
    icone() {
      const icones = {
        erro: "",
        alerta: "",
        info: "ℹ",
      };
      return icones[this.tipo] || "ℹ";
    },
    tituloExibicao() {
      if (this.titulo) return this.titulo;
      const padroes = {
        erro: "Erro na operação",
        alerta: "Atenção aos dados",
        info: "Informação",
      };
      return padroes[this.tipo];
    },
  },
};
</script>

<style scoped>
.alerta-dinamico {
  transition: all 0.25s ease;
}

.layout-erro {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-left: 6px solid #dc2626;
  color: #7f1d1d;
}

.layout-alerta {
  background-color: #fffbeb;
  border: 1px solid #fde68a;
  border-left: 6px solid #d97706;
  color: #78350f;
}

.layout-info {
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  border-left: 6px solid #004aad;
  color: #1e3a8a;
}
</style>
