<template>
  <div>
    <loading-component v-if="carregando" mensagem="Preparando o cardápio…" />

    <alert-component v-else-if="erro" tipo="erro" titulo="Não conseguimos carregar o cardápio" :mensagem="erro">
      <button type="button" class="btn btn-sm btn-outline-light" @click="consultarMenu">
        <i class="bi bi-arrow-clockwise me-1"></i> Tentar novamente
      </button>
    </alert-component>

    <template v-else>
      <section v-if="listaLimitado.length" class="secao secao--limitado" aria-labelledby="titulo-limitado">
        <div class="secao__cabecalho">
          <h2 id="titulo-limitado" class="secao__titulo">
            <i class="bi bi-stars text-warning"></i> Edição limitada
          </h2>
          <p class="secao__sub">Sabores especiais por tempo curto. Quando acabar, só ano que vem!</p>
        </div>
        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="item in listaLimitado" :key="item.id" class="col">
            <donut-card-component :item="item" destaque @selecionar="selecionar" />
          </div>
        </div>
      </section>

      <section class="secao" aria-labelledby="titulo-cardapio">
        <div class="secao__cabecalho">
          <h2 id="titulo-cardapio" class="secao__titulo"><i class="bi bi-cookie"></i> Cardápio</h2>
          <p class="secao__sub">Preço por unidade. Na próxima tela você escolhe a embalagem: quanto maior a caixa, maior o desconto.</p>
        </div>
        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          <div v-for="item in listaDonuts" :key="item.id" class="col">
            <donut-card-component :item="item" @selecionar="selecionar" />
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script>
import DonutCardComponent from "@/components/DonutCardComponent.vue";
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { api } from "@/services/api";

export default {
  name: "MenuView",
  components: { DonutCardComponent, AlertComponent, LoadingComponent },
  data() {
    return {
      listaLimitado: [],
      listaDonuts: [],
      carregando: true,
      erro: "",
    };
  },
  methods: {
    async consultarMenu() {
      this.carregando = true;
      this.erro = "";
      try {
        const menu = await api.get("/menu");
        this.listaLimitado = menu.limitado || [];
        this.listaDonuts = menu.donuts || [];
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    selecionar(item) {
      this.$router.push({ path: "/config-pedido", query: { id: item.id } });
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>

<style scoped>
.secao {
  margin-bottom: 2.8rem;
  text-align: left;
}
.secao__cabecalho {
  margin-bottom: 1.2rem;
}
.secao__titulo {
  font-family: var(--fonte-titulo);
  font-weight: 500;
  font-size: 1.7rem;
  color: var(--tema-900);
  margin: 0;
}
.secao__sub {
  margin: 0.2rem 0 0;
  color: #8a6a58;
}
.secao--limitado {
  background: linear-gradient(135deg, #fff7da 0%, #ffe9f3 55%, #dff6f2 100%);
  border-radius: 1.5rem;
  padding: 1.5rem 1.25rem 1.75rem;
  box-shadow: inset 0 0 0 2px rgba(247, 201, 72, 0.6);
}
</style>
