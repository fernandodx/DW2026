<template>
  <nav class="barra-nav">
    <div class="container d-flex align-items-center justify-content-between gap-3">
      <router-link to="/" class="barra-nav__marca">
        <img src="/img/logo.svg" alt="" width="38" height="38" />
        <span>T-Açaí</span>
      </router-link>
      <div class="d-flex gap-1">
        <router-link class="barra-nav__link" to="/" exact-active-class="ativo">
          <i class="bi bi-cup-straw"></i><span>Cardápio</span>
        </router-link>
        <router-link class="barra-nav__link" to="/pedidos" active-class="ativo">
          <i class="bi bi-receipt"></i><span>Pedidos</span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBarComponent",
};
</script>

<style scoped>
.barra-nav {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: var(--acai-900);
  border-bottom: 3px solid var(--rosa);
  padding: 0.55rem 0;
}
.barra-nav__marca {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  color: #fff;
  text-decoration: none;
  font-family: var(--fonte-titulo);
  font-size: 1.45rem;
  font-weight: 600;
}
.barra-nav__link {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #e6d3f5;
  text-decoration: none;
  font-weight: 700;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  transition: background 0.15s, color 0.15s;
}
.barra-nav__link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}
.barra-nav__link.ativo {
  background: var(--rosa);
  color: #fff;
}
@media (max-width: 420px) {
  .barra-nav__link span {
    display: none;
  }
}
</style>
