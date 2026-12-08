<template>
  <section class="hero" :style="{ backgroundImage: fundo }">
    <div class="container position-relative">
      <div class="conteudo">
        <span class="etiqueta">
          <i class="bi bi-stars"></i> Batido na hora, todo dia
        </span>
        <h1 class="titulo">
          O açaí mais <span class="destaque">cremoso</span> da cidade
        </h1>
        <p class="subtitulo">
          Escolha seu sabor, monte com os complementos que você ama e receba
          geladinho em casa.
        </p>
        <div class="d-flex flex-wrap gap-2 mb-4">
          <a href="#cardapio" class="btn btn-verde btn-lg px-4">
            <i class="bi bi-cup-straw"></i> Ver cardápio
          </a>
          <router-link to="/pedidos" class="btn btn-claro btn-lg px-4">
            Meus pedidos
          </router-link>
        </div>
        <ul class="selos list-unstyled d-flex flex-wrap gap-3 mb-0">
          <li><i class="bi bi-check2-circle"></i> 100% polpa natural</li>
          <li><i class="bi bi-lightning-charge"></i> Entrega em 40 min</li>
          <li><i class="bi bi-star-fill"></i> 4,9 de avaliação</li>
        </ul>
      </div>
    </div>
    <svg class="onda" viewBox="0 0 1440 80" preserveAspectRatio="none">
      <path
        d="M0,50 C240,0 480,90 720,45 C960,0 1200,70 1440,30 L1440,80 L0,80 Z"
      />
    </svg>
  </section>
</template>

<script>
export default {
  name: "BannerComponent",
  data() {
    return {
      // degradê roxo à esquerda (onde fica o texto) e a foto aparecendo à direita
      fundo:
        "linear-gradient(90deg, rgba(42,8,52,.96) 0%, rgba(42,8,52,.85) 38%, rgba(42,8,52,.25) 70%, rgba(42,8,52,.05) 100%), url(/img/banner.jpg)",
    };
  },
};
</script>

<style scoped>
.hero {
  background-size: cover;
  background-position: center right;
  padding: 80px 0 130px;
  position: relative;
  color: #fff;
}
.conteudo {
  max-width: 560px;
  animation: subir 0.7s ease both;
}
.etiqueta {
  display: inline-block;
  background: rgba(155, 225, 93, 0.18);
  color: var(--acai-verde);
  border: 1px solid rgba(155, 225, 93, 0.5);
  padding: 6px 14px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.85rem;
  margin-bottom: 18px;
}
.titulo {
  font-size: clamp(2.3rem, 5vw, 3.8rem);
  line-height: 1.05;
  font-weight: 700;
  margin-bottom: 16px;
  color: #fff;
}
.destaque {
  color: var(--acai-verde);
  position: relative;
  isolation: isolate;
  white-space: nowrap;
}
.destaque::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4px;
  height: 10px;
  background: var(--acai-rosa);
  opacity: 0.45;
  border-radius: 6px;
  z-index: -1;
}
.subtitulo {
  font-size: 1.15rem;
  color: #ead6f2;
  margin-bottom: 26px;
}
.selos li {
  font-weight: 700;
  font-size: 0.92rem;
  color: #f3e6f8;
}
.selos .bi {
  color: var(--acai-verde);
  margin-right: 4px;
}
.onda {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 80px;
}
.onda path {
  fill: var(--acai-creme);
}
/* no celular o texto ocupa a largura toda: escurece a foto inteira */
@media (max-width: 767px) {
  .hero::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(42, 8, 52, 0.7);
  }
}
@keyframes subir {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
