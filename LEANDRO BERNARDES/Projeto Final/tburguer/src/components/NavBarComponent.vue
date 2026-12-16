<template>
  <nav class="navbar navbar-dark bg-primary border-bottom border-info border-3 shadow-sm">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold text-white">
        T-Gelato
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link text-white fw-semibold" to="/">Menu</router-link>
        <router-link class="nav-link text-white fw-semibold" to="/pedidos">
          Pedidos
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