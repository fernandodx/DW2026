<template>
  <div>
    <header class="cabecalho-pagina">
      <div class="container d-flex justify-content-between align-items-center gap-3 text-start">
        <div>
          <h1 class="h2">Monte seu açaí</h1>
          <p>Escolha o tamanho, os complementos e as coberturas.</p>
        </div>
        <router-link to="/" class="btn btn-claro btn-sm px-3 flex-shrink-0">
          <i class="bi bi-arrow-left"></i> Cardápio
        </router-link>
      </div>
    </header>

    <div class="container conteudo-sobreposto">
      <alerta-component
        v-if="!acaiSelecionado"
        tipo="alerta"
        titulo="Nenhum açaí selecionado"
        mensagem="Escolha um açaí no cardápio para montar o seu pedido."
        class="mx-auto bg-white"
        style="max-width: 700px"
      >
        <router-link to="/" class="btn btn-sm btn-acai mt-2">
          Ver cardápio
        </router-link>
      </alerta-component>
      <pedido-component v-else :acai="acaiSelecionado" />
    </div>
  </div>
</template>

<script>
import PedidoComponent from "@/components/PedidoComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: { PedidoComponent, AlertaComponent },
  data() {
    return {
      acaiSelecionado: null,
    };
  },
  mounted() {
    const query = this.$route.query;
    if (query.acai) {
      try {
        this.acaiSelecionado = JSON.parse(decodeURIComponent(query.acai));
      } catch (e) {
        this.acaiSelecionado = null;
      }
    }
  },
};
</script>
