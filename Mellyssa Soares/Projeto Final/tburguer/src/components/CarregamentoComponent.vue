<template>
  <div class="d-flex align-items-center gap-2 py-2" role="status">
    <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
    {{ mensagem }}
  </div>
</template>

<script>
export default {
  name: "CarregamentoComponent",
  props: {
    mensagem: { type: String, default: "Carregando..." },
  },
};
</script>
