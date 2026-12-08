<template>
  <nav class="navbar navbar-acai sticky-top">
    <div class="container">
      <router-link to="/" class="navbar-brand d-flex align-items-center gap-2">
        <span class="logo-bolha">
          <img src="/img/logo.svg" alt="" width="30" height="30" />
        </span>
        <span class="marca">Roxo<span>Açaí</span></span>
      </router-link>
      <div class="d-flex gap-2">
        <router-link class="link-nav" to="/">
          <i class="bi bi-cup-straw"></i>
          <span class="d-none d-sm-inline">Cardápio</span>
        </router-link>
        <router-link class="link-nav" to="/pedidos">
          <i class="bi bi-bag-heart"></i>
          <span class="d-none d-sm-inline">Pedidos</span>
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
.navbar-acai {
  background: rgba(42, 8, 52, 0.92);
  backdrop-filter: blur(10px);
  padding: 10px 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}
.logo-bolha {
  background: #fff;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  box-shadow: 0 0 0 3px var(--acai-verde);
}
.marca {
  font-family: "Fredoka", sans-serif;
  font-weight: 700;
  font-size: 1.45rem;
  color: #fff;
  letter-spacing: 0.01em;
}
.marca span {
  color: var(--acai-verde);
  margin-left: 4px;
}
.link-nav {
  color: #e6cff0;
  text-decoration: none;
  font-weight: 800;
  padding: 8px 16px;
  border-radius: 999px;
  transition: background 0.2s ease, color 0.2s ease;
}
.link-nav:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}
.link-nav.router-link-exact-active {
  background: var(--acai-verde);
  color: #1d3307;
}
</style>
