<template>
  <nav class="navbar navbar-expand navbar-dark brand-navbar">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold">
        <i class="bi bi-fire me-2" aria-hidden="true"></i>Forno da Vila
      </router-link>
      <div class="navbar-nav flex-row gap-2 gap-sm-4">
        <router-link class="nav-link" to="/">Cardápio</router-link>
        <router-link class="nav-link" to="/pedidos">Meus pedidos</router-link>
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
.brand-navbar {
  background: #2a211d;
  border-bottom: 3px solid #e6a23c;
}

.navbar-brand {
  color: #f3b455;
}

.nav-link {
  color: #fff8f0;
}

.nav-link:hover,
.nav-link.router-link-exact-active {
  color: #f3b455;
}
</style>
