<template>
  <div
    class="banner-tech text-white py-5"
    :style="{
      backgroundImage: `linear-gradient(90deg, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0.92) 100%), url('/img/banner.jpg')`
    }"
  >
    <div class="container text-md-end text-center py-4">
      <span class="badge rounded-pill text-bg-info text-uppercase fw-semibold mb-2 px-3 py-2">
        <i class="bi bi-cpu me-1"></i> Hardware &amp; Inovação
      </span>
      <h1 class="display-5 fw-bold banner-title mb-2">
        T-Tech Eletrônicos
      </h1>
      <p class="lead text-light opacity-75 mb-0">
        Smartphones, notebooks e periféricos de alta performance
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
.banner-tech {
  background-color: var(--tech-dark, #0f172a);
  background-position: center;
  background-size: cover;
  border-bottom: 3px solid var(--tech-primary, #0284c7);
}

.banner-title {
  color: var(--tech-accent, #38bdf8);
  letter-spacing: -0.5px;
}
</style>