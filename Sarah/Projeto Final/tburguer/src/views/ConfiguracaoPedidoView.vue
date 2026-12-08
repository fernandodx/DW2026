<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div class="text-start">
        <h2 class="font-serif-pizza h3 fw-bold mb-1">Personalize sua Pizza</h2>
        <p class="text-muted small mb-0">
          Escolha o tamanho, tipo de massa, bordas recheadas e bebidas.
        </p>
      </div>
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
  created() {
    this.carregarPizzaDaRota();
  },
  watch: {
    "$route.query": {
      deep: true,
      handler() {
        this.carregarPizzaDaRota();
      },
    },
  },
  methods: {
    carregarPizzaDaRota() {
      const query = this.$route.query;
      const rawPizza = query.pizza || query.burguer;
      if (rawPizza) {
        try {
          const decodeJson = decodeURIComponent(rawPizza);
          this.pizzaSelecionada = JSON.parse(decodeJson);
        } catch {
          this.pizzaSelecionada = null;
        }
      } else {
        this.pizzaSelecionada = null;
      }
    },
  },
};
</script>
