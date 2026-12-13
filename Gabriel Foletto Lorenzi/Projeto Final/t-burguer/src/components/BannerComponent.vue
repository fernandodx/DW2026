<template>
  <div
    class="banner text-white py-5"
    :style="{
      background:
        'linear-gradient(rgba(62,39,35,.55), rgba(62,39,35,.55)), url(/img/banner.jpeg) center/cover',
    }"
  >
    <div class="container text-center py-3">
      <h1 class="fw-bold banner-titulo">Peça sua pizza</h1>
      <p class="mb-0">Escolha o sabor, monte o pedido e acompanhe o status.</p>
    </div>
  </div>
</template>
<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.banner-titulo {
  color: var(--fornly-dourado);
}
</style>
