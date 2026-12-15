<template>
  <div class="tgelato-shell d-flex flex-column min-vh-100">
    <nav-bar-component />
    <banner-component />

    <main class="container py-4 flex-grow-1">
      <div v-if="alertState.visible" class="mb-4">
        <alert-message-component
          :visible="alertState.visible"
          :type="alertState.type"
          :title="alertState.title"
          :message="alertState.message"
          :items="alertState.items"
          @close="clearAlert"
        />
      </div>

      <router-view />
    </main>

    <footer class="tgelato-footer py-3 mt-auto">
      <div
        class="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small"
      >
        <span>
          <i class="bi bi-snow2 me-1" aria-hidden="true"></i>
          <strong>T-Gelato</strong> — Gelateria Artesanal
        </span>
        <span class="opacity-75">Feito artesanalmente todos os dias</span>
      </div>
    </footer>
  </div>
</template>

<script>
import AlertMessageComponent from "./components/AlertMessageComponent.vue";
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import { alertState, clearAlert } from "./services/alertStore";

export default {
  name: "App",
  components: {
    AlertMessageComponent,
    BannerComponent,
    NavBarComponent,
  },
  setup() {
    return {
      alertState,
      clearAlert,
    };
  },
};
</script>

<style>
:root {
  --gelato-plum: #3b1f2b;
  --gelato-plum-dark: #28131d;
  --gelato-berry: #d6336c;
  --gelato-berry-soft: #fde8ef;
  --gelato-pistachio: #2a9d8f;
  --gelato-cream: #fff9f5;
  --gelato-gold: #d97706;
  --gelato-gold-soft: #fff6e5;
}

body {
  background-color: var(--gelato-cream);
  color: var(--gelato-plum);
}

#app {
  font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont,
    "Helvetica Neue", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--gelato-plum);
}

.tgelato-shell {
  background-color: var(--gelato-cream);
}

.tgelato-footer {
  background-color: var(--gelato-plum);
  color: #fcebf1;
  border-top: 3px solid var(--gelato-berry);
}
</style>
