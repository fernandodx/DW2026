<template>
  <div>
    <section v-if="limitados.length" class="mb-5">
      <h1 class="h3 mb-1 titulo-limitado">
        <i class="bi bi-stars"></i> Edições Limitadas
      </h1>
      <p class="text-muted small">Microlotes com estoque curto — enquanto durar</p>
      <div class="row row-cols-1 row-cols-md-2 g-4">
        <div v-for="item in limitados" :key="'l' + item.id" class="col">
          <div class="card h-100 card-limitado">
            <span class="fita">LIMITADO</span>
            <img :src="item.foto" class="card-img-top" alt="" />
            <div class="card-body d-flex flex-column text-start">
              <div class="d-flex justify-content-between mb-2">
                <h2 class="h5 mb-0">{{ item.nome }}</h2>
                <span class="badge preco">R$ {{ item.valor }}</span>
              </div>
              <p class="small flex-grow-1">{{ item.descricao }}</p>
              <p class="small mb-2">
                <i class="bi bi-geo-alt"></i> {{ item.origem }} ·
                <i class="bi bi-fire"></i> Torra {{ item.torra }}
              </p>
              <p class="small fw-bold text-danger mb-2">
                <i class="bi bi-hourglass-split"></i> Restam
                {{ item.estoque }} bolsas
              </p>
              <button @click="selecionar(item)" class="btn btn-ouro w-100">
                Garantir o meu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <h1 class="h3 mb-4">Cardápio</h1>
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      <div v-for="item in cafes" :key="item.id" class="col">
        <div class="card h-100">
          <img :src="item.foto" class="card-img-top" alt="" />
          <div class="card-body d-flex flex-column text-start">
            <div class="d-flex justify-content-between mb-2">
              <h2 class="h5 mb-0">{{ item.nome }}</h2>
              <span class="badge bg-success">R$ {{ item.valor }}</span>
            </div>
            <p class="card-text text-muted small flex-grow-1">
              {{ item.descricao }}
            </p>
            <p class="small mb-2">
              <i class="bi bi-tags"></i> {{ item.notas }}
            </p>
            <button @click="selecionar(item)" class="btn btn-outline-dark w-100">
              Pedir
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from "@/services/ui";

export default {
  name: "MenuView",
  data() {
    return { cafes: [], limitados: [] };
  },
  methods: {
    async consultarMenu() {
      const menu = await api("/menu");
      this.cafes = menu.cafes;
      this.limitados = menu.limitado || [];
    },
    selecionar(item) {
      this.$router.push({
        path: "/config-pedido",
        query: { item: encodeURIComponent(JSON.stringify(item)) },
      });
    },
  },
  mounted() {
    this.consultarMenu().catch(() => {});
  },
};
</script>

<style scoped>
.titulo-limitado {
  color: #8a5a10;
}
.card-limitado {
  border: 3px solid #c8963e;
  box-shadow: 0 0 22px rgba(200, 150, 62, 0.55);
  background: #fffaf0;
  position: relative;
}
.card-img-top {
  height: 180px;
  object-fit: cover;
}
.fita {
  position: absolute;
  top: 12px;
  left: -6px;
  background: #b3261e;
  color: #fff;
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 2px;
  padding: 4px 14px;
  z-index: 2;
  border-radius: 0 6px 6px 0;
}
.preco {
  background: #2b1d14;
  color: #c8963e;
}
</style>
