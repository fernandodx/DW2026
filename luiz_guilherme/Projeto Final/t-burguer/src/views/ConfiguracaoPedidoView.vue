<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 fw-bold mb-0">
        <i class="bi bi-sliders text-danger me-2"></i>Personalize sua Pizza
      </h1>
      <router-link to="/" class="btn btn-outline-secondary btn-sm">
        <i class="bi bi-arrow-left me-1"></i>Voltar ao Cardápio
      </router-link>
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
    } else {
      this.$router.push("/");
    }
  },
};
</script>