<template>
  <div id="app" class="min-vh-100 bg-light">
    <nav-bar-component />
    <banner-component />
    <main class="container py-4 text-start">
      <router-view />
    </main>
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
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

.navbar .nav-link.router-link-exact-active {
  text-decoration: underline;
  text-underline-offset: 6px;
}
</style>