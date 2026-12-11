<template>
  <nav-bar-component />
  <banner-component />
  <main class="container py-4">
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
body {
  background-color: #fff2f6;
  color: #48162b;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
}

.tema-navbar {
  background-color: #641d39;
  border-bottom: 3px solid #e9a3be;
  --bs-navbar-color: #f8dce7;
  --bs-navbar-hover-color: #fff;
}

.tema-navbar .router-link-exact-active {
  color: #fff;
  text-decoration: underline;
}

.tema-banner {
  background: linear-gradient(90deg, #48162b, #641d3950),
    var(--foto-banner) center 45% / cover;
  color: #fff2f6;
}

.btn-vinho {
  --bs-btn-color: #fff;
  --bs-btn-bg: #641d39;
  --bs-btn-border-color: #641d39;
  --bs-btn-hover-color: #fff;
  --bs-btn-hover-bg: #48162b;
  --bs-btn-hover-border-color: #48162b;
  --bs-btn-active-color: #fff;
  --bs-btn-active-bg: #48162b;
  --bs-btn-active-border-color: #48162b;
  --bs-btn-disabled-color: #fff;
  --bs-btn-disabled-bg: #641d39;
  --bs-btn-disabled-border-color: #641d39;
}

.cookie-limitado {
  border: 2px solid #9b305b;
}

.selo-limitado {
  background-color: #f5cfdf;
  color: #641d39;
}
</style>
