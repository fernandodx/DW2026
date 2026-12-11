<template>
  <main>
    <section class="hero">
      <div class="container hero-inner">
        <div>
          <span class="hero-kicker">TECNOLOGIA QUE TRANSFORMA</span>
          <h1>Mais performance.<br /><em>Mais possibilidades.</em></h1>
          <p>Os melhores equipamentos para trabalho, estudo e jogos.</p>
          <a href="#catalogo" class="hero-button">Ver ofertas <i class="bi bi-arrow-down"></i></a>
        </div>
      </div>
    </section>

    <section class="container categories">
      <div class="section-heading"><div><span>Explore</span><h2>Compre por categoria</h2></div></div>
      <div class="category-grid">
        <button v-for="category in categories" :key="category.name"
          :class="['category-button', { active: selectedCategory === category.name }]"
          @click="selectCategory(category.name)">
          <i :class="category.icon"></i><span>{{ category.name }}</span>
        </button>
      </div>
    </section>

    <section id="catalogo" class="container catalog">
      <div class="section-heading catalog-heading">
        <div><span>{{ selectedCategory === "Todas" ? "Catalogo completo" : selectedCategory }}</span><h2>Produtos em destaque</h2></div>
        <button v-if="hasFilters" class="clear-button" @click="clearFilters"><i class="bi bi-x-lg"></i> Limpar filtros</button>
      </div>
      <div class="filters">
        <label><span>Categoria</span><select v-model="selectedCategory"><option>Todas</option><option v-for="category in categoryNames" :key="category">{{ category }}</option></select></label>
        <label><span>Preco ate</span><select v-model.number="maxPrice"><option :value="0">Qualquer preco</option><option :value="500">R$ 500</option><option :value="1000">R$ 1.000</option><option :value="3000">R$ 3.000</option><option :value="7000">R$ 7.000</option></select></label>
      </div>
      <div v-if="loading" class="loading">Carregando produtos...</div>
      <div v-else-if="error" class="empty-state"><i class="bi bi-wifi-off"></i><h3>Erro ao carregar</h3><p>{{ error }}</p></div>
      <div v-else-if="filteredProducts.length" class="product-grid">
        <product-card v-for="product in filteredProducts" :key="product.id" :product="product" @add="addToCart" />
      </div>
      <div v-else class="empty-state"><i class="bi bi-search"></i><h3>Nenhum produto encontrado</h3><p>Tente alterar a pesquisa ou os filtros.</p></div>
    </section>

    <section v-if="promotions.length" class="container promotions">
      <div class="section-heading"><div><span>Economize agora</span><h2>Ofertas especiais</h2></div></div>
      <div class="product-grid"><product-card v-for="product in promotions" :key="product.id" :product="product" @add="addToCart" /></div>
    </section>
  </main>
</template>

<script>
import ProductCard from "@/components/ProductCard.vue";
import { addToCart } from "@/store/cart";

export default {
  name: "MenuView",
  components: { ProductCard },
  data: () => ({
    products: [],
    loading: true,
    error: "",
    search: "",
    selectedCategory: "Todas",
    maxPrice: 0,
    categoryNames: ["Computadores e notebooks","Processadores","Placas de video","Memorias RAM","Armazenamento SSD e HD","Perifericos","Monitores","Acessorios"],
    categories: [
      { name:"Computadores e notebooks", icon:"bi bi-laptop" },
      { name:"Processadores", icon:"bi bi-cpu" },
      { name:"Placas de video", icon:"bi bi-gpu-card" },
      { name:"Memorias RAM", icon:"bi bi-memory" },
      { name:"Armazenamento SSD e HD", icon:"bi bi-device-hdd" },
      { name:"Perifericos", icon:"bi bi-keyboard" },
      { name:"Monitores", icon:"bi bi-display" },
      { name:"Acessorios", icon:"bi bi-usb-symbol" },
    ],
  }),
  computed: {
    filteredProducts() {
      const term = this.search.trim().toLowerCase();
      return this.products.filter((product) =>
        (!term || product.nome.toLowerCase().includes(term)) &&
        (this.selectedCategory === "Todas" || product.categoria === this.selectedCategory) &&
        (!this.maxPrice || product.preco <= this.maxPrice)
      );
    },
    promotions() { return this.products.filter((product) => product.promocao).slice(0, 4); },
    hasFilters() { return !!this.search || this.selectedCategory !== "Todas" || this.maxPrice > 0; },
  },
  methods: {
    async loadProducts() {
      try {
        const response = await fetch(`${this.$apiUrl}/produtos`);
        if (!response.ok) throw new Error("Nao foi possivel conectar a API.");
        this.products = await response.json();
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },
    addToCart,
    selectCategory(category) {
      this.selectedCategory = this.selectedCategory === category ? "Todas" : category;
      document.querySelector("#catalogo")?.scrollIntoView({ behavior:"smooth" });
    },
    clearFilters() { this.search = ""; this.selectedCategory = "Todas"; this.maxPrice = 0; },
    onSearch(event) { this.search = event.detail; },
  },
  mounted() { this.loadProducts(); window.addEventListener("techstore-search", this.onSearch); },
  beforeUnmount() { window.removeEventListener("techstore-search", this.onSearch); },
};
</script>

<style scoped>
.hero { min-height:420px; background:linear-gradient(90deg,#07182ceF 0%,#0b1f3a99 48%,#1769aa22 100%),url("https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=85") center/cover; color:#fff; }
.hero-inner { min-height:420px; display:flex; align-items:center; }.hero-inner > div { max-width:600px; }
.hero-kicker { color:#63d2f4; font-size:12px; font-weight:900; letter-spacing:2px; }.hero h1 { margin:14px 0 10px; font-size:48px; line-height:1.08; }.hero h1 em { color:#63d2f4; font-style:normal; }.hero p { color:#dbe6f2; font-size:17px; }
.hero-button { display:inline-flex; gap:8px; align-items:center; margin-top:12px; background:#fff; color:#0b1f3a; border-radius:8px; padding:12px 18px; font-weight:800; }
.categories,.catalog,.promotions { padding-top:46px; }.section-heading { display:flex; align-items:end; justify-content:space-between; margin-bottom:20px; }.section-heading span { color:#1769aa; font-size:12px; font-weight:900; text-transform:uppercase; letter-spacing:1px; }.section-heading h2 { margin:5px 0 0; color:#0b1f3a; font-size:27px; }
.category-grid { display:grid; grid-template-columns:repeat(8,1fr); gap:10px; }.category-button { min-height:112px; border:1px solid #dde6f0; border-radius:12px; background:#fff; color:#4f5b6e; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; padding:10px; font-size:12px; font-weight:800; }.category-button i { font-size:25px; color:#1769aa; }.category-button:hover,.category-button.active { border-color:#1769aa; color:#1769aa; background:#edf6fc; }
.catalog-heading { align-items:center; }.clear-button { border:0; background:transparent; color:#dc3545; font-weight:800; }.filters { display:flex; gap:12px; margin-bottom:18px; }.filters label { display:flex; flex-direction:column; gap:5px; min-width:220px; color:#697386; font-size:12px; font-weight:800; }.filters select { height:42px; border:1px solid #dce4ef; border-radius:8px; background:#fff; padding:0 12px; }
.product-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; }.promotions { margin-top:20px; }.loading,.empty-state { grid-column:1/-1; text-align:center; padding:70px 20px; background:#fff; border:1px solid #e5edf5; border-radius:12px; color:#697386; }.empty-state i { font-size:34px; color:#1769aa; }.empty-state h3 { color:#172033; margin:10px 0 5px; }
@media(max-width:1000px) { .category-grid { grid-template-columns:repeat(4,1fr); }.product-grid { grid-template-columns:repeat(3,1fr); } }
@media(max-width:700px) { .hero h1 { font-size:36px; }.category-grid { grid-template-columns:repeat(2,1fr); }.product-grid { grid-template-columns:repeat(2,1fr); }.filters { flex-direction:column; }.filters label { min-width:100%; } }
@media(max-width:480px) { .product-grid { grid-template-columns:1fr; }.hero { min-height:380px; }.hero-inner { min-height:380px; } }
</style>
