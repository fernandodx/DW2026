<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Personalize seu carro</h1>
      <router-link to="/" class="btn btn-outline-warning btn-sm">
        <i class="bi bi-arrow-left"></i>
        Voltar ao catálogo
      </router-link>
    </div>
    <pedido-component :car="carSelecionado" />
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
      carSelecionado: null,
    };
  },
  mounted() {
    const query = this.$route.query;
    if (query.car) {
      const decodeJson = decodeURIComponent(query.car);
      this.carSelecionado = JSON.parse(decodeJson);
    }
  },
};
</script>
