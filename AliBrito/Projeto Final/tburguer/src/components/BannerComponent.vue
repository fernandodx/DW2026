<template>
  <header class="pizza-banner">
    <div class="container py-5">
      <p class="banner-eyebrow mb-2">MASSA ARTESANAL · FORNO ACESO</p>
      <h1 class="display-4 fw-bold mb-2">Um pedaço de felicidade.</h1>
      <p class="lead mb-0">Feita na hora, do nosso forno para a sua mesa.</p>
    </div>
  </header>
</template>

<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.pizza-banner {
  color: #fff8ed;
  background:
    linear-gradient(90deg, rgb(40 22 17 / 82%), rgb(40 22 17 / 20%)),
    url("https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=85")
      center 55% / cover;
  text-align: left;
}

.banner-eyebrow {
  color: #f3c66e;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.pizza-banner h1 {
  max-width: 42rem;
}
</style>
