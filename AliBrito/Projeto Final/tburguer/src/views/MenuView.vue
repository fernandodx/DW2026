<template>
  <section>
    <div class="mb-4 text-start">
      <p class="text-pizza text-uppercase fw-bold small mb-1">Nosso cardápio</p>
      <h1 class="h2 mb-1">Pizzas feitas com carinho</h1>
      <p class="text-muted mb-0">
        Massa artesanal, ingredientes frescos e muito sabor.
      </p>
    </div>

    <LoadingComponent v-if="loading" label="Buscando pizzas fresquinhas..." />
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    <div v-else-if="!pizzas.length" class="alert alert-info" role="status">
      Nosso cardápio está sendo atualizado. Volte em breve!
    </div>
    <template v-else>
      <section v-if="limitedPizzas.length" class="limited-section mb-5">
        <div class="d-flex align-items-center gap-2 mb-3 text-start">
          <span class="limited-icon"><i class="bi bi-stars"></i></span>
          <div>
            <h2 class="h4 mb-0">Edições por tempo limitado</h2>
            <p class="text-muted small mb-0">
              Sabores especiais enquanto durarem os ingredientes.
            </p>
          </div>
        </div>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="pizza in limitedPizzas" :key="pizza.id" class="col">
            <pizza-card :pizza="pizza" @select="selecionar" />
          </div>
        </div>
      </section>

      <section v-if="regularPizzas.length" class="text-start">
        <h2 class="h4 mb-3">Nossas pizzas</h2>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="pizza in regularPizzas" :key="pizza.id" class="col">
            <pizza-card :pizza="pizza" @select="selecionar" />
          </div>
        </div>
      </section>
    </template>
  </section>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import PizzaCard from "@/components/PizzaCard.vue";
import { apiRequest, getApiErrorMessage } from "@/services/api";

export default {
  name: "MenuView",
  components: { LoadingComponent, PizzaCard },
  inject: ["notify"],
  data() {
    return {
      pizzas: [],
      loading: true,
      error: "",
    };
  },
  computed: {
    limitedPizzas() {
      return this.pizzas.filter((pizza) => pizza.limited);
    },
    regularPizzas() {
      return this.pizzas.filter((pizza) => !pizza.limited);
    },
  },
  async mounted() {
    await this.consultarMenu();
  },
  methods: {
    async consultarMenu() {
      this.loading = true;
      this.error = "";
      try {
        this.pizzas = await apiRequest("/pizzas");
      } catch (error) {
        this.error = "Não foi possível carregar o cardápio.";
        this.notify({
          type: "danger",
          message: `Erro ao consultar o cardápio: ${getApiErrorMessage(error)}`,
        });
      } finally {
        this.loading = false;
      }
    },
    selecionar(pizza) {
      this.$router.push({
        name: "config-pedido",
        params: { id: pizza.id },
      });
    },
  },
};
</script>

<style scoped>
.limited-section {
  padding: 1.25rem;
  border: 2px solid #e8ad45;
  border-radius: 1rem;
  background: linear-gradient(135deg, #fff4d7, #fffaf0);
}

.limited-icon {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  flex: 0 0 2.5rem;
  place-items: center;
  border-radius: 50%;
  background: #b52e25;
  color: white;
  font-size: 1.2rem;
}

@media (max-width: 575px) {
  .limited-section {
    padding: 1rem;
  }
}
</style>
