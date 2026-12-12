<template>
  <div>
    <div
      class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2"
    >
      <div>
        <h1 class="titulo-pagina h2 mb-1">Personalize seu Sorvete</h1>
        <p class="text-muted mb-0">
          Escolha o recipiente, adicione coberturas deliciosas e bebidas geladas
        </p>
      </div>
      <router-link to="/" class="btn btn-outline-secondary btn-sm fw-bold">
        <i class="bi bi-arrow-left me-1"></i>
        Voltar ao Cardápio
      </router-link>
    </div>

    <pedido-component :sorvete="sorveteSelecionado" />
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
      sorveteSelecionado: null,
    };
  },
  mounted() {
    const query = this.$route.query;
    if (query.sorvete) {
      try {
        const decodeJson = decodeURIComponent(query.sorvete);
        this.sorveteSelecionado = JSON.parse(decodeJson);
      } catch (error) {
        this.sorveteSelecionado = null;
      }
    }
  },
};
</script>
