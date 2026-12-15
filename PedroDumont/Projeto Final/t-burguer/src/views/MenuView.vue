<template>
  <div class="container py-4">
    <h1 class="h3 mb-4">Nossos Carros</h1>
    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-warning" role="status">
        <span class="visually-hidden">Carregando...</span>
      </div>
    </div>
    <div v-else class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      <div
        v-for="car in listaCars"
        :key="(car.limitado ? 'lim-' : 'car-') + car.id"
        class="col"
      >
        <div
          class="card h-100"
          :class="{ 'border-warning border-3 shadow-lg': car.limitado }"
        >
          <span
            v-if="car.limitado"
            class="badge bg-warning text-dark position-absolute m-2"
          >
            Edição Limitada
          </span>
          <img
            :src="car.foto"
            class="card-img-top"
            style="height: 180px; object-fit: cover"
          />
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between mb-2">
              <h2 class="h5 mb-0">{{ car.nome }}</h2>
              <span class="badge bg-success">R$ {{ car.valor }}</span>
            </div>
            <p class="card-text text-muted small flex-grow-1">
              {{ car.descricao }}
            </p>
            <button
              @click="selecionar(car)"
              class="btn btn-outline-warning fw-bold w-100 mt-2"
            >
              Monte o seu
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { API_URL } from "@/config/api";

export default {
  name: "MenuView",
  data() {
    return {
      listaCars: [],
      carregando: false,
    };
  },
  methods: {
    async consultarMenu() {
      this.carregando = true;
      try {
        const response = await fetch(`${API_URL}/carros`);
        const jsonObj = await response.json();
        this.listaCars = [
          ...jsonObj.limitado.map((car) => ({ ...car, limitado: true })),
          ...jsonObj.cars.map((car) => ({ ...car, limitado: false })),
        ];
      } finally {
        this.carregando = false;
      }
    },
    selecionar(carSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          car: encodeURIComponent(JSON.stringify(carSelecionado)),
        },
      });
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>

<style scoped></style>
