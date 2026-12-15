<template>
  <div class="min-vh-100 d-flex flex-column app-wrapper">
    <nav-bar-component />
    <banner-component v-if="$route.path === '/menu' || $route.path === '/'" />
    <main class="container my-4 flex-grow-1 pb-3">
      <router-view />
    </main>
    <footer class="rodape">
      <div class="container d-flex flex-column flex-md-row justify-content-between gap-3">
        <div>
          <strong class="brand-title d-block">DM Distribuidor</strong>
          <small class="text-muted">Eletrônicos, receptores, acessórios e variedades no atacado.</small>
        </div>
        <small class="text-muted">QNN 18, Conjunto E, Lote 01 &middot; Parcelamento em até 6x sem juros</small>
      </div>
    </footer>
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
.rodape{margin-top:64px;padding:32px 0;background:#fff;border-top:1px solid var(--line)}
</style>
