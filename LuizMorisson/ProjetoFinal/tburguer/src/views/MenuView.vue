<template>
  <div>
    <h1 class="h3 mb-4 fw-bold text-danger">
      <i class="bi bi-book-half me-2"></i>Cardápio da Pizzaria
    </h1>

    <alerta-component
      v-if="alerta.mensagem"
      :tipo="alerta.tipo"
      :titulo="alerta.titulo"
      :mensagem="alerta.mensagem"
      @fechar="alerta.mensagem = ''"
    />

    <loading-component
      v-if="loading"
      mensagem="Carregando cardápio do forno a lenha..."
    />

    <template v-else>
      <!-- Itens do tipo 'limitado' com destaque visual -->
      <section
        v-if="listaLimitado.length"
        class="limitado-destaque p-3 p-md-4 rounded-3 mb-5 border border-warning border-2 shadow-sm"
      >
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
          <h2 class="h4 mb-0 fw-bold text-danger">
            <i class="bi bi-stars text-warning me-2"></i>Edição Limitada do Chef
          </h2>
          <span class="badge bg-warning text-dark fs-6 px-3 py-2">
            <i class="bi bi-fire me-1"></i>Por tempo limitado
          </span>
        </div>

        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="pizza in listaLimitado" :key="pizza.id" class="col">
            <div class="card h-100 border-warning border-2 shadow">
              <div class="position-relative">
                <img
                  :src="pizza.foto"
                  :alt="pizza.nome"
                  class="card-img-top"
                  style="height: 200px; object-fit: cover"
                />
                <span
                  class="position-absolute top-0 start-0 m-2 badge bg-warning text-dark fw-bold shadow-sm px-3 py-2"
                >
                  <i class="bi bi-star-fill me-1"></i>Edição Limitada
                </span>
              </div>
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <h3 class="h5 mb-0 fw-bold text-danger">{{ pizza.nome }}</h3>
                  <span class="badge bg-success fs-6">R$ {{ pizza.valor }}</span>
                </div>
                <p class="card-text text-muted small flex-grow-1">
                  {{ pizza.descricao }}
                </p>
                <button
                  @click="selecionar(pizza)"
                  class="btn btn-warning fw-bold w-100 mt-2"
                >
                  <i class="bi bi-bag-plus me-1"></i>Monte a sua
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pizzas tradicionais do cardápio -->
      <section v-if="listaMenu.length">
        <h2 class="h4 mb-3 fw-bold">Pizzas Artesanais</h2>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="pizza in listaMenu" :key="pizza.id" class="col">
            <div class="card h-100 shadow-sm border-0">
              <img
                :src="pizza.foto"
                :alt="pizza.nome"
                class="card-img-top"
                style="height: 180px; object-fit: cover"
              />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <h3 class="h5 mb-0 fw-bold">{{ pizza.nome }}</h3>
                  <span class="badge bg-success">R$ {{ pizza.valor }}</span>
                </div>
                <p class="card-text text-muted small flex-grow-1">
                  {{ pizza.descricao }}
                </p>
                <button
                  @click="selecionar(pizza)"
                  class="btn btn-outline-danger fw-bold w-100 mt-2"
                >
                  <i class="bi bi-bag-plus me-1"></i>Monte a sua
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "MenuView",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  data() {
    return {
      listaLimitado: [],
      listaMenu: [],
      loading: false,
      alerta: {
        tipo: "erro",
        titulo: "",
        mensagem: "",
      },
    };
  },
  methods: {
    async consultarMenu() {
      this.loading = true;
      this.alerta.mensagem = "";
      try {
        const apiUrl = this.$apiUrl || "http://localhost:3000";
        const response = await fetch(`${apiUrl}/menu`);
        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }
        const jsonObj = await response.json();
        this.listaLimitado = jsonObj.limitado || [];
        this.listaMenu = jsonObj.pizzas || [];
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          titulo: "Erro ao carregar cardápio",
          mensagem:
            "Não foi possível consultar o cardápio. Verifique se a API (json-server) está em execução.",
        };
      } finally {
        this.loading = false;
      }
    },
    selecionar(pizzaSelecionada) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          pizza: encodeURIComponent(JSON.stringify(pizzaSelecionada)),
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
.limitado-destaque {
  background: linear-gradient(135deg, #fff8e1 0%, #fef2f2 100%);
}
</style>
