<template>
  <nav class="navbar navbar-dark navbar-gloss border-bottom border-3">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold text-gloss-rosa">
        T-Gloss
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link text-gloss-rosa" to="/">Menu</router-link>
        <router-link class="nav-link text-gloss-rosa" to="/pedidos"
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
