<template>
  <main class="container page-section" id="produtos">
    <div class="section-heading">
      <div>
        <span class="section-eyebrow">ESCOLHA O SEU PRÓXIMO UPGRADE</span>
        <h1>Explore nossos produtos</h1>
        <p>Os melhores eletrônicos para trabalhar, jogar e se conectar.</p>
      </div>
      <label class="search-box">
        <i class="bi bi-search" aria-hidden="true"></i>
        <input
          v-model="search"
          type="search"
          placeholder="Buscar produto..."
          aria-label="Buscar produto"
        />
      </label>
    </div>

    <AlertComponent
      :show="!!alert.message"
      :type="alert.type"
      :message="alert.message"
      @close="alert.message = ''"
    />
    <LoadingComponent :show="loading" message="Carregando produtos..." />

    <template v-if="!loading">
      <section v-if="limitedProducts.length" class="limited-section mb-5">
        <div
          class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3"
        >
          <div>
            <span class="section-eyebrow text-danger">
              <i class="bi bi-fire me-1"></i> POR TEMPO LIMITADO
            </span>
            <h2 class="h3 mb-0">Ofertas especiais</h2>
          </div>
          <span class="limited-caption">
            Aproveite enquanto durarem os estoques
          </span>
        </div>
        <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
          <div
            v-for="product in filtered(limitedProducts)"
            :key="product.id"
            class="col"
          >
            <ProductCardComponent :product="product" @select="selectProduct" />
          </div>
        </div>
      </section>

      <section>
        <div
          class="d-flex align-items-center justify-content-between mb-3 gap-2"
        >
          <h2 class="h3 mb-0">Todos os produtos</h2>
          <span class="text-secondary small">
            {{ filtered(regularProducts).length }} produto(s)
          </span>
        </div>
        <div
          v-if="filtered(regularProducts).length"
          class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4"
        >
          <div
            v-for="product in filtered(regularProducts)"
            :key="product.id"
            class="col"
          >
            <ProductCardComponent :product="product" @select="selectProduct" />
          </div>
        </div>
        <div v-if="!filtered(products).length" class="empty-state">
          <i class="bi bi-search"></i>
          <h3>Nenhum produto encontrado</h3>
          <p>Tente buscar por outro nome ou categoria.</p>
        </div>
      </section>
    </template>
  </main>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import ProductCardComponent from "@/components/ProductCardComponent.vue";
import { api } from "@/services/api";

export default {
  name: "MenuView",
  components: { AlertComponent, LoadingComponent, ProductCardComponent },
  data() {
    return {
      products: [],
      loading: false,
      search: "",
      alert: { type: "info", message: "" },
    };
  },
  computed: {
    limitedProducts() {
      return this.products.filter((product) => product.limited);
    },
    regularProducts() {
      return this.products.filter((product) => !product.limited);
    },
  },
  methods: {
    async consultProducts() {
      this.loading = true;
      try {
        this.products = await api.get("/products");
      } catch (error) {
        this.alert = {
          type: "error",
          message:
            "Não foi possível carregar os produtos. Confira se a API está em execução.",
        };
      } finally {
        this.loading = false;
      }
    },
    filtered(products) {
      const term = this.search.trim().toLocaleLowerCase("pt-BR");
      return products.filter((product) =>
        `${product.name} ${product.categoryName} ${product.description}`
          .toLocaleLowerCase("pt-BR")
          .includes(term)
      );
    },
    selectProduct(product) {
      this.$router.push({
        name: "checkout",
        params: { id: product.id },
      });
    },
  },
  mounted() {
    this.consultProducts();
  },
};
</script>
