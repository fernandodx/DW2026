<template>
  <div class="mx-auto" style="max-width: 760px">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h3 mb-0 titulo-pagina">Monte seu pedido</h2>
      <router-link to="/" class="btn btn-sm btn-donut-contorno"><i class="bi bi-arrow-left me-1"></i> Voltar</router-link>
    </div>

    <loading-component v-if="carregando" mensagem="Buscando seu donut…" />

    <alert-component v-else-if="erro" tipo="erro" titulo="Não foi possível abrir esta tela" :mensagem="erro">
      <button type="button" class="btn btn-sm btn-outline-light" @click="carregar">
        <i class="bi bi-arrow-clockwise me-1"></i> Tentar novamente
      </button>
    </alert-component>

    <alert-component
      v-else-if="!donut"
      tipo="alerta"
      titulo="Nenhum donut selecionado"
      mensagem="Escolha um donut no cardápio para montar o pedido."
    >
      <router-link to="/" class="btn btn-sm btn-donut">Ir para o cardápio</router-link>
    </alert-component>

    <pedido-component
      v-else
      :donut="donut"
      :embalagens="embalagens"
      :adicionais="adicionais"
      :bebidas="bebidas"
    />
  </div>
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
      donut: null,
      embalagens: [],
      adicionais: [],
      bebidas: [],
      carregando: true,
      erro: "",
    };
  },
  methods: {
    async carregar() {
      const id = this.$route.query.id;
      if (!id) {
        this.donut = null;
        this.carregando = false;
        return;
      }
      this.carregando = true;
      this.erro = "";
      try {
        const [menu, embalagens, opcionais] = await Promise.all([
          api.get("/menu"),
          api.get("/embalagens"),
          api.get("/opcionais"),
        ]);
        const todos = [...(menu.limitado || []), ...(menu.donuts || [])];
        this.donut = todos.find((item) => String(item.id) === String(id)) || null;
        this.embalagens = embalagens;
        this.adicionais = opcionais.adicionais || [];
        this.bebidas = opcionais.bebidas || [];
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
  },
  watch: {
    "$route.query.id"() {
      this.carregar();
    },
  },
  mounted() {
    this.carregar();
  },
};
</script>
