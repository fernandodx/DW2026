<template>
  <article
    class="card h-100 pizza-card"
    :class="{ 'limited-card': pizza.limited }"
  >
    <div class="pizza-image-wrap">
      <img :src="pizza.photo" :alt="pizza.name" class="card-img-top pizza-image" />
      <span v-if="pizza.limited" class="badge limited-badge">
        <i class="bi bi-stars me-1" aria-hidden="true"></i>EDIÇÃO LIMITADA
      </span>
    </div>
    <div class="card-body d-flex flex-column text-start p-4">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
        <h3 class="h5 mb-0">{{ pizza.name }}</h3>
        <span class="badge price-badge">{{ formatPrice(pizza.basePrice) }}</span>
      </div>
      <p class="card-text text-muted small flex-grow-1">
        {{ pizza.description }}
      </p>
      <button class="btn btn-pizza fw-bold w-100 mt-2" @click="$emit('select', pizza)">
        <i class="bi bi-bag-plus me-2" aria-hidden="true"></i>Escolher pizza
      </button>
    </div>
  </article>
</template>

<script>
export default {
  name: "PizzaCard",
  props: {
    pizza: { type: Object, required: true },
  },
  emits: ["select"],
  methods: {
    formatPrice(value) {
      return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(value);
    },
  },
};
</script>

<style scoped>
.pizza-card {
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.pizza-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0.75rem 1.6rem rgb(74 39 22 / 13%);
}

.limited-card {
  border: 2px solid #e8ad45;
}

.pizza-image-wrap {
  position: relative;
}

.pizza-image {
  height: 210px;
  object-fit: cover;
}

.limited-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.55rem 0.7rem;
  background: #b52e25;
  color: white;
  letter-spacing: 0.04em;
}

.price-badge {
  flex-shrink: 0;
  background: #426b4c;
  color: white;
  font-size: 0.82rem;
}

@media (prefers-reduced-motion: reduce) {
  .pizza-card {
    transition: none;
  }
}
</style>
