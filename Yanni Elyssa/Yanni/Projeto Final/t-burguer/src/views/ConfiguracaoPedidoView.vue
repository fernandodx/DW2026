<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">
        {{ pedidoEdicao ? "Editar pedido" : "Personalize seu pedido" }}
      </h1>
    </div>

    <pedido-component
      v-if="pronto && gloss"
      :gloss="gloss"
      :pedido-edicao="pedidoEdicao"
    />

    <div v-else-if="pronto" class="mx-auto" style="max-width: 700px">
      <alerta-component
        tipo="alerta"
        titulo="Nenhum gloss selecionado"
        mensagem="Escolha um gloss no menu para começar a montar o seu pedido."
      />
      <router-link to="/" class="btn btn-gloss mt-3">Ir para o menu</router-link>
    </div>
  </div>
</template>

<script>
import PedidoComponent from "@/components/PedidoComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";
import { api } from "@/services/api";

export default {
  name: "ConfiguracaoPedidoView",
  components: {
    PedidoComponent,
    AlertaComponent,
  },
  data() {
    return {
      gloss: null,
      pedidoEdicao: null,
      pronto: false,
    };
  },
  async mounted() {
    const query = this.$route.query;
    try {
      if (query.editar) {
        // edição de um pedido existente
        this.pedidoEdicao = await api.get(`/pedidos/${query.editar}`);
        this.gloss = this.pedidoEdicao.gloss;
      } else if (query.gloss) {
        this.gloss = JSON.parse(decodeURIComponent(query.gloss));
      }
    } catch (e) {
      // erro de API já notificado; sem gloss a tela mostra o alerta de orientação
    } finally {
      this.pronto = true;
    }
  },
};
</script>
