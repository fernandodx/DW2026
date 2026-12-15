<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Monte seu pedido</h1>
      <router-link to="/" class="btn btn-outline-light btn-sm">
        <i class="bi bi-arrow-left me-1"></i>Voltar ao cardápio
      </router-link>
    </div>

    <pedido-component v-if="drinkSelecionado" :drink="drinkSelecionado" />

    <alert-component
      v-else
      tipo="info"
      titulo="Nenhum drink selecionado"
      mensagem="Escolha um drink no cardápio para montar o seu pedido."
      class="mx-auto"
      style="max-width: 700px"
    />
  </div>
</template>

<script>
import PedidoComponent from "@/components/PedidoComponent.vue";
import AlertComponent from "@/components/AlertComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: {
    PedidoComponent,
    AlertComponent,
  },
  data() {
    return {
      drinkSelecionado: null,
    };
  },
  created() {
    const query = this.$route.query;
    if (query.drink) {
      try {
        this.drinkSelecionado = JSON.parse(decodeURIComponent(query.drink));
      } catch (e) {
        this.drinkSelecionado = null;
      }
    }
  },
};
</script>
