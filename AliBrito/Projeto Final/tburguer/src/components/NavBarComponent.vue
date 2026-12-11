<template>
  <nav class="navbar navbar-expand navbar-dark pizza-navbar">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold">
        <i class="bi bi-fire me-2" aria-hidden="true"></i>Forno &amp; Fatia
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link" to="/menu">Cardápio</router-link>
        <router-link class="nav-link" to="/pedidos">Pedidos</router-link>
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
.pizza-navbar {
  background: #34251f;
  border-bottom: 4px solid var(--pizza-gold);
}

.navbar-brand,
.nav-link {
  color: #fff4dd;
}

.navbar-brand:hover,
.nav-link:hover,
.nav-link.router-link-exact-active {
  color: var(--pizza-gold);
}

.navbar-brand {
  font-size: 1.35rem;
}

@media (max-width: 420px) {
  .navbar-brand {
    font-size: 1rem;
  }

  .navbar-nav {
    gap: 0.5rem !important;
  }
}
</style>
