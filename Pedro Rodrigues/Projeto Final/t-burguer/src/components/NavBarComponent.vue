<template>
  <nav
    class="navbar navbar-dark bg-dark border-bottom border-success border-3 py-3"
  >
    <div class="container">
      <router-link to="/" class="navbar-brand d-flex align-items-center">
        <img src="/img/logo-camisa10.png" alt="Camisa 10" class="logo" />
      </router-link>
      <div class="navbar-nav flex-row align-items-center gap-3">
        <router-link class="nav-link" exact-active-class="active" to="/"
          >Catálogo</router-link
        >
        <router-link class="nav-link" exact-active-class="active" to="/pedidos"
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
.logo {
  height: 44px;
}

.nav-link {
  font-weight: 600;
}

.nav-link.active {
  color: #54d12e !important;
  border-bottom: 2px solid #54d12e;
}

@media (max-width: 400px) {
  .logo {
    height: 32px;
  }
}
</style>
