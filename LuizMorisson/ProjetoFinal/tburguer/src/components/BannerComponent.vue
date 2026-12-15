<template>
  <div
    class="banner-pizzaria text-white py-5"
    :style="{
      backgroundImage:
        'linear-gradient(90deg, rgba(28, 12, 8, 0.35) 0%, rgba(28, 12, 8, 0.85) 100%), url(/img/banner-pizza.jpg)',
    }"
  >
    <div class="container text-end py-3">
      <h1 class="fw-bold text-warning display-6">
        Pizzas Artesanais no Forno a Lenha
      </h1>
      <p class="text-light mb-0 fs-5">
        Massa de fermentação natural e ingredientes selecionados
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.banner-pizzaria {
  background-position: center;
  background-size: cover;
  border-bottom: 4px solid #15803d;
}
</style>
