<template>
  <section
    class="banner-sorveteria"
    :style="{
      background:
        'url(/img/banner_sorveteria.svg) center/cover no-repeat, linear-gradient(120deg, #592236 0%, #9e2a54 50%, #f28482 100%)',
    }"
  >
    <div class="banner-overlay">
      <div class="container py-5">
        <div class="banner-conteudo ms-md-auto text-md-end text-center">
          <span class="banner-selo">
            <i class="bi bi-snow2 me-1"></i>
            Feito diariamente com frutas frescas
          </span>
          <h1 class="banner-titulo mt-2">Sorvetes Artesanais</h1>
          <p class="banner-subtitulo mb-0">
            Cremosidade italiana, casquinhas crocantes e coberturas irresistíveis
          </p>
        </div>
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
.banner-sorveteria {
  position: relative;
  border-bottom: 4px solid #f7d6e0;
}

.banner-overlay {
  background: linear-gradient(
    90deg,
    rgba(89, 34, 54, 0.1) 0%,
    rgba(89, 34, 54, 0.55) 100%
  );
  padding: 1.5rem 0;
}

.banner-conteudo {
  max-width: 620px;
}

.banner-selo {
  display: inline-block;
  background-color: rgba(255, 245, 248, 0.92);
  color: #9e2a54;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
}

.banner-titulo {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 3px 14px rgba(54, 15, 29, 0.55);
}

.banner-subtitulo {
  color: #ffe9f0;
  font-size: 1.05rem;
  font-weight: 600;
  text-shadow: 0 2px 8px rgba(54, 15, 29, 0.55);
}
</style>
