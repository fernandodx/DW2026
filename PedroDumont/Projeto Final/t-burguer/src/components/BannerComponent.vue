<template>
  <div
    class="text-bg-dark d-flex align-items-end"
    style="height: 340px"
    :style="{ background: 'url(/img/banner.png) center 63%/cover' }"
  >
    <div class="container text-end pb-4">
      <div class="d-inline-block text-end banner-box px-4 py-3">
        <h1 class="display-5 fw-bold text-warning mb-1">Carros JDM</h1>
        <p class="text-light fs-5 mb-0">Clássicos Japoneses</p>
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
.banner-box {
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(2px);
  border-right: 4px solid var(--jdm-accent, #e2231a);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.eyebrow {
  color: var(--jdm-accent, #e2231a);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
</style>
