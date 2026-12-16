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
  background-color: #fdf8f2;
  color: #2b1e1a;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
}
</style>
