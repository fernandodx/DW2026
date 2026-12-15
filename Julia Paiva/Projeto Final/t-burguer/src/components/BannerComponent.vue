<template>
  <div
    class="hero-banner"
  >
    <div class="container py-5">
      <div class="hero-copy">
        <p class="text-uppercase small fw-bold mb-2">Pizza artesanal · forno a lenha</p>
        <h1 class="display-5 fw-bold mb-2">O sabor de reunir.</h1>
        <p class="lead mb-0">Receitas da casa, ingredientes frescos e massa de fermentação natural.</p>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.hero-banner {
  position: relative;
  overflow: hidden;
  background:
    linear-gradient(90deg, rgb(29 21 17 / 88%), rgb(29 21 17 / 24%)),
    url("https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=90")
      center 52% / cover;
  color: #fff8f0;
}

.hero-copy {
  max-width: 600px;
}

.hero-copy > p:first-child {
  color: #f3b455;
  letter-spacing: 0.12em;
}

@media (max-width: 576px) {
  .hero-banner {
    background-position: 58% center;
  }
}
</style>
