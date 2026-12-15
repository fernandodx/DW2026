<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h2 class="h3 fw-bold mb-1">Personalize seu Gelato</h2>
        <p class="text-muted small mb-0">
          Escolha o recipiente, adicione coberturas e acompanhe com uma bebida.
        </p>
      </div>
      <router-link to="/" class="btn btn-outline-secondary btn-sm">
        <i class="bi bi-arrow-left me-1" aria-hidden="true"></i>
        Voltar ao Cardápio
      </router-link>
    </div>

    <div v-if="erroParametro" class="mx-auto" style="max-width: 720px">
      <alert-message-component
        type="warning"
        title="Nenhum sabor selecionado"
        message="Escolha primeiro um gelato no cardápio para montar seu pedido."
        :dismissible="false"
      />
      <div class="mt-3">
        <router-link to="/" class="btn btn-sm tgelato-btn-voltar">
          Ir para o Cardápio
        </router-link>
      </div>
    </div>

    <pedido-component v-else :gelato="gelatoSelecionado" />
  </div>
</template>

<script>
import AlertMessageComponent from "@/components/AlertMessageComponent.vue";
import PedidoComponent from "@/components/PedidoComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: {
    AlertMessageComponent,
    PedidoComponent,
  },
  data() {
    return {
      gelatoSelecionado: null,
      erroParametro: false,
    };
  },
  mounted() {
    const query = this.$route.query;
    const rawGelato = query.gelato || query.burguer;
    if (rawGelato) {
      try {
        const decodeJson = decodeURIComponent(rawGelato);
        this.gelatoSelecionado = JSON.parse(decodeJson);
      } catch (_) {
        this.erroParametro = true;
      }
    } else {
      this.erroParametro = true;
    }
  },
};
</script>

<style scoped>
.tgelato-btn-voltar {
  background-color: #d6336c;
  color: #ffffff;
  font-weight: 600;
}
</style>
