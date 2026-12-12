<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Personalize seu pedido</h1>
      <router-link to="/" class="btn btn-outline-secondary btn-sm"
        >Voltar</router-link
      >
    </div>
    <alerta-component
      :mensagem="mensagemAlerta"
      :tipo="tipoAlerta"
      @fechar="mensagemAlerta = ''"
    />
    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-success" role="status"></div>
      <p class="text-muted mt-2 mb-0">Carregando camisa...</p>
    </div>
    <pedido-component v-if="camisaSelecionada" :camisa="camisaSelecionada" />
  </div>
</template>

<script>
import PedidoComponent from "@/components/PedidoComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: {
    PedidoComponent,
    AlertaComponent,
  },
  data() {
    return {
      camisaSelecionada: null,
      carregando: false,
      mensagemAlerta: "",
      tipoAlerta: "info",
    };
  },
  methods: {
    mostrarAlerta(tipo, mensagem) {
      this.tipoAlerta = tipo;
      this.mensagemAlerta = mensagem;
    },
    async buscarCamisa() {
      const id = Number(this.$route.query.id);
      if (!id) {
        this.mostrarAlerta(
          "warning",
          "Nenhuma camisa foi selecionada. Volte ao catálogo e escolha um produto."
        );
        return;
      }
      this.carregando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/menu`);
        if (!response.ok) {
          this.mostrarAlerta(
            "danger",
            `Não foi possível carregar a camisa (código ${response.status}).`
          );
          return;
        }
        const menu = await response.json();
        const todasCamisas = menu.limitado.concat(menu.tradicionais);
        const camisa = todasCamisas.find((item) => item.id === id);
        if (camisa) {
          this.camisaSelecionada = camisa;
        } else {
          this.mostrarAlerta(
            "warning",
            "Camisa não encontrada. Volte ao catálogo e escolha um produto."
          );
        }
      } catch (erro) {
        console.error(erro);
        this.mostrarAlerta(
          "danger",
          "Erro de comunicação com a API. Verifique se o servidor está em execução."
        );
      } finally {
        this.carregando = false;
      }
    },
  },
  mounted() {
    this.buscarCamisa();
  },
};
</script>
