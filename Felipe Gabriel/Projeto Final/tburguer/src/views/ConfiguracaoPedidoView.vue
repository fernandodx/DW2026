<template>
  <div class="mx-auto" style="max-width: 760px">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h3 mb-0 titulo-pagina">Personalize seu pedido</h2>
      <router-link to="/" class="btn btn-sm btn-acai-contorno"><i class="bi bi-arrow-left me-1"></i> Voltar</router-link>
    </div>

    <loading-component v-if="carregando" mensagem="Buscando seu açaí…" />

    <alert-component v-else-if="erro" tipo="erro" titulo="Não foi possível abrir esta tela" :mensagem="erro">
      <button type="button" class="btn btn-sm btn-outline-light" @click="carregar">
        <i class="bi bi-arrow-clockwise me-1"></i> Tentar novamente
      </button>
    </alert-component>

    <alert-component
      v-else-if="!acai"
      tipo="alerta"
      titulo="Nenhum açaí selecionado"
      mensagem="Escolha um copo no cardápio para personalizar o pedido."
    >
      <router-link to="/" class="btn btn-sm btn-acai">Ir para o cardápio</router-link>
    </alert-component>

    <pedido-component
      v-else
      :acai="acai"
      :tamanhos="tamanhos"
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
      acai: null,
      tamanhos: [],
      adicionais: [],
      bebidas: [],
      carregando: true,
      erro: "",
    };
  },
  methods: {
    async carregar() {
      const id = Number(this.$route.query.id);
      if (!id) {
        this.carregando = false;
        return;
      }
      this.carregando = true;
      this.erro = "";
      try {
        const [menu, tamanhos, opcionais] = await Promise.all([
          api.get("/menu"),
          api.get("/tamanhos"),
          api.get("/opcionais"),
        ]);
        const todos = [...(menu.limitado || []), ...(menu.acais || [])];
        this.acai = todos.find((item) => item.id === id) || null;
        this.tamanhos = tamanhos;
        this.adicionais = opcionais.adicionais || [];
        this.bebidas = opcionais.bebidas || [];
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
  },
  mounted() {
    this.carregar();
  },
};
</script>
