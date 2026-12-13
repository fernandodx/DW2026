<template>
  <header
    class="banner"
    :class="{ 'banner--compacto': compacto }"
    :style="{ backgroundImage: 'url(/img/banner.svg)' }"
  >
    <div class="container banner__conteudo">
      <p class="banner__selo"><i class="bi bi-stars"></i> Fresquinhos, saindo agora</p>
      <h1 class="banner__titulo">
        {{ compacto ? titulo : "Donuts macios, do jeito que você sonha" }}
      </h1>
      <p v-if="!compacto" class="banner__texto">
        Escolha seus sabores, monte a caixa e capriche nas coberturas extras.
      </p>
    </div>
  </header>
</template>

<script>
export default {
  name: "BannerComponent",
  props: {
    compacto: { type: Boolean, default: false },
    titulo: { type: String, default: "T-Donuts" },
  },
};
</script>

<style scoped>
.banner {
  position: relative;
  background-color: var(--tema-900);
  background-position: right center;
  background-size: cover;
  background-repeat: no-repeat;
  color: #fff;
  padding: 3.6rem 0 3.9rem;
  text-align: left;
}
/* véu escuro à esquerda: garante contraste do texto sobre a ilustração */
.banner::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(46, 20, 12, 0.82) 0%, rgba(46, 20, 12, 0.45) 55%, rgba(46, 20, 12, 0) 100%);
}
.banner--compacto {
  padding: 1.5rem 0;
}
@media (max-width: 767.98px) {
  .banner::before {
    background: rgba(46, 20, 12, 0.72);
  }
}
.banner__conteudo {
  position: relative;
  max-width: 1140px;
}
.banner__selo {
  display: inline-block;
  margin: 0 0 0.7rem;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 0.25rem 0.8rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #ffd1e3;
}
.banner--compacto .banner__selo {
  display: none;
}
.banner__titulo {
  font-family: var(--fonte-titulo);
  font-weight: 600;
  font-size: clamp(1.9rem, 5vw, 3.1rem);
  line-height: 1.1;
  max-width: 17ch;
  margin: 0 0 0.7rem;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.35);
}
.banner--compacto .banner__titulo {
  font-size: 1.6rem;
  margin: 0;
  max-width: none;
}
.banner__texto {
  max-width: 34rem;
  margin: 0;
  color: #ffe7ef;
  font-size: 1.1rem;
}
</style>
