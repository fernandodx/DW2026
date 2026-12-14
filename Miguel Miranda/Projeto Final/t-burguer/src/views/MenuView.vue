<template>
  <div>
    <loading-component v-if="carregando" mensagem="Preparando o cardápio..." />

    <alert-component
      v-else-if="erro"
      tipo="erro"
      titulo="Não foi possível carregar o cardápio"
      :mensagem="erro"
    >
      <button class="btn btn-light btn-sm mt-2" @click="consultarMenu">
        <i class="bi bi-arrow-clockwise me-1"></i>Tentar de novo
      </button>
    </alert-component>

    <template v-else>
      <!-- Edição limitada: aparece primeiro e com destaque -->
      <section v-if="listaLimitados.length" class="mb-5">
        <h2 class="h4 mb-3 text-start titulo-limitado">
          <i class="bi bi-stars me-2"></i>Edição limitada
        </h2>
        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="drink in listaLimitados" :key="drink.id" class="col">
            <div class="card h-100 card-limitado">
              <span class="faixa">Só por tempo limitado</span>
              <img
                :src="drink.foto"
                :alt="drink.nome"
                class="card-img-top"
                style="height: 220px; object-fit: cover"
              />
              <div class="card-body d-flex flex-column text-start">
                <div class="d-flex justify-content-between align-items-start mb-2 gap-2">
                  <h3 class="h5 mb-0">{{ drink.nome }}</h3>
                  <span class="badge preco fs-6">R$ {{ drink.valor }}</span>
                </div>
                <small class="text-body-secondary mb-2">
                  <i class="bi bi-cup me-1"></i>{{ drink.copo }}
                </small>
                <p class="card-text small flex-grow-1">{{ drink.descricao }}</p>
                <button
                  @click="selecionar(drink)"
                  class="btn btn-limitado w-100 mt-2"
                >
                  <i class="bi bi-stars me-1"></i>Quero esse
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 class="h4 mb-3 text-start">
          <i class="bi bi-cup-straw me-2"></i>Clássicos da casa
        </h2>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="drink in listaDrinks" :key="drink.id" class="col">
            <div class="card h-100">
              <img
                :src="drink.foto"
                :alt="drink.nome"
                class="card-img-top"
                style="height: 180px; object-fit: cover"
              />
              <div class="card-body d-flex flex-column text-start">
                <div class="d-flex justify-content-between align-items-start mb-2 gap-2">
                  <h3 class="h5 mb-0">{{ drink.nome }}</h3>
                  <span class="badge preco">R$ {{ drink.valor }}</span>
                </div>
                <small class="text-body-secondary mb-2">
                  <i class="bi bi-cup me-1"></i>{{ drink.copo }}
                </small>
                <p class="card-text text-body-secondary small flex-grow-1">
                  {{ drink.descricao }}
                </p>
                <button @click="selecionar(drink)" class="btn btn-bar w-100 mt-2">
                  Pedir este drink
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
import api from "@/services/api.js";
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "MenuView",
  components: { AlertComponent, LoadingComponent },
  data() {
    return {
      listaDrinks: [],
      listaLimitados: [],
      carregando: false,
      erro: "",
    };
  },
  methods: {
    async consultarMenu() {
      this.carregando = true;
      this.erro = "";
      try {
        const menu = await api.buscarMenu();
        this.listaDrinks = menu.drinks;
        this.listaLimitados = menu.limitado;
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    selecionar(drinkSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          drink: encodeURIComponent(JSON.stringify(drinkSelecionado)),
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
.titulo-limitado {
  color: var(--bar-ambar);
}
.card-limitado {
  position: relative;
  border: 2px solid var(--bar-ambar);
  box-shadow: 0 0 24px rgba(255, 179, 71, 0.35);
  background: linear-gradient(160deg, #3a2148 0%, #22163a 60%);
}
.faixa {
  position: absolute;
  top: 14px;
  left: -6px;
  z-index: 1;
  background: var(--bar-ambar);
  color: #2a1700;
  font-weight: 600;
  font-size: 0.8rem;
  padding: 4px 14px;
  border-radius: 0 6px 6px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
}
.btn-limitado {
  background: var(--bar-ambar);
  color: #2a1700;
  font-weight: 600;
}
.btn-limitado:hover {
  background: #ffa31f;
  color: #2a1700;
}
</style>
