<template>
  <nav class="navbar navbar-dark bg-danger shadow-sm border-bottom border-warning border-3">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold d-flex align-items-center gap-2 text-white">
        <i class="bi bi-fire text-warning fs-4"></i>
        <span>T-Pizza</span>
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link fw-semibold text-white" to="/">
          <i class="bi bi-journal-richtext me-1"></i>Cardápio
        </router-link>
        <router-link class="nav-link fw-semibold text-white" to="/pedidos">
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
.nav-link.router-link-exact-active {
  color: #ffc107 !important;
  border-bottom: 2px solid #ffc107;
}
</style>