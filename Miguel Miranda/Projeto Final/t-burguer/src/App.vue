<template>
  <nav-bar-component />
  <banner-component />
  <main class="container py-4">
    <router-view />
  </main>
  <footer class="rodape text-center py-3">
    Shaker Bar · Projeto Final de Desenvolvimento Web · UniCEUB
  </footer>
  <notificacoes-component />
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import NotificacoesComponent from "./components/NotificacoesComponent.vue";

export default {
  name: "App",
  components: { BannerComponent, NavBarComponent, NotificacoesComponent },
};
</script>

<style>
/* Cores do tema, usadas em todos os componentes */
:root {
  --bar-roxo-escuro: #1b1028;
  --bar-roxo: #3c1f5c;
  --bar-roxo-claro: #b14aed;
  --bar-menta: #2ee6c0;
  --bar-ambar: #ffb347;
  --bs-body-bg: #140b1f;
  --bs-body-font-family: "Poppins", Helvetica, Arial, sans-serif;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

main {
  flex: 1;
}

.card {
  background-color: #22163a;
  border-color: rgba(255, 255, 255, 0.08);
}

.btn-bar {
  background: var(--bar-menta);
  color: #10261c;
  font-weight: 600;
  border: none;
}
.btn-bar:hover,
.btn-bar:focus {
  background: #22c9a7;
  color: #10261c;
}
.btn-bar:disabled {
  background: #5c8a80;
  color: #10261c;
}

.preco {
  background: var(--bar-ambar);
  color: #2a1700;
  font-weight: 600;
}

.rodape {
  background: var(--bar-roxo-escuro);
  color: #9d8fb3;
  font-size: 0.85rem;
}
</style>
