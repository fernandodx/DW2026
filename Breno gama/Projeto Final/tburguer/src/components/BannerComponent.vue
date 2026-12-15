<template>
  <section
    class="tgelato-banner text-white"
    :style="{ backgroundImage: 'url(/img/banner_gelateria.jpg)' }"
  >
    <div class="tgelato-banner__overlay py-5">
      <div class="container text-end py-2 py-md-4">
        <span class="badge rounded-pill tgelato-banner__tag mb-2 px-3 py-2">
          <i class="bi bi-stars me-1" aria-hidden="true"></i>
          Produção Artesanal Diária
        </span>
        <h1 class="display-6 fw-bold mb-2 tgelato-banner__title">
          Gelato Italiano &amp; Sabores Brasileiros
        </h1>
        <p class="mb-0 tgelato-banner__subtitle">
          Cremosidade incomparável, casquinhas crocantes e coberturas especiais
        </p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.tgelato-banner {
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid rgba(59, 31, 43, 0.15);
}

.tgelato-banner__overlay {
  background: linear-gradient(
    90deg,
    rgba(40, 19, 29, 0.15) 0%,
    rgba(40, 19, 29, 0.65) 55%,
    rgba(40, 19, 29, 0.88) 100%
  );
}

.tgelato-banner__tag {
  background-color: rgba(214, 51, 108, 0.92);
  color: #fff;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.tgelato-banner__title {
  color: #fff6ec;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
}

.tgelato-banner__subtitle {
  color: #f8d9b8;
  font-size: 1.05rem;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.45);
}
</style>
