<template>
  <div
    v-if="mensagem"
    class="alert"
    :class="classeAlerta[tipo]"
    :role="tipo === 'erro' || tipo === 'aviso' ? 'alert' : 'status'"
  >
    <i :class="iconeAlerta[tipo]" class="bi me-2" aria-hidden="true"></i>
    {{ mensagem }}
  </div>
</template>

<script>
export default {
  name: "AlertaComponent",
  props: {
    tipo: { type: String, default: "informacao" },
    mensagem: { type: String, default: "" },
  },
  data() {
    return {
      classeAlerta: {
        erro: "alert-danger",
        aviso: "alert-warning",
        informacao: "alert-info",
        sucesso: "alert-success",
      },
      iconeAlerta: {
        erro: "bi-x-circle-fill",
        aviso: "bi-exclamation-triangle-fill",
        informacao: "bi-info-circle-fill",
        sucesso: "bi-check-circle-fill",
      },
    };
  },
};
</script>
