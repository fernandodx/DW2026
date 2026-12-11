<template>
  <article class="product-card">
    <span v-if="product.tipo === 'limitado'" class="limited-badge">OFERTA LIMITADA</span>
    <span v-else-if="product.promocao" class="promo-badge">Oferta</span>
    <span v-else class="stock-badge">Disponivel</span>
    <div class="product-image-wrap">
      <img :src="product.imagem" :alt="product.nome" />
    </div>
    <div class="product-content">
      <span class="product-category">{{ product.categoria }}</span>
      <h3>{{ product.nome }}</h3>
      <p>{{ product.descricao }}</p>
      <div class="product-stock">
        <i class="bi bi-box-seam"></i>
        {{ product.estoque > 0 ? `${product.estoque} em estoque` : "Sem estoque" }}
      </div>
      <strong class="product-price">{{ formatPrice(product.preco) }}</strong>
      <button
        class="add-button"
        :disabled="product.estoque <= 0"
        @click="$emit('add', product)"
      >
        <i class="bi bi-cart-plus"></i>
        {{ product.estoque > 0 ? "Adicionar ao carrinho" : "Indisponivel" }}
      </button>
    </div>
  </article>
</template>

<script>
export default {
  name: "ProductCard",
  props: { product: { type: Object, required: true } },
  emits: ["add"],
  methods: {
    formatPrice(value) {
      return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
    },
  },
};
</script>

<style scoped>
.product-card { position:relative; height:100%; background:#fff; border:1px solid #e6edf5; border-radius:14px; overflow:hidden; transition:.2s ease; }
.product-card:hover { transform:translateY(-3px); box-shadow:0 12px 28px #0b1f3a14; }
.promo-badge,.stock-badge,.limited-badge { position:absolute; z-index:2; top:12px; left:12px; border-radius:6px; padding:5px 8px; font-size:11px; font-weight:800; }
.limited-badge { background:#d97706; color:#fff; box-shadow:0 4px 12px #d9770644; }
.product-card:has(.limited-badge) { border:2px solid #d97706; }
.promo-badge { background:#ff6b35; color:#fff; }.stock-badge { background:#e7f7ef; color:#198754; }
.product-image-wrap { height:190px; display:grid; place-items:center; background:#f7f9fc; border-bottom:1px solid #edf1f6; }
.product-image-wrap img { width:100%; height:100%; object-fit:cover; }
.product-content { padding:18px; }.product-category { color:#1769aa; font-size:12px; font-weight:800; text-transform:uppercase; }
.product-content h3 { min-height:44px; margin:7px 0 5px; font-size:17px; line-height:1.3; }
.product-content p { min-height:38px; margin:0 0 8px; color:#697386; font-size:13px; }
.product-stock { color:#198754; font-size:12px; margin-bottom:10px; }.product-price { display:block; color:#0b1f3a; font-size:21px; margin-bottom:12px; }
.add-button { width:100%; height:42px; border:0; border-radius:8px; color:#fff; background:#1769aa; font-weight:800; }.add-button:hover { background:#0b4f82; }.add-button:disabled { background:#adb5bd; }
</style>
