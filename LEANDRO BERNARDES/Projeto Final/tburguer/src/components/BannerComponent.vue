<template>
  <div
    class="banner-gelato py-5"
    :style="{
      background:
        'linear-gradient(rgba(20, 24, 41, 0.55), rgba(20, 24, 41, 0.55)), url(https://images.unsplash.com/photo-1501443762994-82bd47bb820b?auto=format&fit=crop&w=1200&q=80) center/cover',
    }"
  >
    <div class="container text-end py-3">
      <h1 class="fw-bold text-info">Gelato Artesanal</h1>
      <p class="text-light mb-0">Fresco, cremoso e feito todos os dias</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.banner-gelato {
  min-height: 190px;
  display: flex;
  align-items: center;
}
</style>