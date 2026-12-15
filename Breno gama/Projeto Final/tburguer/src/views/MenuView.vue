<template>
  <div>
    <div
      class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4"
    >
      <div>
        <h2 class="h3 fw-bold mb-1">Cardápio de Gelatos</h2>
        <p class="text-muted mb-0 small">
          Escolha seu sabor favorito e personalize com casquinha, coberturas e
          bebidas.
        </p>
      </div>

      <div
        v-if="!carregando && !erroCarregamento && listaMenu.length"
        class="d-flex flex-wrap gap-2"
      >
        <button
          v-for="categoria in categoriasDisponiveis"
          :key="categoria"
          type="button"
          class="btn btn-sm rounded-pill fw-semibold"
          :class="
            categoriaAtiva === categoria
              ? 'tgelato-btn-primary'
              : 'btn-outline-secondary'
          "
          @click="categoriaAtiva = categoria"
        >
          {{ categoria }}
        </button>
      </div>
    </div>

    <loading-component
      v-if="carregando"
      message="Buscando sabores frescos no cardápio..."
    />

    <div v-else-if="erroCarregamento" class="my-3">
      <alert-message-component
        type="error"
        title="Falha ao carregar o cardápio"
        :message="erroCarregamento"
        :dismissible="false"
      />
      <div class="mt-3">
        <button
          type="button"
          class="btn tgelato-btn-primary btn-sm"
          @click="consultarMenu"
        >
          <i class="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>
          Tentar novamente
        </button>
      </div>
    </div>

    <div v-else-if="!itensFiltrados.length" class="text-center py-5">
      <alert-message-component
        type="info"
        title="Nenhum sabor encontrado"
        message="Não há gelatos disponíveis nesta categoria no momento."
        :dismissible="false"
      />
    </div>

    <div v-else class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      <div
        v-for="item in itensFiltrados"
        :key="`${item.limitado ? 'lim' : 'gel'}-${item.id}`"
        class="col"
      >
        <article
          class="card h-100 tgelato-card"
          :class="{ 'tgelato-card--limitado': item.limitado }"
        >
          <div class="position-relative">
            <img
              :src="item.foto"
              :alt="item.nome"
              class="card-img-top tgelato-card__img"
            />
            <span
              v-if="item.limitado"
              class="badge rounded-pill tgelato-badge-limitado position-absolute top-0 start-0 m-3 px-3 py-2 shadow-sm"
            >
              <i class="bi bi-stars me-1" aria-hidden="true"></i>
              Edição Limitada
            </span>
          </div>

          <div class="card-body d-flex flex-column">
            <div
              class="d-flex justify-content-between align-items-start gap-2 mb-2"
            >
              <div>
                <span
                  v-if="!item.limitado && item.categoria"
                  class="badge tgelato-badge-categoria mb-1"
                >
                  {{ item.categoria }}
                </span>
                <h3 class="h5 fw-bold mb-0">{{ item.nome }}</h3>
              </div>
              <span class="badge tgelato-badge-preco fs-6">
                R$ {{ formatarValor(item.valor) }}
              </span>
            </div>

            <p class="card-text text-muted small flex-grow-1 mb-3">
              {{ item.descricao }}
            </p>

            <button
              type="button"
              @click="selecionar(item)"
              class="btn fw-bold w-100 mt-auto"
              :class="
                item.limitado
                  ? 'tgelato-btn-limitado'
                  : 'tgelato-btn-outline'
              "
            >
              <i class="bi bi-bag-plus me-1" aria-hidden="true"></i>
              Monte o seu
            </button>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script>
import AlertMessageComponent from "@/components/AlertMessageComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { apiService } from "@/services/api";

export default {
  name: "MenuView",
  components: {
    AlertMessageComponent,
    LoadingComponent,
  },
  data() {
    return {
      listaMenu: [],
      carregando: false,
      erroCarregamento: "",
      categoriaAtiva: "Todos",
    };
  },
  computed: {
    categoriasDisponiveis() {
      const categorias = new Set(["Todos"]);
      this.listaMenu.forEach((item) => {
        if (item.limitado) {
          categorias.add("Edição Limitada");
        } else if (item.categoria) {
          categorias.add(item.categoria);
        }
      });
      return Array.from(categorias);
    },
    itensFiltrados() {
      if (this.categoriaAtiva === "Todos") {
        return this.listaMenu;
      }
      if (this.categoriaAtiva === "Edição Limitada") {
        return this.listaMenu.filter((item) => item.limitado);
      }
      return this.listaMenu.filter(
        (item) => !item.limitado && item.categoria === this.categoriaAtiva
      );
    },
  },
  methods: {
    formatarValor(valor) {
      return Number(valor || 0)
        .toFixed(2)
        .replace(".", ",");
    },
    async consultarMenu() {
      this.carregando = true;
      this.erroCarregamento = "";
      try {
        const jsonObj = await apiService.getMenu();
        const limitados = Array.isArray(jsonObj.limitado)
          ? jsonObj.limitado.map((item) => ({
              ...item,
              limitado: true,
              categoria: item.categoria || "Edição Limitada",
            }))
          : [];

        const gelatosRegulares = Array.isArray(jsonObj.gelatos)
          ? jsonObj.gelatos.map((item) => ({
              ...item,
              limitado: Boolean(item.limitado),
            }))
          : [];

        this.listaMenu = [...limitados, ...gelatosRegulares];
      } catch (error) {
        this.erroCarregamento =
          error.message || "Não foi possível carregar os sabores do cardápio.";
      } finally {
        this.carregando = false;
      }
    },
    selecionar(gelatoSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          gelato: encodeURIComponent(JSON.stringify(gelatoSelecionado)),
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
.tgelato-card {
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid #eedbe2;
  background-color: #ffffff;
  box-shadow: 0 6px 18px rgba(59, 31, 43, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.tgelato-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(59, 31, 43, 0.12);
}

.tgelato-card--limitado {
  border: 2px solid #e09f3e;
  background: linear-gradient(180deg, #fffaf0 0%, #ffffff 42%);
  box-shadow: 0 10px 24px rgba(224, 159, 62, 0.18);
}

.tgelato-card__img {
  height: 205px;
  object-fit: cover;
}

.tgelato-badge-limitado {
  background: linear-gradient(135deg, #d97706 0%, #d6336c 100%);
  color: #ffffff;
  font-size: 0.78rem;
  letter-spacing: 0.02em;
}

.tgelato-badge-categoria {
  background-color: #fde8ef;
  color: #8c1d46;
  font-weight: 600;
}

.tgelato-badge-preco {
  background-color: #2a9d8f;
  color: #ffffff;
  white-space: nowrap;
}

.tgelato-btn-primary {
  background-color: #d6336c;
  border-color: #d6336c;
  color: #ffffff;
}

.tgelato-btn-primary:hover {
  background-color: #b82559;
  border-color: #b82559;
  color: #ffffff;
}

.tgelato-btn-outline {
  border: 2px solid #d6336c;
  color: #b82559;
  background-color: transparent;
}

.tgelato-btn-outline:hover {
  background-color: #d6336c;
  color: #ffffff;
}

.tgelato-btn-limitado {
  background: linear-gradient(135deg, #d97706 0%, #d6336c 100%);
  border: none;
  color: #ffffff;
}

.tgelato-btn-limitado:hover {
  opacity: 0.92;
  color: #ffffff;
}
</style>
