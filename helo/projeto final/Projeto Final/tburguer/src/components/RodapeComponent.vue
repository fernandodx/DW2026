<template>
  <footer class="rodape">
    <svg class="onda" viewBox="0 0 1440 80" preserveAspectRatio="none">
      <path
        d="M0,40 C240,90 480,0 720,30 C960,60 1200,10 1440,40 L1440,80 L0,80 Z"
      />
    </svg>
    <div class="container py-4">
      <div class="row g-4 text-center text-md-start">
        <div class="col-md-4">
          <div class="marca mb-2">Roxo<span>Açaí</span></div>
          <p class="mb-0">
            Açaí cremoso, batido na hora e montado do seu jeito.
          </p>
        </div>
        <div class="col-md-4">
          <h3 class="h6 titulo">Horário</h3>
          <p class="mb-0">
            <i class="bi bi-clock"></i> Todos os dias, das 13h às 23h
          </p>
        </div>
        <div class="col-md-4">
          <h3 class="h6 titulo">Entrega</h3>
          <p class="mb-0">
            <i class="bi bi-scooter"></i> Em até 40 minutos na sua casa
          </p>
        </div>
      </div>
      <hr class="my-4" />
      <p class="text-center small mb-0">
        Feito com <i class="bi bi-heart-fill coracao"></i> e muito açaí ·
        Projeto Final de Desenvolvimento Web
      </p>
    </div>
  </footer>
</template>

<script>
export default {
  name: "RodapeComponent",
};
</script>

<style scoped>
.rodape {
  background: var(--acai-roxo-escuro);
  color: #d9bfe3;
  margin-top: 110px;
  position: relative;
}
.onda {
  position: absolute;
  top: -79px;
  left: 0;
  width: 100%;
  height: 80px;
}
.onda path {
  fill: var(--acai-roxo-escuro);
}
.marca {
  font-family: "Fredoka", sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: #fff;
}
.marca span {
  color: var(--acai-verde);
  margin-left: 4px;
}
.titulo {
  color: var(--acai-verde);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-family: "Nunito", sans-serif;
  font-weight: 800;
}
.bi {
  color: var(--acai-verde);
}
.coracao {
  color: var(--acai-rosa);
}
hr {
  border-color: rgba(255, 255, 255, 0.15);
}
</style>
