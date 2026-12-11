<template>
  <div id="produtos">
    <alerta-component
      :mensagem="mensagemAlerta"
      :tipo="tipoAlerta"
      @fechar="mensagemAlerta = ''"
    />

    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-success" role="status"></div>
      <p class="text-muted mt-2 mb-0">Carregando catálogo...</p>
    </div>

    <template v-else-if="listaLimitadas.length || listaTradicionais.length">
      <!-- Edições limitadas: vêm da chave "limitado" do /menu -->
      <section class="mb-5">
        <h2 class="h3 fw-bold mb-1">
          <i class="bi bi-star-fill text-warning"></i> Edições limitadas
        </h2>
        <p class="text-muted mb-4">
          Camisas que marcaram a história do futebol.
        </p>
        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="camisa in listaLimitadas" :key="camisa.id" class="col">
            <div class="card h-100 shadow-sm border-warning border-2">
              <img
                :src="camisa.foto"
                :alt="camisa.nome"
                class="card-img-top bg-white p-3"
                style="height: 340px; object-fit: contain"
                @error="$event.target.src = '/img/sem-foto.svg'"
              />
              <div class="card-body d-flex flex-column">
                <span class="badge bg-warning text-dark align-self-start mb-2">
                  <i class="bi bi-star-fill"></i> Edição limitada
                </span>
                <h3 class="h4 mb-2">{{ camisa.nome }}</h3>
                <p class="card-text text-muted flex-grow-1">
                  {{ camisa.descricao }}
                </p>
                <p class="fs-3 fw-bold text-success mb-3">
                  {{ formatarPreco(camisa.valor) }}
                </p>
                <button
                  @click="selecionar(camisa)"
                  class="btn btn-success fw-bold w-100"
                >
                  Personalizar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Catálogo tradicional com filtro por categoria -->
      <section>
        <div
          class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4"
        >
          <div>
            <h2 class="h3 fw-bold mb-1">Catálogo de camisas</h2>
            <p class="text-muted mb-0">Encontre a camisa do seu time.</p>
          </div>
          <div
            class="btn-group"
            role="group"
            aria-label="Filtrar por categoria"
          >
            <button
              v-for="filtro in listaFiltros"
              :key="filtro.valor"
              type="button"
              class="btn"
              :class="
                filtroCategoria === filtro.valor
                  ? 'btn-success'
                  : 'btn-outline-success'
              "
              @click="filtroCategoria = filtro.valor"
            >
              {{ filtro.nome }}
            </button>
          </div>
        </div>

        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="camisa in listaFiltrada" :key="camisa.id" class="col">
            <div class="card h-100 shadow-sm border-0">
              <img
                :src="camisa.foto"
                :alt="camisa.nome"
                class="card-img-top bg-white p-3"
                style="height: 280px; object-fit: contain"
                @error="$event.target.src = '/img/sem-foto.svg'"
              />
              <div class="card-body d-flex flex-column">
                <h3 class="h5 mb-2">{{ camisa.nome }}</h3>
                <p class="card-text text-muted small flex-grow-1">
                  {{ camisa.descricao }}
                </p>
                <p class="fs-4 fw-bold text-success mb-3">
                  {{ formatarPreco(camisa.valor) }}
                </p>
                <button
                  @click="selecionar(camisa)"
                  class="btn btn-success fw-bold w-100"
                >
                  Personalizar
                </button>
              </div>
            </div>
          </div>
        </div>
        <p
          v-if="listaFiltrada.length === 0"
          class="text-muted text-center mt-4"
        >
          Nenhuma camisa encontrada nesta categoria.
        </p>
      </section>
    </template>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "CatalogoView",
  components: { AlertaComponent },
  data() {
    return {
      listaLimitadas: [],
      listaTradicionais: [],
      listaFiltros: [
        { valor: "todas", nome: "Todas" },
        { valor: "clube", nome: "Clubes" },
        { valor: "selecao", nome: "Seleções" },
      ],
      filtroCategoria: "todas",
      carregando: false,
      mensagemAlerta: "",
      tipoAlerta: "info",
    };
  },
  computed: {
    listaFiltrada() {
      if (this.filtroCategoria === "todas") {
        return this.listaTradicionais;
      }
      return this.listaTradicionais.filter(
        (camisa) => camisa.categoria === this.filtroCategoria
      );
    },
  },
  methods: {
    mostrarAlerta(tipo, mensagem) {
      this.tipoAlerta = tipo;
      this.mensagemAlerta = mensagem;
    },
    async consultarMenu() {
      this.carregando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/menu`);
        if (!response.ok) {
          this.mostrarAlerta(
            "danger",
            `Não foi possível carregar o catálogo (código ${response.status}).`
          );
          return;
        }
        const jsonObj = await response.json();
        this.listaLimitadas = jsonObj.limitado;
        this.listaTradicionais = jsonObj.tradicionais;
      } catch (erro) {
        console.error(erro);
        this.mostrarAlerta(
          "danger",
          "Erro de comunicação com a API. Verifique se o servidor está em execução."
        );
      } finally {
        this.carregando = false;
      }
    },
    selecionar(camisaSelecionada) {
      // Envia apenas o id; o preço é buscado novamente no servidor
      this.$router.push({
        path: "/config-pedido",
        query: { id: camisaSelecionada.id },
      });
    },
    formatarPreco(valor) {
      return valor.toLocaleString("pt-BR", {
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

<style scoped></style>
