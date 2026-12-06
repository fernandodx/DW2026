<template>
  <div
    class="text-white py-5 shadow-sm"
    :style="{
      background:
        'linear-gradient(90deg, rgba(107, 29, 29, 0.92) 0%, rgba(33, 37, 41, 0.82) 100%), url(/img/banner.jpeg) center/cover',
    }"
  >
    <div class="container py-2">
      <span class="badge bg-warning text-dark fw-bold mb-2">
        <i class="bi bi-award-fill me-1"></i>Forno à Lenha
      </span>
      <h1 class="display-5 fw-bold text-warning mb-1">
        A Verdadeira Pizza Artesanal
      </h1>
      <p class="lead text-light mb-0">
        Massa de fermentação natural, molho italiano e ingredientes frescos.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "BannerComponent",
};
</script>