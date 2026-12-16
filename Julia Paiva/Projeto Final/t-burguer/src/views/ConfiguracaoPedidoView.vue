<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <p class="eyebrow mb-1">Do seu jeito</p>
        <h1 class="h3 fw-bold mb-0">Personalize sua pizza</h1>
      </div>
      <router-link to="/" class="btn btn-outline-secondary btn-sm">Voltar ao cardápio</router-link>
    </div>
    <alert-component
      v-if="!pizzaSelecionada"
      message="Escolha uma pizza no cardápio antes de montar o pedido."
      type="warning"
      :dismissible="false"
    />
    <router-link v-if="!pizzaSelecionada" to="/" class="btn btn-brand">Ver cardápio</router-link>
    <pedido-component v-else :pizza="pizzaSelecionada" />
  </div>
</template>

<script>
import PedidoComponent from "@/components/pedidoComponent.vue";
import AlertComponent from "@/components/AlertComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: { PedidoComponent, AlertComponent },
  data() {
    return {
      pizzaSelecionada: null,
    };
  },
  mounted() {
    if (this.$route.query.pizza) {
      try {
        this.pizzaSelecionada = JSON.parse(this.$route.query.pizza);
      } catch {
        this.pizzaSelecionada = null;
      }
    }
  },
};
</script>

<style scoped>
.eyebrow {
  color: #b94720;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
</style>
