<template>
  <article class="product-card h-100">
    <div class="product-image-wrap">
      <img
        :src="product.image"
        :alt="product.name"
        class="product-image"
        loading="lazy"
      />
      <span v-if="product.limited" class="limited-badge">
        <i class="bi bi-fire me-1"></i> OFERTA LIMITADA
      </span>
      <span v-else-if="product.isNew" class="new-badge">LANÇAMENTO</span>
    </div>
    <div class="product-card-body">
      <span class="product-category">{{
        product.categoryName || "Eletrônicos"
      }}</span>
      <h3>{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      <div class="d-flex align-items-end justify-content-between mt-auto gap-2">
        <div>
          <span v-if="product.oldPrice" class="old-price">
            R$ {{ money(product.oldPrice) }}
          </span>
          <div class="product-price">R$ {{ money(product.price) }}</div>
        </div>
        <button
          class="btn btn-primary add-button"
          type="button"
          @click="$emit('select', product)"
        >
          Comprar <i class="bi bi-arrow-right ms-1"></i>
        </button>
      </div>
    </div>
  </article>
</template>

<script>
export default {
  name: "ProductCardComponent",
  props: { product: { type: Object, required: true } },
  emits: ["select"],
  methods: {
    money(value) {
      return Number(value).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      });
    },
  },
};
</script>
