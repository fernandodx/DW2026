<template>
  <nav class="navbar navbar-dark bg-dark border-bottom border-warning border-3">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold text-warning">
        T-Car
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link text-warning" exact-active-class="active-link" to="/"
          >Carros</router-link
        >
        <router-link
          class="nav-link text-warning"
          exact-active-class="active-link"
          to="/pedidos"
          >Pedidos</router-link
        >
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
.active-link {
  font-weight: bold;
  color: #fff !important;
  border-bottom: 2px solid #fff;
}
</style>
