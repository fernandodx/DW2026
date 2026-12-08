<template>
  <div class="app-shell d-flex flex-column min-vh-100">
    <nav-bar-component />
    <banner-component />

    <div class="container mt-3" v-if="notificacaoState.visivel">
      <alerta-component
        :visivel="notificacaoState.visivel"
        :tipo="notificacaoState.tipo"
        :titulo="notificacaoState.titulo"
        :mensagem="notificacaoState.mensagem"
        :itens="notificacaoState.itens"
        @fechar="fecharNotificacao"
      />
    </div>

    <main class="container py-4 flex-grow-1">
      <router-view />
    </main>

    <footer class="footer-pizzaria py-3 mt-auto">
      <div
        class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small"
      >
        <span>
          <strong>Monteiro Pizzaria</strong> &copy; 2026 — Feita no forno a
          lenha
        </span>
        <span class="text-footer-muted">
          Cardápio artesanal &bull; Pedidos online em tempo real
        </span>
      </div>
    </footer>
  </div>
</template>

<script>
import AlertaComponent from "./components/AlertaComponent.vue";
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import { fecharNotificacao, notificacaoState } from "./utils/notificacao";

export default {
  name: "App",
  components: {
    AlertaComponent,
    BannerComponent,
    NavBarComponent,
  },
  data() {
    return {
      notificacaoState,
    };
  },
  methods: {
    fecharNotificacao,
  },
};
</script>

<style>
:root {
  --pizza-red: #b91c1c;
  --pizza-red-dark: #991b1b;
  --pizza-green: #15803d;
  --pizza-gold: #d97706;
  --pizza-cream: #fdf8f3;
  --pizza-espresso: #1e1614;
}

body {
  background-color: var(--pizza-cream);
  color: #2c1e1a;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  margin: 0;
}

#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.font-serif-pizza {
  font-family: "Playfair Display", Georgia, serif;
}

.btn-pizza {
  background-color: var(--pizza-red);
  border-color: var(--pizza-red);
  color: #ffffff;
  font-weight: 700;
}

.btn-pizza:hover,
.btn-pizza:focus {
  background-color: var(--pizza-red-dark);
  border-color: var(--pizza-red-dark);
  color: #ffffff;
}

.btn-outline-pizza {
  border-color: var(--pizza-red);
  color: var(--pizza-red);
  font-weight: 700;
}

.btn-outline-pizza:hover {
  background-color: var(--pizza-red);
  border-color: var(--pizza-red);
  color: #ffffff;
}

.footer-pizzaria {
  background-color: var(--pizza-espresso);
  color: #f3e8df;
  border-top: 3px solid var(--pizza-gold);
}

.text-footer-muted {
  color: #d6c3b6;
}
</style>
