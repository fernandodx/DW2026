<template>
  <div>
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
      <div>
        <h2 class="font-serif-pizza h3 fw-bold mb-1">Nosso Cardápio</h2>
        <p class="text-muted mb-0 small">
          Escolha uma pizza artesanal para personalizar massa, tamanho, bordas e bebidas.
        </p>
      </div>
      <router-link to="/pedidos" class="btn btn-outline-pizza btn-sm align-self-start">
        <i class="bi bi-receipt me-1"></i>Acompanhar Pedidos
      </router-link>
    </div>

    <loading-component
      v-if="carregando"
      mensagem="Buscando sabores frescos do forno..."
      tamanho="lg"
    />

    <alerta-component
      v-else-if="erroCarregamento"
      tipo="erro"
      titulo="Não foi possível carregar o cardápio"
      :mensagem="erroCarregamento"
      :fechavel="false"
      class="mb-4"
    />

    <div v-if="!carregando && erroCarregamento" class="text-center mb-4">
      <button @click="consultarMenu" class="btn btn-pizza">
        <i class="bi bi-arrow-clockwise me-1"></i>Tentar novamente
      </button>
    </div>

    <template v-else-if="!carregando">
      <!-- Seção com destaque visual para itens do tipo 'limitado' -->
      <section v-if="listaLimitado.length" class="secao-limitada p-3 p-md-4 mb-5">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div class="d-flex align-items-center gap-2">
            <span class="badge badge-limitado px-3 py-2">
              <i class="bi bi-stars me-1"></i>Edição Limitada
            </span>
            <h3 class="font-serif-pizza h4 fw-bold mb-0 text-limitado">
              Especiais do Chef por Tempo Limitado
            </h3>
          </div>
          <small class="text-limitado fw-semibold">
            <i class="bi bi-fire me-1"></i>Disponíveis enquanto durar a safra
          </small>
        </div>

        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="pizza in listaLimitado" :key="`lim-${pizza.id}`" class="col">
            <div class="card card-limitada h-100 shadow-sm">
              <div class="card-img-wrapper">
                <img
                  :src="pizza.foto"
                  :alt="pizza.nome"
                  class="card-img-top pizza-img-limitada"
                />
                <span class="fita-limitada">
                  <i class="bi bi-stars me-1"></i>Edição Limitada
                </span>
              </div>
              <div class="card-body d-flex flex-column text-start">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <h4 class="font-serif-pizza h5 fw-bold mb-0">
                    {{ pizza.nome }}
                  </h4>
                  <span class="badge preco-limitado fs-6">
                    {{ formatarMoeda(pizza.valor) }}
                  </span>
                </div>
                <p class="card-text text-muted small flex-grow-1">
                  {{ pizza.descricao }}
                </p>
                <button
                  @click="selecionar(pizza)"
                  class="btn btn-pizza w-100 mt-2"
                >
                  <i class="bi bi-bag-plus me-1"></i>Pedir Edição Limitada
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Cardápio Tradicional & Especial -->
      <section>
        <div class="d-flex align-items-center gap-2 mb-3">
          <i class="bi bi-award-fill text-danger fs-5"></i>
          <h3 class="font-serif-pizza h4 fw-bold mb-0">
            Clássicas &amp; Especiais da Casa
          </h3>
        </div>

        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="pizza in listaMenu" :key="pizza.id" class="col">
            <div class="card card-pizza h-100 shadow-sm">
              <div class="card-img-wrapper">
                <img
                  :src="pizza.foto"
                  :alt="pizza.nome"
                  class="card-img-top pizza-img"
                />
                <span v-if="pizza.eh_novidade" class="badge bg-success fita-novidade">
                  Novidade
                </span>
              </div>
              <div class="card-body d-flex flex-column text-start">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                  <h4 class="font-serif-pizza h5 fw-bold mb-0">
                    {{ pizza.nome }}
                  </h4>
                  <span class="badge preco-pizza">
                    {{ formatarMoeda(pizza.valor) }}
                  </span>
                </div>
                <small class="text-uppercase text-categoria fw-semibold mb-2">
                  {{ pizza.categoria || "Tradicional" }}
                </small>
                <p class="card-text text-muted small flex-grow-1">
                  {{ pizza.descricao }}
                </p>
                <button
                  @click="selecionar(pizza)"
                  class="btn btn-outline-pizza w-100 mt-2"
                >
                  <i class="bi bi-sliders me-1"></i>Monte a sua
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
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "MenuView",
  components: {
    AlertaComponent,
    LoadingComponent,
  },
  data() {
    return {
      listaLimitado: [],
      listaMenu: [],
      carregando: false,
      erroCarregamento: "",
    };
  },
  methods: {
    formatarMoeda(valor) {
      return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
    async consultarMenu() {
      this.carregando = true;
      this.erroCarregamento = "";
      try {
        const response = await fetch(`${this.$apiUrl}/menu`);
        if (!response.ok) {
          throw new Error(`Erro ao consultar cardápio (HTTP ${response.status}).`);
        }
        const jsonObj = await response.json();
        this.listaLimitado = Array.isArray(jsonObj.limitado)
          ? jsonObj.limitado
          : [];
        this.listaMenu = Array.isArray(jsonObj.pizzas) ? jsonObj.pizzas : [];
      } catch (erro) {
        this.erroCarregamento =
          erro.message ||
          "Verifique se o servidor da API está rodando e tente novamente.";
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
.secao-limitada {
  background: linear-gradient(135deg, #fffbeb 0%, #fef2f2 100%);
  border: 2px solid #f59e0b;
  border-radius: 1rem;
  box-shadow: 0 10px 26px rgba(185, 28, 28, 0.08);
}

.text-limitado {
  color: #7f1d1d;
}

.badge-limitado {
  background: linear-gradient(90deg, #b91c1c, #d97706);
  color: #ffffff;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-radius: 999px;
}

.card-limitada {
  border: 2px solid #f59e0b;
  border-radius: 0.9rem;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-limitada:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(185, 28, 28, 0.14) !important;
}

.card-pizza {
  border: 1px solid #eadfd4;
  border-radius: 0.9rem;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-pizza:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 22px rgba(30, 22, 20, 0.1) !important;
}

.card-img-wrapper {
  position: relative;
  overflow: hidden;
}

.pizza-img-limitada {
  height: 220px;
  object-fit: cover;
}

.pizza-img {
  height: 195px;
  object-fit: cover;
}

.fita-limitada {
  position: absolute;
  top: 12px;
  left: 12px;
  background: linear-gradient(90deg, #b91c1c, #d97706);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.fita-novidade {
  position: absolute;
  top: 12px;
  left: 12px;
  font-size: 0.74rem;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
}

.preco-limitado {
  background-color: #b91c1c;
  color: #ffffff;
  font-weight: 700;
}

.preco-pizza {
  background-color: #15803d;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 700;
}

.text-categoria {
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  color: #9a5b25;
}
</style>
