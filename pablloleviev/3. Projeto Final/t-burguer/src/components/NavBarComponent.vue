<template>
  <nav class="navbar navbar-dark border-bottom border-3 nav-cafe">
    <div class="container">
      <router-link to="/menu" class="navbar-brand fw-bold marca">
        <i class="bi bi-cup-hot-fill"></i> Grão Raro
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
.nav-cafe {
  background: #2b1d14;
  border-color: #c8963e !important;
}
.marca,
.nav-link {
  color: #c8963e;
}
.nav-link.router-link-active {
  color: #f5ecdf;
  text-decoration: underline;
}
</style>
