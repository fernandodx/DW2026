<template>
  <div
    class="py-5"
    :style="{ background: 'url(/img/banner.svg) center / cover' }"
  >
    <div class="container py-3 text-start">
      <h1 class="titulo mb-1">Shaker Bar</h1>
      <p class="subtitulo mb-0">
        Drinks clássicos e autorais, preparados do seu jeito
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
.titulo {
  font-family: "Pacifico", cursive;
  font-size: clamp(2.2rem, 6vw, 3.5rem);
  color: var(--bar-menta);
  text-shadow: 0 0 18px rgba(46, 230, 192, 0.45);
}
.subtitulo {
  color: #f3e9ff;
  font-size: 1.1rem;
}
</style>
