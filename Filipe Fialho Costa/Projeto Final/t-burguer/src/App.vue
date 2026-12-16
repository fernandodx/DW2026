<template>
  <div class="app-wrapper">
    <nav-bar-component />
    <banner-component />
    <main class="main-container">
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
:root {
  --tech-dark: #0f172a;
  --tech-surface: #1e293b;
  --tech-primary: #0284c7;
  --tech-accent: #38bdf8;
  --tech-bg: #f8fafc;
  --tech-text: #1e293b;
  --tech-muted: #64748b;
  --tech-limited: #f59e0b;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--tech-bg);
  color: var(--tech-text);
  font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.main-container {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

nav a {
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

nav a.router-link-exact-active {
  color: var(--tech-accent) !important;
}
</style>