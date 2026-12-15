<template>
  <div>
    <h1 class="h3 mb-3">Cardápio</h1>
    <carregamento-component v-if="carregando" mensagem="Carregando cardápio..." />
    <alerta-component v-bind="alerta" />
    <template v-if="!carregando && !alerta.mensagem">
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <div v-for="cookie in listaMenu" :key="cookie.id" class="col">
          <div class="card h-100" :class="{ 'cookie-limitado': cookie.tipo === 'limitado' }">
            <img
              :src="cookie.foto"
              :alt="cookie.nome"
              class="card-img-top"
              style="height: 210px; object-fit: cover"
            />
            <div class="card-body d-flex flex-column">
              <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                <h2 class="h5 mb-0">{{ cookie.nome }}</h2>
                <span v-if="cookie.tipo === 'limitado'" class="badge selo-limitado">
                  Edição limitada
                </span>
              </div>
              <p class="card-text text-body-secondary flex-grow-1">{{ cookie.descricao }}</p>
              <div class="mb-3">
                <label :for="'tamanho-' + cookie.id" class="form-label">Tamanho</label>
                <select
                  :id="'tamanho-' + cookie.id"
                  v-model="tamanhosPorCookie[cookie.id]"
                  class="form-select"
                >
                  <option :value="undefined" disabled>Selecione o tamanho</option>
                  <option v-for="tamanho in listaTamanhos" :key="tamanho.id" :value="tamanho">
                    {{ tamanho.descricao }}
                  </option>
                </select>
                <div aria-live="polite">
                  <p v-if="tamanhosPorCookie[cookie.id]" class="fw-bold mt-2 mb-0">
                    {{ formatarValor(tamanhosPorCookie[cookie.id].valorCentavos) }}
                  </p>
                </div>
              </div>
              <router-link
                :to="{
                  name: 'config-pedido',
                  query: { cookie: cookie.id, tamanho: tamanhosPorCookie[cookie.id]?.id },
                }"
                class="btn btn-vinho fw-bold"
              >
                Escolher {{ cookie.nome }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";
import CarregamentoComponent from "@/components/CarregamentoComponent.vue";
import formatarValor from "@/formatarValor";

export default {
  name: "MenuView",
  components: { AlertaComponent, CarregamentoComponent },
  data() {
    return {
      listaMenu: [],
      listaTamanhos: [],
      tamanhosPorCookie: {},
      carregando: true,
      alerta: {},
    };
  },
  methods: {
    formatarValor,
    async consultarMenu() {
      try {
        const [respostaMenu, respostaTamanhos] = await Promise.all([
          fetch(`${this.$apiUrl}/menu`),
          fetch(`${this.$apiUrl}/tamanhos`),
        ]);
        if (!respostaMenu.ok || !respostaTamanhos.ok) {
          throw new Error("Falha ao consultar o cardápio.");
        }

        const [menu, tamanhos] = await Promise.all([
          respostaMenu.json(),
          respostaTamanhos.json(),
        ]);
        this.listaMenu = [...menu.cookies, ...menu.limitado];
        this.listaTamanhos = tamanhos;
        if (!this.listaMenu.length) {
          this.alerta = { tipo: "informacao", mensagem: "O cardápio está vazio." };
        }
      } catch {
        this.alerta = { tipo: "erro", mensagem: "Não foi possível carregar o cardápio." };
      } finally {
        this.carregando = false;
      }
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>
