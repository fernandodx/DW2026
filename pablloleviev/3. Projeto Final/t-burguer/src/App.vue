<template>
  <nav-bar-component />
  <banner-component />
  <alert-component />
  <loading-component />
  <main class="container py-4">
    <router-view />
  </main>
  <footer class="text-center small py-4 rodape">
    Grão Raro · Cafés de especialidade · Projeto Final DW2026
  </footer>
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import AlertComponent from "./components/AlertComponent.vue";
import LoadingComponent from "./components/LoadingComponent.vue";

export default {
  name: "App",
  components: {
    BannerComponent,
    NavBarComponent,
    AlertComponent,
    LoadingComponent,
  },
};
</script>

<style>
:root {
  --cafe: #2b1d14;
  --creme: #f5ecdf;
  --ouro: #c8963e;
}
body {
  background: var(--creme);
  color: var(--cafe);
}
#app {
  font-family: Georgia, "Times New Roman", serif;
  text-align: center;
}
.rodape {
  background: var(--cafe);
  color: var(--creme);
}
.btn-ouro {
  background: var(--ouro);
  color: var(--cafe);
  font-weight: bold;
  border: 0;
}
.btn-ouro:hover {
  background: #b58230;
  color: #fff;
}
</style>
