<template>
  <nav class="navbar navbar-dark navbar-sakura">
    <div class="container">
      <router-link to="/" class="navbar-brand d-flex align-items-center gap-2">
        <img src="/img/logo.svg" alt="" width="38" height="38" />
        <span class="marca">Sakura <span class="marca__destaque">Sushi</span></span>
      </router-link>
      <div class="navbar-nav flex-row gap-1">
        <router-link class="nav-link" to="/">
          <i class="bi bi-book" aria-hidden="true"></i> Cardápio
        </router-link>
        <router-link class="nav-link" to="/pedidos">
          <i class="bi bi-receipt" aria-hidden="true"></i> Pedidos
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
.navbar-sakura {
  background: var(--sumi);
  border-bottom: 4px solid var(--sakura-vermelho);
}
.marca {
  font-family: var(--fonte-titulo);
  font-weight: 700;
  font-size: 1.35rem;
  color: var(--washi);
  letter-spacing: 0.02em;
}
.marca__destaque {
  color: var(--sakura-rosa);
}
.nav-link {
  color: var(--washi) !important;
  padding: 0.45rem 0.8rem !important;
  border-radius: 999px;
  font-weight: 600;
}
.nav-link:hover {
  background: rgba(246, 182, 198, 0.15);
}
.nav-link.router-link-exact-active {
  background: var(--sakura-vermelho);
}
</style>
