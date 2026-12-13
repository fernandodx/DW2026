<template>
  <nav-bar-component />
  <banner-component />
  <main class="container py-4 py-md-5">
    <router-view />
  </main>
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
  --brand-primary: #b94720;
  --brand-dark: #2a211d;
  --brand-cream: #fff8f0;
  --brand-gold: #e6a23c;
}

body {
  min-width: 320px;
  background: var(--brand-cream);
  color: var(--brand-dark);
}

#app {
  font-family: "Trebuchet MS", Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
}

.brand-link {
  color: var(--brand-primary) !important;
}

.menu-card {
  overflow: hidden;
  border: 0;
  border-radius: 1rem;
  box-shadow: 0 0.4rem 1.4rem rgb(42 33 29 / 8%);
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.menu-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0.7rem 1.7rem rgb(42 33 29 / 14%);
}

.menu-card-image {
  height: 210px;
  object-fit: cover;
}

.btn-brand {
  border-color: var(--brand-primary);
  background: var(--brand-primary);
  color: white;
}

.btn-brand:hover,
.btn-brand:focus {
  border-color: #963919;
  background: #963919;
  color: white;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
