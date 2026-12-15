<template>
  <div v-if="carregandoApi" class="barra-carregamento" role="progressbar" aria-label="Carregando dados"></div>
  <nav-bar-component />
  <banner-component :compacto="!ehHome" :titulo="$route.meta.titulo" />
  <main class="container py-4 py-md-5">
    <router-view />
  </main>
  <footer class="rodape">
    <span>T-Donuts · feito com 🍩 e muito açúcar</span>
  </footer>
  <toast-container />
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import ToastContainer from "./components/ToastContainer.vue";
import { estadoApi } from "./services/api";

export default {
  name: "App",
  components: { BannerComponent, NavBarComponent, ToastContainer },
  computed: {
    carregandoApi() {
      return estadoApi.pendentes > 0;
    },
    ehHome() {
      return this.$route.path === "/";
    },
  },
};
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  text-align: center;
}
#app > main {
  flex: 1;
}
.rodape {
  background: var(--tema-900);
  color: #e6c9b8;
  padding: 1.2rem;
  font-size: 0.9rem;
}
.barra-carregamento {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  z-index: 3000;
  overflow: hidden;
  background: rgba(240, 80, 140, 0.25);
}
.barra-carregamento::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 40%;
  background: linear-gradient(90deg, #f7c948, #f0508c);
  animation: progresso 1.1s ease-in-out infinite;
}
@keyframes progresso {
  0% {
    left: -40%;
  }
  100% {
    left: 100%;
  }
}
</style>
