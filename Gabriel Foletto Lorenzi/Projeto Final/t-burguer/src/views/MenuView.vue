<template>
  <div>
    <section class="mb-5">
      <h1 class="h3 mb-4 titulo-secao">Tradicionais</h1>
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <div v-for="pizza in listaTradicionais" :key="pizza.id" class="col">
          <div class="card h-100">
            <img
              :src="pizza.foto"
              :alt="pizza.nome"
              class="card-img-top"
              style="aspect-ratio: 4 / 3; object-fit: cover"
            />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between mb-2">
                <h2 class="h5 mb-0">{{ pizza.nome }}</h2>
                <span class="badge badge-preco">R$ {{ pizza.valor }}</span>
              </div>
              <p class="card-text text-muted small flex-grow-1">
                {{ pizza.descricao }}
              </p>
              <button
                @click="selecionar(pizza)"
                class="btn btn-outline-fornly fw-bold w-100 mt-2"
              >
                Pedir
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h1 class="h3 mb-4 titulo-secao">Pizzas doces</h1>
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <div v-for="pizza in listaDoces" :key="pizza.id" class="col">
          <div class="card h-100">
            <img
              :src="pizza.foto"
              :alt="pizza.nome"
              class="card-img-top"
              style="aspect-ratio: 4 / 3; object-fit: cover"
            />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between mb-2">
                <h2 class="h5 mb-0">{{ pizza.nome }}</h2>
                <span class="badge badge-preco">R$ {{ pizza.valor }}</span>
              </div>
              <p class="card-text text-muted small flex-grow-1">
                {{ pizza.descricao }}
              </p>
              <button
                @click="selecionar(pizza)"
                class="btn btn-outline-fornly fw-bold w-100 mt-2"
              >
                Pedir
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "MenuView",
  data() {
    return {
      listaTradicionais: [],
      listaDoces: [],
    };
  },
  methods: {
    async consultarMenu() {
      const response = await fetch(`${this.$apiUrl}/menu`);
      const jsonObj = await response.json();
      this.listaTradicionais = jsonObj.tradicionais;
      this.listaDoces = jsonObj.doces;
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
.titulo-secao {
  border-bottom: 2px solid var(--fornly-dourado);
  padding-bottom: 6px;
}
</style>
