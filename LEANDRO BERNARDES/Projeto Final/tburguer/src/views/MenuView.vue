<template>
  <div>
    <h1 class="h3 mb-4">Cardápio da Sorveteria</h1>

    <alerta-component
      :mensagem="alerta.mensagem"
      :tipo="alerta.tipo"
      @fechar="limparAlerta"
    />

    <div v-if="carregandoMenu" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Carregando cardápio...</span>
      </div>
      <p class="text-muted mt-2 mb-0">Carregando sabores do cardápio...</p>
    </div>

    <div v-else class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      <div
        v-for="sorvete in listaMenu"
        :key="`${sorvete.tipo}-${sorvete.id}`"
        class="col"
      >
        <div
          class="card h-100"
          :class="
            sorvete.tipo === 'limitado'
              ? 'card-limitado border-2 border-danger'
              : 'border-info-subtle'
          "
        >
          <img
            :src="sorvete.foto"
            :alt="sorvete.nome"
            class="card-img-top"
            style="height: 180px; object-fit: cover"
          />
          <div class="card-body d-flex flex-column">
            <div
              class="d-flex justify-content-between align-items-start gap-2 mb-2"
            >
              <div>
                <span
                  v-if="sorvete.tipo === 'limitado'"
                  class="badge bg-danger mb-1 d-inline-block"
                >
                  Edição Limitada
                </span>
                <h2 class="h5 mb-0">{{ sorvete.nome }}</h2>
              </div>
              <span class="badge bg-success fs-6">R$ {{ sorvete.valor }}</span>
            </div>
            <p class="card-text text-muted small flex-grow-1">
              {{ sorvete.descricao }}
            </p>
            <button
              @click="selecionar(sorvete)"
              class="btn fw-bold w-100 mt-2"
              :class="
                sorvete.tipo === 'limitado' ? 'btn-danger' : 'btn-outline-primary'
              "
            >
              Monte seu gelato
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "MenuView",
  components: {
    AlertaComponent,
  },
  data() {
    return {
      listaMenu: [],
      carregandoMenu: false,
      alerta: {
        mensagem: "",
        tipo: "info",
      },
    };
  },
  methods: {
    mostrarAlerta(mensagem, tipo = "info") {
      this.alerta = { mensagem, tipo };
    },
    limparAlerta() {
      this.alerta = { mensagem: "", tipo: "info" };
    },
    async consultarMenu() {
      this.carregandoMenu = true;
      this.limparAlerta();
      try {
        const response = await fetch(`${this.$apiUrl}/menu`);
        if (!response.ok) {
          throw new Error("Erro ao consultar o cardápio.");
        }
        const jsonObj = await response.json();

        const limitados = (jsonObj.limitado || []).map((item) => ({
          ...item,
          tipo: "limitado",
        }));

        const tradicionaisBase = jsonObj.sorvetes || jsonObj.burgues || [];
        const tradicionais = tradicionaisBase.map((item) => ({
          ...item,
          tipo: item.tipo || "tradicional",
        }));

        this.listaMenu = [...limitados, ...tradicionais];
      } catch (error) {
        this.mostrarAlerta(
          "Não foi possível carregar o cardápio. Verifique se o servidor está rodando na porta 3000.",
          "danger"
        );
      } finally {
        this.carregandoMenu = false;
      }
    },
    selecionar(sorveteSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          burguer: encodeURIComponent(JSON.stringify(sorveteSelecionado)),
        },
      });
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>

<style scoped>
.card-limitado {
  background-color: #fff5f7;
  box-shadow: 0 0.35rem 1rem rgba(220, 53, 69, 0.18);
}
</style>