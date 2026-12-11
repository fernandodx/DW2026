<template>
  <section>
    <router-link to="/menu" class="btn btn-link text-pizza px-0 mb-3">
      <i class="bi bi-arrow-left me-1" aria-hidden="true"></i>Voltar ao cardápio
    </router-link>
    <LoadingComponent v-if="loading" label="Carregando os detalhes da pizza..." />
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    <PedidoComponent v-else-if="pizza" :pizza="pizza" />
  </section>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import PedidoComponent from "@/components/PedidoComponent.vue";
import { apiRequest, getApiErrorMessage } from "@/services/api";

export default {
  name: "ConfiguracaoPedidoView",
  components: { LoadingComponent, PedidoComponent },
  inject: ["notify"],
  data() {
    return {
      pizza: null,
      loading: true,
      error: "",
    };
  },
  async mounted() {
    await this.carregarPizza();
  },
  methods: {
    async carregarPizza() {
      this.loading = true;
      this.error = "";
      try {
        this.pizza = await apiRequest(
          `/pizzas/${encodeURIComponent(this.$route.params.id)}`
        );
      } catch (error) {
        this.error = "Não foi possível encontrar essa pizza.";
        this.notify({
          type: "danger",
          message: `Erro ao carregar a pizza: ${getApiErrorMessage(error)}`,
        });
      } finally {
        this.loading = false;
      }
    },
  },
  watch: {
    "$route.params.id": "carregarPizza",
  },
};
</script>
