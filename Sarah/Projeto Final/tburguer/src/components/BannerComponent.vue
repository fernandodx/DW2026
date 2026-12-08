<template>
  <header
    class="banner-pizzaria text-light"
    :style="{ backgroundImage: 'url(/img/banner-pizzaria.jpg)' }"
  >
    <div class="banner-overlay">
      <div class="container py-5 text-start">
        <span class="banner-tag mb-3 d-inline-flex align-items-center gap-2">
          <i class="bi bi-fire"></i>
          Tradição Italiana no Forno a Lenha
        </span>
        <h1 class="banner-titulo display-5 fw-bold mb-2">
          Monteiro Pizzaria
        </h1>
        <p class="banner-subtitulo mb-0">
          Massas de longa fermentação, molho artesanal de tomate italiano e
          sabores clássicos e de edição limitada direto para sua mesa.
        </p>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.banner-pizzaria {
  background-size: cover;
  background-position: center;
  position: relative;
  border-bottom: 4px solid #d97706;
}

.banner-overlay {
  background: linear-gradient(
    90deg,
    rgba(24, 15, 13, 0.9) 0%,
    rgba(24, 15, 13, 0.72) 55%,
    rgba(24, 15, 13, 0.4) 100%
  );
  padding: 1.5rem 0;
}

.banner-tag {
  background-color: rgba(185, 28, 28, 0.9);
  color: #fef3c7;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(251, 191, 36, 0.5);
}

.banner-titulo {
  font-family: "Playfair Display", Georgia, serif;
  color: #fef3c7;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
}

.banner-subtitulo {
  max-width: 560px;
  color: #f3e8df;
  font-size: 1.02rem;
  line-height: 1.55;
}
</style>
