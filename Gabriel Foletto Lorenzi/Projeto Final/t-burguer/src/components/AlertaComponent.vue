<template>
  <div
    v-if="visivel && mensagem"
    class="alert d-flex align-items-start gap-2 py-2 mb-3"
    :class="[config.classe, { 'alert-dismissible': fechavel }]"
    role="alert"
  >
    <i class="bi mt-1" :class="config.icone"></i>
    <div class="flex-grow-1">{{ mensagem }}</div>
    <button
      v-if="fechavel"
      type="button"
      class="btn-close"
      aria-label="Fechar"
      @click="fechar"
    ></button>
  </div>
</template>

<script>
// Alerta que muda de cor e ícone conforme o tipo:
// sucesso, erro, aviso ou info.
const TIPOS = {
  sucesso: { classe: "alert-success", icone: "bi-check-circle-fill" },
  erro: { classe: "alert-danger", icone: "bi-x-octagon-fill" },
  aviso: { classe: "alert-warning", icone: "bi-exclamation-triangle-fill" },
  info: { classe: "alert-info", icone: "bi-info-circle-fill" },
};

export default {
  name: "AlertaComponent",
  props: {
    tipo: {
      type: String,
      default: "info",
      validator: (valor) => Object.keys(TIPOS).includes(valor),
    },
    mensagem: { type: String, default: "" },
    fechavel: { type: Boolean, default: true },
    // tempo em ms para sumir sozinho (0 = fica até o usuário fechar)
    duracao: { type: Number, default: 0 },
  },
  emits: ["fechar"],
  data() {
    return { visivel: true, timer: null };
  },
  computed: {
    config() {
      return TIPOS[this.tipo];
    },
  },
  watch: {
    // cada mensagem nova reabre o alerta e reinicia a contagem
    mensagem: {
      immediate: true,
      handler() {
        this.visivel = true;
        this.agendarFechamento();
      },
    },
  },
  methods: {
    agendarFechamento() {
      clearTimeout(this.timer);
      if (this.duracao > 0) {
        this.timer = setTimeout(this.fechar, this.duracao);
      }
    },
    fechar() {
      this.visivel = false;
      clearTimeout(this.timer);
      this.$emit("fechar");
    },
  },
  beforeUnmount() {
    clearTimeout(this.timer);
  },
};
</script>
