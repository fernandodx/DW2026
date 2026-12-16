<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4 gap-2">
      <h2 class="h3 mb-0">Personalize seu pedido</h2>
      <router-link to="/" class="btn btn-outline-secondary btn-sm text-nowrap">
        <i class="bi bi-arrow-left" aria-hidden="true"></i> Voltar<span class="d-none d-sm-inline"> ao cardápio</span>
      </router-link>
    </div>

    <loading-component v-if="carregando" texto="Buscando o prato..." />
    <alerta-component
      v-else-if="erro"
      tipo="erro"
      titulo="Não foi possível abrir este prato"
      :mensagem="erro"
    >
      <button class="btn btn-sm btn-sakura mt-2" @click="carregarPrato">
        <i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Tentar de novo
      </button>
    </alerta-component>
    <pedido-component v-else-if="pratoSelecionado" :prato="pratoSelecionado" />
  </div>
</template>

<script>
import { api } from "@/services/api";
import { notificar } from "@/stores/notificacoes";
import PedidoComponent from "@/components/PedidoComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: { PedidoComponent, AlertaComponent, LoadingComponent },
  data() {
    return {
      pratoSelecionado: null,
      carregando: true,
      erro: "",
    };
  },
  methods: {
    async carregarPrato() {
      const id = Number(this.$route.query.id);
      if (!id) {
        notificar.alerta("Escolha um prato", "Selecione um item do cardápio para montar o pedido.");
        this.$router.replace("/");
        return;
      }
      this.carregando = true;
      this.erro = "";
      try {
        const menu = await api.get("/menu");
        const limitado = (menu.limitado || []).find((p) => p.id === id);
        const prato = limitado || (menu.pratos || []).find((p) => p.id === id);
        if (!prato) {
          notificar.alerta("Prato indisponível", "Esse item não está mais no cardápio.");
          this.$router.replace("/");
          return;
        }
        this.pratoSelecionado = { ...prato, limitado: Boolean(limitado) };
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
  },
  mounted() {
    this.carregarPrato();
  },
};
</script>
