<template>
  <main class="container page-section">
    <router-link to="/" class="back-link">
      <i class="bi bi-arrow-left"></i> Voltar aos produtos
    </router-link>
    <h1 class="page-title mt-3 mb-4">Compra do produto</h1>
    <LoadingComponent :show="loading" message="Carregando produto..." />
    <AlertComponent
      :show="!!alert.message"
      :type="alert.type"
      :message="alert.message"
      @close="alert.message = ''"
    />
    <PedidoComponent
      v-if="product"
      :product="product"
      @created="orderCreated"
    />
  </main>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import PedidoComponent from "@/components/PedidoComponent.vue";
import { api } from "@/services/api";

export default {
  name: "ConfiguracaoPedidoView",
  components: { AlertComponent, LoadingComponent, PedidoComponent },
  data() {
    return {
      product: null,
      loading: false,
      alert: { type: "info", message: "" },
    };
  },
  methods: {
    async loadProduct() {
      this.loading = true;
      try {
        this.product = await api.get(`/products/${this.$route.params.id}`);
      } catch (error) {
        this.alert = {
          type: "error",
          message: "Não foi possível localizar esse produto.",
        };
      } finally {
        this.loading = false;
      }
    },
    orderCreated() {
      this.$router.push({ name: "orders", query: { created: "1" } });
    },
  },
  mounted() {
    this.loadProduct();
  },
};
</script>
