<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Personalize seu pedido</h1>
      <router-link to="/" class="btn btn-outline-secondary btn-sm">
        Voltar ao cardápio
      </router-link>
    </div>
    <carregamento-component v-if="carregando" mensagem="Carregando opções do pedido..." />
    <alerta-component v-bind="alerta" />
    <pedido-component
      v-if="cookieSelecionado"
      :cookie="cookieSelecionado"
      :lista-tamanhos="listaTamanhos"
      :tamanho-inicial="tamanhoInicial"
      :status-inicial="statusInicial"
    />
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";
import CarregamentoComponent from "@/components/CarregamentoComponent.vue";
import PedidoComponent from "@/components/PedidoComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: { AlertaComponent, CarregamentoComponent, PedidoComponent },
  data() {
    return {
      cookieSelecionado: null,
      listaTamanhos: [],
      tamanhoInicial: "",
      statusInicial: null,
      carregando: true,
      alerta: {},
    };
  },
  methods: {
    async consultarOpcoes() {
      const cookieId = this.$route.query.cookie;
      try {
        if (typeof cookieId !== "string") {
          this.alerta = { tipo: "aviso", mensagem: "Escolha um cookie no cardápio." };
          return;
        }

        const respostas = await Promise.all(
          ["menu", "tamanhos", "status_pedido"].map((recurso) =>
            fetch(`${this.$apiUrl}/${recurso}`)
          )
        );
        if (respostas.some((resposta) => !resposta.ok)) {
          throw new Error("Falha ao consultar as opções.");
        }

        const [menu, tamanhos, status] = await Promise.all(
          respostas.map((resposta) => resposta.json())
        );
        const cookie = [...menu.cookies, ...menu.limitado].find(
          (item) => String(item.id) === cookieId
        );
        if (!cookie) {
          this.alerta = { tipo: "aviso", mensagem: "Cookie indisponível. Escolha outro no cardápio." };
          return;
        }
        if (!tamanhos.length || !status.length) {
          throw new Error("Opções do pedido indisponíveis.");
        }

        this.listaTamanhos = tamanhos;
        this.tamanhoInicial = tamanhos.find(
          (tamanho) => String(tamanho.id) === this.$route.query.tamanho
        )?.id ?? "";
        this.statusInicial = status[0].id;
        this.cookieSelecionado = cookie;
      } catch {
        this.alerta = { tipo: "erro", mensagem: "Não foi possível carregar as opções do pedido." };
      } finally {
        this.carregando = false;
      }
    },
  },
  mounted() {
    this.consultarOpcoes();
  },
};
</script>
