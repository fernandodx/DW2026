<template>
  <nav-bar-component />
  <banner-component />
  <div class="container py-4">
    <router-view />
  </div>
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";

export default {
  name: "App",
  components: { BannerComponent, NavBarComponent },
};
</script>

<style>
:root {
  --fornly-vermelho: #c62828;
  --fornly-vermelho-escuro: #9f1f1f;
  --fornly-creme: #fff8e7;
  --fornly-verde: #2e7d32;
  --fornly-marrom: #3e2723;
  --fornly-dourado: #d4a017;
}

body {
  background-color: var(--fornly-creme);
  color: var(--fornly-marrom);
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.bg-fornly {
  background-color: var(--fornly-vermelho) !important;
}

.text-fornly {
  color: var(--fornly-vermelho) !important;
}

.btn-fornly {
  background-color: var(--fornly-vermelho);
  border-color: var(--fornly-vermelho);
  color: #fff;
}
.btn-fornly:hover,
.btn-fornly:focus {
  background-color: var(--fornly-vermelho-escuro);
  border-color: var(--fornly-vermelho-escuro);
  color: #fff;
}

.btn-outline-fornly {
  border-color: var(--fornly-vermelho);
  color: var(--fornly-vermelho);
}
.btn-outline-fornly:hover {
  background-color: var(--fornly-vermelho);
  color: #fff;
}

.badge-preco {
  background-color: var(--fornly-verde);
}
</style>
