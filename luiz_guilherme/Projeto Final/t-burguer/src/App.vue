<template>
  <div class="d-flex flex-column min-vh-100">
    <nav-bar-component />
    <banner-component />
    <main class="container py-4 flex-grow-1">
      <router-view />
    </main>
    <footer class="bg-dark text-light py-3 mt-5 border-top border-danger border-3">
      <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small">
        <span>
          <strong class="text-warning">T-Pizza</strong> © 2026 — Pizzaria Artesanal no Forno à Lenha
        </span>
        <span class="text-secondary mt-1 mt-md-0">
          Desenvolvido por Luiz Guilherme • DW2026
        </span>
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
body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #2c3e50;
}
</style>