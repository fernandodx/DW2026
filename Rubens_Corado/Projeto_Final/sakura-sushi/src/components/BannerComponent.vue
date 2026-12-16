<template>
  <header class="banner" :style="{ backgroundImage: 'url(/img/banner.svg)' }">
    <div class="container banner__conteudo">
      <p class="banner__kana" lang="ja">さくら寿司</p>
      <h1 class="banner__titulo">Sushi fresco, feito na hora</h1>
      <p class="banner__subtitulo">
        Monte seu pedido e acompanhe tudo em tempo real
      </p>
    </div>
  </header>
</template>

<script>
export default {
  name: "BannerComponent",
};
</script>

<style scoped>
.banner {
  background-color: var(--sumi);
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  color: var(--washi);
  padding: 3.25rem 0 3.5rem;
}
.banner__conteudo {
  text-align: right;
}
.banner__kana {
  font-family: var(--fonte-titulo);
  color: var(--sakura-rosa);
  letter-spacing: 0.3em;
  margin-bottom: 0.25rem;
  font-size: 1rem;
}
.banner__titulo {
  font-family: var(--fonte-titulo);
  font-weight: 800;
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  margin: 0;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.6);
}
.banner__subtitulo {
  margin: 0.4rem 0 0;
  opacity: 0.9;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
}
@media (max-width: 576px) {
  .banner {
    box-shadow: inset 0 0 0 100vmax rgba(27, 20, 20, 0.5);
  }
  .banner__conteudo {
    text-align: center;
  }
}
</style>
