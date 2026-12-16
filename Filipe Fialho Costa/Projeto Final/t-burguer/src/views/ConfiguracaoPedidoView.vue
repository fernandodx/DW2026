<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 fw-bold mb-0">
        <i class="bi bi-sliders text-info me-2"></i>Personalize seu pedido
      </h1>
      <router-link to="/menu" class="btn btn-outline-secondary btn-sm">
        <i class="bi bi-arrow-left me-1"></i>Voltar ao catálogo
      </router-link>
    </div>

    <pedido-component :produto="produtoSelecionado" />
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
      produtoSelecionado: null,
    };
  },
  mounted() {
    const query = this.$route.query;
    if (query.produto) {
      try {
        const decodeJson = decodeURIComponent(query.produto);
        this.produtoSelecionado = JSON.parse(decodeJson);
      } catch (error) {
        console.error("Erro ao ler dados do produto selecionado:", error);
      }
    }
  },
};
</script>