<template>
  <nav-bar-component />
  <banner-component />
  <main class="container py-4">
    <router-view />
  </main>
  <alerta-container />
  <loading-component />
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import AlertaContainer from "./components/AlertaContainer.vue";
import LoadingComponent from "./components/LoadingComponent.vue";

export default {
  name: "App",
  components: {
    BannerComponent,
    NavBarComponent,
    AlertaContainer,
    LoadingComponent,
  },
};
</script>

<style>
:root {
  --gloss-ameixa: #3b0a2a;
  --gloss-rosa: #ff5fa2;
  --gloss-rosa-escuro: #d63b81;
  --gloss-creme: #fff5f9;
  --gloss-texto: #3a1730;
}

body {
  background: var(--gloss-creme);
  color: var(--gloss-texto);
  font-family: "Nunito", Helvetica, Arial, sans-serif;
}

#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
}

h1,
h2,
h3,
.navbar-brand {
  font-family: "Bricolage Grotesque", "Nunito", sans-serif;
}

.navbar-gloss {
  background: var(--gloss-ameixa);
  border-color: var(--gloss-rosa) !important;
}
.text-gloss-rosa {
  color: var(--gloss-rosa) !important;
}
.navbar-gloss .nav-link.router-link-exact-active {
  color: #fff !important;
  text-decoration: underline;
  text-underline-offset: 6px;
}

main {
  text-align: left;
}

.btn-gloss {
  background: var(--gloss-rosa);
  border-color: var(--gloss-rosa);
  color: #fff;
  font-weight: 700;
}
.btn-gloss:hover,
.btn-gloss:focus {
  background: var(--gloss-rosa-escuro);
  border-color: var(--gloss-rosa-escuro);
  color: #fff;
}
.btn-outline-gloss {
  border: 2px solid var(--gloss-rosa);
  color: var(--gloss-rosa-escuro);
  font-weight: 700;
  background: transparent;
}
.btn-outline-gloss:hover {
  background: var(--gloss-rosa);
  color: #fff;
}
.badge-preco {
  background: var(--gloss-ameixa);
  color: #fff;
}
.card {
  border-color: #f4c5da;
}
.form-control:focus,
.form-select:focus,
.form-check-input:focus {
  border-color: var(--gloss-rosa);
  box-shadow: 0 0 0 0.2rem rgba(255, 95, 162, 0.25);
}
.form-check-input:checked {
  background-color: var(--gloss-rosa);
  border-color: var(--gloss-rosa);
}
</style>
