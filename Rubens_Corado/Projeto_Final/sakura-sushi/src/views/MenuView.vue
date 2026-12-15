<template>
  <div>
    <loading-component v-if="carregando" texto="Preparando o cardápio..." />

    <alerta-component
      v-else-if="erro"
      tipo="erro"
      titulo="Não conseguimos carregar o cardápio"
      :mensagem="erro"
    >
      <button class="btn btn-sm btn-sakura mt-2" @click="consultarMenu">
        <i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Tentar de novo
      </button>
    </alerta-component>

    <template v-else>
      <!-- Itens do tipo "limitado" vêm primeiro, com destaque -->
      <section v-if="listaLimitados.length" class="limitados mb-5">
        <h2 class="titulo-secao h3">
          <i class="bi bi-stars text-warning" aria-hidden="true"></i>
          Edição limitada
        </h2>
        <p class="limitados__aviso">
          Criações especiais do nosso sushiman, disponíveis só por pouco tempo.
        </p>
        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="prato in listaLimitados" :key="prato.id" class="col">
            <prato-card-component
              :prato="prato"
              limitado
              @selecionar="selecionar"
            />
          </div>
        </div>
      </section>

      <section>
        <h2 class="titulo-secao h3">Cardápio</h2>

        <div class="filtros mb-4" role="group" aria-label="Filtrar por categoria">
          <button
            v-for="categoria in categorias"
            :key="categoria"
            type="button"
            class="btn btn-sm rounded-pill"
            :class="
              categoriaAtiva === categoria ? 'btn-sakura' : 'btn-outline-sakura'
            "
            :aria-pressed="categoriaAtiva === categoria"
            @click="categoriaAtiva = categoria"
          >
            {{ categoria }}
          </button>
        </div>

        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="prato in pratosFiltrados" :key="prato.id" class="col">
            <prato-card-component :prato="prato" @selecionar="selecionar" />
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script>
import { api } from "@/services/api";
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import PratoCardComponent from "@/components/PratoCardComponent.vue";

const TODAS = "Todos";

export default {
  name: "MenuView",
  components: { AlertaComponent, LoadingComponent, PratoCardComponent },
  data() {
    return {
      listaMenu: [],
      listaLimitados: [],
      categoriaAtiva: TODAS,
      carregando: true,
      erro: "",
    };
  },
  computed: {
    categorias() {
      const unicas = new Set(this.listaMenu.map((p) => p.categoria));
      return [TODAS, ...unicas];
    },
    pratosFiltrados() {
      if (this.categoriaAtiva === TODAS) return this.listaMenu;
      return this.listaMenu.filter((p) => p.categoria === this.categoriaAtiva);
    },
  },
  methods: {
    async consultarMenu() {
      this.carregando = true;
      this.erro = "";
      try {
        const menu = await api.get("/menu");
        this.listaLimitados = menu.limitado || [];
        this.listaMenu = menu.pratos || [];
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    selecionar(prato) {
      // Vai só o id na URL: a próxima tela busca o prato na API,
      // então o link continua funcionando se a página for recarregada.
      this.$router.push({ path: "/config-pedido", query: { id: prato.id } });
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>

<style scoped>
.limitados {
  padding: 1.5rem;
  border-radius: 18px;
  background: radial-gradient(
      circle at 100% 0,
      rgba(232, 196, 90, 0.25),
      transparent 45%
    ),
    #fff8e6;
  border: 1px dashed var(--ouro);
}
.limitados__aviso {
  margin-top: -0.6rem;
  color: var(--sumi-suave);
  text-align: left;
}
.titulo-secao {
  text-align: left;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
