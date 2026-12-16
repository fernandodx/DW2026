<template>
  <nav-bar-component />
  <banner-component />
  <router-view />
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
  --jdm-accent: #e2231a;
  --jdm-accent-hover: #ff3b2e;
}

/* Troca o amarelo padrão do Bootstrap (warning) pelo vermelho JDM */
.text-warning {
  color: var(--jdm-accent) !important;
}

.bg-warning {
  background-color: var(--jdm-accent) !important;
}

.badge.bg-warning {
  color: #fff !important;
}

.border-warning {
  border-color: var(--jdm-accent) !important;
}

.btn-outline-warning {
  color: var(--jdm-accent) !important;
  border-color: var(--jdm-accent) !important;
}

.btn-outline-warning:hover,
.btn-outline-warning:focus {
  background-color: var(--jdm-accent-hover) !important;
  border-color: var(--jdm-accent-hover) !important;
  color: #fff !important;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>
