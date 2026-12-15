<template>
  <loading-component global />
  <notificacoes-component />
  <nav-bar-component />
  <banner-component />
  <main class="container py-4 py-md-5">
    <router-view />
  </main>
  <footer class="rodape">
    <div class="container">
      <span>Sakura Sushi &middot; Projeto Final DW 2026</span>
      <span lang="ja">いただきます</span>
    </div>
  </footer>
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import LoadingComponent from "./components/LoadingComponent.vue";
import NotificacoesComponent from "./components/NotificacoesComponent.vue";

export default {
  name: "App",
  components: {
    BannerComponent,
    NavBarComponent,
    LoadingComponent,
    NotificacoesComponent,
  },
};
</script>

<style>
.rodape {
  background: var(--sumi);
  color: rgba(247, 241, 227, 0.75);
  font-size: 0.9rem;
  padding: 1.25rem 0;
  margin-top: auto;
}
.rodape .container {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
