<template>
  <div>
    <section v-if="listaLimitado.length" class="mb-5">
      <h1 class="h3 mb-1">Edições limitadas</h1>
      <p class="text-muted">Produção pequena, quando acabar só no próximo lote.</p>
      <div class="row row-cols-1 row-cols-md-2 g-4">
        <div v-for="gloss in listaLimitado" :key="'l' + gloss.id" class="col">
          <div class="card card-limitado h-100">
            <span class="faixa-limitada">Edição limitada</span>
            <img
              :src="gloss.foto"
              :alt="gloss.nome"
              class="card-img-top"
              style="height: 220px; object-fit: cover"
            />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between mb-2">
                <h2 class="h4 mb-0">{{ gloss.nome }}</h2>
                <span class="badge badge-preco fs-6">{{
                  formatarMoeda(gloss.valor)
                }}</span>
              </div>
              <p class="card-text small flex-grow-1">{{ gloss.descricao }}</p>
              <button
                @click="selecionar(gloss)"
                class="btn btn-gloss w-100 mt-2"
              >
                Monte o seu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h1 class="h3 mb-4">Cardápio</h1>
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <div v-for="gloss in listaMenu" :key="gloss.id" class="col">
          <div class="card h-100">
            <img
              :src="gloss.foto"
              :alt="gloss.nome"
              class="card-img-top"
              style="height: 180px; object-fit: cover"
            />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between mb-2">
                <h2 class="h5 mb-0">
                  {{ gloss.nome }}
                  <span v-if="gloss.eh_novidade" class="badge text-bg-warning ms-1"
                    >Novo</span
                  >
                </h2>
                <span class="badge badge-preco">{{
                  formatarMoeda(gloss.valor)
                }}</span>
              </div>
              <p class="card-text text-muted small flex-grow-1">
                {{ gloss.descricao }}
              </p>
              <button
                @click="selecionar(gloss)"
                class="btn btn-outline-gloss w-100 mt-2"
              >
                Monte o seu
              </button>
            </div>
          </div>
        </div>
      </div>
      <p v-if="carregado && !listaMenu.length" class="text-muted mt-3">
        Nenhum gloss disponível no momento.
      </p>
    </section>
  </div>
</template>

<script>
import { api } from "@/services/api";
import { formatarMoeda } from "@/utils/formatar";

export default {
  name: "MenuView",
  data() {
    return {
      listaMenu: [],
      listaLimitado: [],
      carregado: false,
    };
  },
  methods: {
    formatarMoeda,
    async consultarMenu() {
      try {
        const menu = await api.get("/menu");
        this.listaMenu = menu.glosses || [];
        this.listaLimitado = menu.limitado || [];
      } catch (e) {
        // o erro já é exibido pelo serviço de API
      } finally {
        this.carregado = true;
      }
    },
    selecionar(glossSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          gloss: encodeURIComponent(JSON.stringify(glossSelecionado)),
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
  position: relative;
  border: 3px solid transparent;
  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(135deg, #ff5fa2, #b388ff, #ffd36b) border-box;
  box-shadow: 0 0 0 4px rgba(255, 95, 162, 0.15), 0 10px 24px rgba(255, 95, 162, 0.25);
}
.faixa-limitada {
  position: absolute;
  top: 12px;
  left: -6px;
  z-index: 2;
  background: linear-gradient(90deg, #3b0a2a, #8e1b5a);
  color: #ffd36b;
  font-weight: 800;
  font-size: 0.8rem;
  padding: 0.3rem 0.9rem;
  border-radius: 0 0.5rem 0.5rem 0;
}
</style>
