<template>
  <div>
    <header class="intro">
      <span class="intro-rotulo">Cardápio digital</span>
      <h1 class="intro-frase">Do forno para a sua mesa.</h1>
      <p class="intro-texto">
        Escolha o sabor, monte o pedido e acompanhe até a entrega.
      </p>
    </header>

    <loading-component
      v-if="carregando"
      texto="Carregando o cardápio... na primeira vez pode levar até 1 minuto."
    />
    <div v-if="erro" class="mb-4">
      <alerta-component tipo="erro" :mensagem="erro" :fechavel="false" />
      <button class="btn btn-outline-fornly" @click="consultarMenu">
        Tentar de novo
      </button>
    </div>

    <section v-if="listaTradicionais.length" class="mb-5">
      <h2 class="h3 mb-4 titulo-secao">Tradicionais</h2>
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
                <span class="preco"
                >R$ {{ pizza.valor }} <small class="text-muted fw-normal">média</small></span
              >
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

    <section v-if="listaDoces.length">
      <h2 class="h3 mb-4 titulo-secao">Pizzas doces</h2>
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
                <span class="preco"
                >R$ {{ pizza.valor }} <small class="text-muted fw-normal">média</small></span
              >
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
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "MenuView",
  components: { AlertaComponent, LoadingComponent },
  data() {
    return {
      listaTradicionais: [],
      listaDoces: [],
      carregando: false,
      erro: "",
    };
  },
  methods: {
    async consultarMenu() {
      this.carregando = true;
      this.erro = "";
      try {
        const response = await fetch(`${this.$apiUrl}/menu`);
        if (!response.ok) throw new Error("status " + response.status);
        const jsonObj = await response.json();
        this.listaTradicionais = jsonObj.tradicionais;
        this.listaDoces = jsonObj.doces;
      } catch (e) {
        this.erro = "Não foi possível carregar o cardápio. Verifique sua conexão.";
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

<style scoped>
.intro {
  text-align: center;
  padding: 1rem 0 3.5rem;
}
.intro-rotulo {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--fornly-apoio);
  margin-bottom: 0.75rem;
}
.intro-frase {
  font-size: clamp(2.2rem, 6vw, 3.6rem);
  line-height: 1.1;
  margin-bottom: 1rem;
  color: var(--fornly-principal);
}
.intro-texto {
  max-width: 460px;
  margin: 0 auto;
  color: var(--fornly-suave);
  font-size: 1.05rem;
}
.titulo-secao {
  font-size: 1.9rem;
  margin-bottom: 1.5rem !important;
}
</style>
