<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
      <div>
        <p class="eyebrow mb-1">Feito para compartilhar</p>
        <h1 class="h2 fw-bold mb-0">Nosso cardápio</h1>
      </div>
      <router-link to="/pedidos" class="btn btn-outline-dark">Acompanhar pedidos</router-link>
    </div>

    <alert-component
      :message="erro"
      type="error"
      @dismiss="erro = ''"
    />
    <loading-component v-if="carregando" message="Buscando as pizzas do forno..." />

    <template v-else>
      <section v-if="menu.limitado.length" class="mb-5">
        <div class="section-heading mb-3">
          <div>
            <p class="eyebrow mb-1">Só por um tempo</p>
            <h2 class="h4 fw-bold mb-0">Edição limitada</h2>
          </div>
          <span class="badge limited-badge"><i class="bi bi-stars me-1"></i>Experimente antes que acabe</span>
        </div>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="pizza in menu.limitado" :key="pizza.id" class="col">
            <article class="card menu-card h-100 limited-card">
              <div class="position-relative">
                <img :src="pizza.foto" :alt="pizza.nome" class="card-img-top menu-card-image" />
                <span class="badge limited-badge limited-label">EDIÇÃO LIMITADA</span>
              </div>
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between gap-2 mb-2">
                  <h3 class="h5 fw-bold mb-0">{{ pizza.nome }}</h3>
                  <span class="price-tag">A partir de {{ moeda(pizza.valor) }}</span>
                </div>
                <p class="text-secondary flex-grow-1">{{ pizza.descricao }}</p>
                <button class="btn btn-brand fw-bold w-100" @click="selecionar(pizza)">
                  Escolher esta pizza
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div class="mb-3">
          <p class="eyebrow mb-1">Clássicos e favoritos</p>
          <h2 class="h4 fw-bold mb-0">Pizzas da casa</h2>
        </div>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="pizza in menu.pizzas" :key="pizza.id" class="col">
            <article class="card menu-card h-100">
              <img :src="pizza.foto" :alt="pizza.nome" class="card-img-top menu-card-image" />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between gap-2 mb-2">
                  <h3 class="h5 fw-bold mb-0">{{ pizza.nome }}</h3>
                  <span class="price-tag">A partir de {{ moeda(pizza.valor) }}</span>
                </div>
                <p class="text-secondary flex-grow-1">{{ pizza.descricao }}</p>
                <button class="btn btn-outline-dark fw-bold w-100" @click="selecionar(pizza)">
                  Personalizar pedido
                </button>
              </div>
            </article>
          </div>
        </div>
        <p v-if="!menu.pizzas.length && !menu.limitado.length" class="text-secondary mt-4">
          Nosso cardápio está sendo atualizado. Volte em instantes.
        </p>
      </section>
    </template>
  </div>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "MenuView",
  components: { AlertComponent, LoadingComponent },
  data() {
    return {
      menu: { limitado: [], pizzas: [] },
      carregando: true,
      erro: "",
    };
  },
  methods: {
    async consultarMenu() {
      try {
        const response = await fetch(`${this.$apiUrl}/menu`);
        if (!response.ok) {
          throw new Error("Não foi possível carregar o cardápio.");
        }
        this.menu = await response.json();
      } catch (error) {
        this.erro = error.message;
      } finally {
        this.carregando = false;
      }
    },
    selecionar(pizzaSelecionada) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          pizza: JSON.stringify(pizzaSelecionada),
        },
      });
    },
    moeda(valor) {
      return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>

<style scoped>
.eyebrow {
  color: #b94720;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.section-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 0.75rem;
}

.limited-card {
  outline: 2px solid #e6a23c;
  outline-offset: -2px;
}

.limited-badge {
  background: #9c3d1c;
  color: white;
}

.limited-label {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  padding: 0.5rem 0.65rem;
  letter-spacing: 0.06em;
}

.price-tag {
  color: #9c3d1c;
  font-size: 0.86rem;
  font-weight: 800;
  text-align: right;
  white-space: nowrap;
}
</style>