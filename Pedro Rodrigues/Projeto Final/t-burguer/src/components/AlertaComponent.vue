<template>
  <div
    v-if="mensagem"
    class="alert alert-dismissible d-flex align-items-start gap-2 text-start"
    :class="'alert-' + tipo"
    role="alert"
  >
    <i class="bi fs-5" :class="icone"></i>
    <div>
      <strong>{{ titulo }}</strong> {{ mensagem }}
      <ul v-if="itens.length > 0" class="mb-0 mt-1">
        <li v-for="item in itens" :key="item">{{ item }}</li>
      </ul>
    </div>
    <button
      type="button"
      class="btn-close"
      aria-label="Fechar"
      @click="$emit('fechar')"
    ></button>
  </div>
</template>

<script>
export default {
  name: "AlertaComponent",
  props: {
    mensagem: { type: String, default: "" },
    tipo: {
      type: String,
      default: "info",
      validator: (valor) =>
        ["success", "danger", "warning", "info"].includes(valor),
    },
    // Lista opcional exibida abaixo da mensagem (ex.: campos obrigatórios)
    itens: { type: Array, default: () => [] },
  },
  emits: ["fechar"],
  computed: {
    titulo() {
      const titulos = {
        success: "Sucesso!",
        danger: "Erro!",
        warning: "Atenção!",
        info: "Informação:",
      };
      return titulos[this.tipo];
    },
    icone() {
      const icones = {
        success: "bi-check-circle-fill",
        danger: "bi-x-octagon-fill",
        warning: "bi-exclamation-triangle-fill",
        info: "bi-info-circle-fill",
      };
      return icones[this.tipo];
    },
  },
};
</script>
