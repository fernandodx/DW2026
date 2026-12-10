<template>
  <section class="hero-section">
    <div class="container hero-content">
      <div class="hero-copy">
        <span class="hero-eyebrow">
          <i class="bi bi-lightning-charge-fill me-1"></i>
          TECNOLOGIA QUE MOVE VOCÊ
        </span>
        <h1>O próximo nível<br />começa <span>aqui.</span></h1>
        <p>
          Encontre os eletrônicos que acompanham seu ritmo. Tecnologia,
          qualidade e ofertas especiais em um só lugar.
        </p>
        <a href="#produtos" class="btn btn-primary btn-lg">
          Ver produtos <i class="bi bi-arrow-down-right ms-2"></i>
        </a>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="hero-glow"></div>
        <div class="hero-device device-back">
          <i class="bi bi-headphones"></i>
        </div>
        <div class="hero-device device-front">
          <i class="bi bi-laptop"></i>
        </div>
        <div class="hero-chip">
          <i class="bi bi-stars"></i> Inovação ao seu alcance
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
