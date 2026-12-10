<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Personalize seu pedido</h1>
      <router-link to="/" class="btn btn-outline-warning fw-bold">
        Voltar
      </router-link>
    </div>
    <pedido-component :burguer="hamburguerSelecionado" />
  </div>
</template>

<script>
import PedidoComponent from "@/components/PedidoComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: {
    PedidoComponent,
  },
  data() {
    return {
      hamburguerSelecionado: null,
    };
  },
  mounted() {
    const query = this.$route.query;
    if (query.burguer) {
      const decodeJson = decodeURIComponent(query.burguer);
      this.hamburguerSelecionado = JSON.parse(decodeJson);
    }
  },
};
</script>
