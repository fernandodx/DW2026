<template>
  <div>
    <!-- Indicador de Carregamento -->
    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-danger" role="status">
        <span class="visually-hidden">Carregando cardápio...</span>
      </div>
      <p class="text-muted mt-2">Aquecendo o forno e carregando o cardápio...</p>
    </div>

    <!-- Alerta de Erro -->
    <div v-else-if="erroApi" class="alert alert-danger" role="alert">
      <i class="bi bi-exclamation-triangle-fill me-2"></i>
      Não foi possível carregar o cardápio. Verifique se o servidor da API está em execução.
    </div>

    <!-- Conteúdo do Cardápio -->
    <div v-else>
      <!-- Seção Especiais da Casa -->
      <section v-if="listaLimitadas.length" class="mb-5">
        <div class="d-flex align-items-center gap-2 mb-3">
          <h2 class="h4 fw-bold text-danger mb-0">
            <i class="bi bi-stars text-warning me-1"></i>Especiais da Casa
          </h2>
          <span class="badge bg-warning text-dark">Edição Limitada</span>
        </div>

        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="pizza in listaLimitadas" :key="pizza.id" class="col">
            <div class="card h-100 border-warning shadow-sm">
              <img
                :src="pizza.foto"
                :alt="pizza.nome"
                class="card-img-top"
                style="height: 190px; object-fit: cover"
              />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <h3 class="h5 fw-bold mb-0">{{ pizza.nome }}</h3>
                  <span class="badge bg-success fs-6">
                    R$ {{ formatarPreco(pizza.valor) }}
                  </span>
                </div>
                <p class="card-text text-muted small flex-grow-1">
                  {{ pizza.descricao }}
                </p>
                <button
                  @click="selecionar(pizza)"
                  class="btn btn-danger fw-bold w-100 mt-2"
                >
                  <i class="bi bi-plus-circle me-1"></i>Montar esta Pizza
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Seção Pizzas Tradicionais -->
      <section>
        <h2 class="h4 fw-bold text-dark mb-3">
          <i class="bi bi-disc text-danger me-1"></i>Cardápio Tradicional
        </h2>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="pizza in listaMenu" :key="pizza.id" class="col">
            <div class="card h-100 shadow-sm">
              <img
                :src="pizza.foto"
                :alt="pizza.nome"
                class="card-img-top"
                style="height: 180px; object-fit: cover"
              />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <h3 class="h5 fw-bold mb-0">{{ pizza.nome }}</h3>
                  <span class="badge bg-success fs-6">
                    R$ {{ formatarPreco(pizza.valor) }}
                  </span>
                </div>
                <p class="card-text text-muted small flex-grow-1">
                  {{ pizza.descricao }}
                </p>
                <button
                  @click="selecionar(pizza)"
                  class="btn btn-outline-danger fw-bold w-100 mt-2"
                >
                  <i class="bi bi-bag-plus me-1"></i>Montar Pizza
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: "MenuView",
  data() {
    return {
      listaMenu: [],
      listaLimitadas: [],
      carregando: true,
      erroApi: false,
    };
  },
  methods: {
    formatarPreco(valor) {
      return Number(valor).toFixed(2).replace(".", ",");
    },
    async consultarMenu() {
      this.carregando = true;
      this.erroApi = false;
      try {
        const response = await fetch(`${this.$apiUrl}/menu`);
        if (!response.ok) throw new Error("Falha ao buscar cardápio");
        const jsonObj = await response.json();
        this.listaMenu = jsonObj.pizzas || [];
        this.listaLimitadas = jsonObj.limitado || [];
      } catch (error) {
        this.erroApi = true;
      } finally {
        this.carregando = false;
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