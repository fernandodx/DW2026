<template>
  <nav class="navbar navbar-dark barra">
    <div class="container">
      <router-link to="/" class="navbar-brand d-flex align-items-center gap-2">
        <img src="/img/logo.svg" alt="Logo Shaker Bar" width="36" height="36" />
        <span class="marca">Shaker Bar</span>
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link" to="/">
          <i class="bi bi-journal-text me-1"></i>Cardápio
        </router-link>
        <router-link class="nav-link" to="/pedidos">
          <i class="bi bi-receipt me-1"></i>Pedidos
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
.barra {
  background: var(--bar-roxo-escuro);
  border-bottom: 3px solid var(--bar-menta);
}
.marca {
  font-family: "Pacifico", cursive;
  font-size: 1.5rem;
  color: var(--bar-menta);
}
.nav-link {
  color: #e6dcf2;
  font-weight: 500;
}
.nav-link:hover,
.nav-link.router-link-exact-active {
  color: var(--bar-ambar);
}
</style>
