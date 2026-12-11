<template>
  <nav class="navbar navbar-dark tema-navbar">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold">
        Loja de Cookies
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link" to="/">Cardápio</router-link>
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
