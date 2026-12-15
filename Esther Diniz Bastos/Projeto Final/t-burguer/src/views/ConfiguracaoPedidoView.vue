<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 fw-bold mb-0">Configurar Pedido — DM Distribuidor</h1>
      <router-link to="/menu" class="btn btn-sm btn-outline-secondary rounded-pill px-3">
        ← Voltar ao catálogo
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
      } catch (erro) {
        this.produtoSelecionado = null;
      }
    }
  },
};
</script>
