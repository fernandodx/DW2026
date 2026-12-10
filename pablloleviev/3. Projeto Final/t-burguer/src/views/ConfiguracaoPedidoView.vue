<template>
  <div>
    <h1 class="h3 mb-4">Personalize seu pedido</h1>
    <pedido-component :item="itemSelecionado" />
  </div>
</template>

<script>
import PedidoComponent from "@/components/PedidoComponent.vue";
import { alertar } from "@/services/ui";

export default {
  name: "ConfiguracaoPedidoView",
  components: { PedidoComponent },
  data() {
    return { itemSelecionado: null };
  },
  mounted() {
    const q = this.$route.query;
    if (q.item) {
      this.itemSelecionado = JSON.parse(decodeURIComponent(q.item));
    } else {
      alertar("info", "Escolha um item no cardápio para começar o pedido.");
      this.$router.replace("/menu");
    }
  },
};
</script>
