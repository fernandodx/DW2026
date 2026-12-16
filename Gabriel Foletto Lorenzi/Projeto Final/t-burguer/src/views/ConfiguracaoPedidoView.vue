<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Personalize seu pedido</h1>
      <router-link to="/" class="btn btn-outline-secondary btn-sm"
        >Voltar</router-link
      >
    </div>
    <pedido-component :pizza="pizzaSelecionada" />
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
      pizzaSelecionada: null,
    };
  },
  mounted() {
    const query = this.$route.query;
    if (query.pizza) {
      const decodeJson = decodeURIComponent(query.pizza);
      this.pizzaSelecionada = JSON.parse(decodeJson);
    }
  },
};
</script>
