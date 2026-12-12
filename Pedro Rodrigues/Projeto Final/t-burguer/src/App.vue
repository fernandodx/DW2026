<template>
  <nav-bar-component />
  <banner-component />
  <main class="container py-4 flex-grow-1">
    <router-view />
  </main>
  <footer-component />
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import FooterComponent from "./components/FooterComponent.vue";

export default {
  name: "App",
  components: { BannerComponent, NavBarComponent, FooterComponent },
};
</script>

<style>
body {
  background-color: #f4f5f7;
}

/* Mantém o rodapé no fim da tela mesmo em páginas com pouco conteúdo */
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

/* Verde da logo, usado sobre fundos escuros */
.text-verde {
  color: #54d12e;
}
</style>
