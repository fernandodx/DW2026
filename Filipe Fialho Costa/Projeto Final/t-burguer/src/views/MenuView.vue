<template>
  <div>
    <alert-component
      :tipo="alerta.tipo"
      :mensagem="alerta.mensagem"
      @fechar="alerta.mensagem = ''"
    />

    <loading-component
      v-if="isLoading"
      mensagem="Carregando catálogo da T-Tech Eletrônicos..."
    />

    <template v-else>
      <!-- Seção em destaque: Itens do tipo 'limitado' (Item 1.2) -->
      <section v-if="listaLimitados.length > 0" class="mb-5">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h1 class="h3 fw-bold mb-1 d-flex align-items-center gap-2">
              <i class="bi bi-lightning-charge-fill text-warning"></i>
              <span>Edição Limitada</span>
            </h1>
            <p class="text-muted small mb-0">
              Lotes exclusivos e colecionáveis com disponibilidade reduzida
            </p>
          </div>
          <span class="badge rounded-pill badge-limitado px-3 py-2">
            Exclusivo T-Tech
          </span>
        </div>

        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="item in listaLimitados" :key="'lim-' + item.id" class="col">
            <div class="card h-100 card-limitado shadow">
              <div class="position-relative">
                <img
                  :src="item.foto"
                  :alt="item.nome"
                  class="card-img-top"
                  style="height: 210px; object-fit: cover"
                />
                <span
                  class="badge badge-limitado position-absolute top-0 start-0 m-3 px-3 py-2 shadow-sm"
                >
                  <i class="bi bi-star-fill me-1"></i>Edição Limitada
                </span>
              </div>

              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <h2 class="h5 fw-bold text-white mb-0">{{ item.nome }}</h2>
                  <span class="badge bg-warning text-dark fs-6">
                    {{ formatarMoeda(item.valor) }}
                  </span>
                </div>

                <p class="card-text text-light opacity-75 small flex-grow-1">
                  {{ item.descricao }}
                </p>

                <button
                  @click="selecionar(item)"
                  class="btn btn-limitado fw-bold w-100 mt-3"
                >
                  <i class="bi bi-sliders me-1"></i> Configurar Edição Limitada
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Catálogo Principal -->
      <section>
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h2 class="h3 fw-bold mb-0">
            <i class="bi bi-grid-fill text-info me-2"></i>Catálogo de Eletrônicos
          </h2>
          <span class="text-muted small">
            {{ listaProdutos.length }} produtos disponíveis
          </span>
        </div>

        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="produto in listaProdutos" :key="'prod-' + produto.id" class="col">
            <div class="card h-100 card-produto shadow-sm border-0">
              <div class="position-relative">
                <img
                  :src="produto.foto"
                  :alt="produto.nome"
                  class="card-img-top"
                  style="height: 190px; object-fit: cover"
                />
                <span
                  v-if="produto.eh_novidade"
                  class="badge bg-info text-dark position-absolute top-0 start-0 m-2"
                >
                  Novidade
                </span>
              </div>

              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <h3 class="h5 fw-bold mb-0">{{ produto.nome }}</h3>
                  <span class="badge bg-dark text-info fs-6">
                    {{ formatarMoeda(produto.valor) }}
                  </span>
                </div>

                <p class="card-text text-muted small flex-grow-1">
                  {{ produto.descricao }}
                </p>

                <button
                  @click="selecionar(produto)"
                  class="btn btn-outline-tech fw-bold w-100 mt-2"
                >
                  <i class="bi bi-cart-plus me-1"></i> Configurar Pedido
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
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "MenuView",
  components: { AlertComponent, LoadingComponent },
  data() {
    return {
      isLoading: false,
      listaLimitados: [],
      listaProdutos: [],
      alerta: { tipo: "erro", mensagem: "" },
    };
  },
  computed: {
    baseUrl() {
      return (
        this.$apiUrl || process.env.VUE_APP_API_URL || "http://localhost:3000"
      );
    },
  },
  methods: {
    async consultarMenu() {
      this.isLoading = true;
      try {
        const response = await fetch(`${this.baseUrl}/menu`);
        if (!response.ok) throw new Error("Falha ao buscar catálogo");
        const jsonObj = await response.json();
        this.listaLimitados = jsonObj.limitado || [];
        this.listaProdutos = jsonObj.produtos || [];
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          mensagem: "Não foi possível carregar o catálogo. Verifique se a API está rodando.",
        };
      } finally {
        this.isLoading = false;
      }
    },
    selecionar(produtoSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          produto: encodeURIComponent(JSON.stringify(produtoSelecionado)),
        },
      });
    },
    formatarMoeda(valor) {
      return Number(valor).toLocaleString("pt-BR", {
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

<style scoped>
.card-limitado {
  background: linear-gradient(145deg, #0f172a 0%, #1e293b 100%);
  border: 2px solid var(--tech-limited, #f59e0b);
  border-radius: 0.75rem;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-limitado:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(245, 158, 11, 0.22) !important;
}

.badge-limitado {
  background-color: var(--tech-limited, #f59e0b);
  color: #0f172a;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.btn-limitado {
  background-color: var(--tech-limited, #f59e0b);
  border-color: var(--tech-limited, #f59e0b);
  color: #0f172a;
  transition: background-color 0.2s ease;
}

.btn-limitado:hover {
  background-color: #d97706;
  border-color: #d97706;
  color: #0f172a;
}

.card-produto {
  border-radius: 0.75rem;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-produto:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(15, 23, 42, 0.1) !important;
}

.btn-outline-tech {
  color: var(--tech-primary, #0284c7);
  border-color: var(--tech-primary, #0284c7);
  transition: all 0.2s ease;
}

.btn-outline-tech:hover {
  background-color: var(--tech-primary, #0284c7);
  border-color: var(--tech-primary, #0284c7);
  color: #ffffff;
}
</style>