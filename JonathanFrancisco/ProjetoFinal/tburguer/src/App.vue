<template>
  <div class="app-shell min-vh-100 d-flex flex-column">
    <nav-bar-component />
    <banner-component />

    <div
      v-if="alertStore.notificacoes.length"
      class="notificacoes-globais container mt-3"
    >
      <alerta-component
        v-for="item in alertStore.notificacoes"
        :key="item.id"
        :tipo="item.tipo"
        :titulo="item.titulo"
        :mensagem="item.mensagem"
        :itens="item.itens"
        @fechar="removerNotificacao(item.id)"
      />
    </div>

    <main class="container py-4 flex-grow-1">
      <router-view />
    </main>

    <footer class="footer-sorveteria text-center py-3 mt-auto">
      <div class="container small">
        <span class="fw-bold">Sorveteria</span> &bull; Sabores frescos todos os
        dias
      </div>
    </footer>
  </div>
</template>

<script>
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";
import AlertaComponent from "./components/AlertaComponent.vue";
import { alertStore, removerNotificacao } from "./utils/alertStore";

export default {
  name: "App",
  components: { BannerComponent, NavBarComponent, AlertaComponent },
  data() {
    return {
      alertStore,
    };
  },
  methods: {
    removerNotificacao,
  },
};
</script>

<style>
body {
  background-color: #fff9fb;
  color: #3d242e;
  font-family: "Nunito", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-shell {
  background: radial-gradient(
      circle at top right,
      rgba(255, 214, 228, 0.35),
      transparent 45%
    ),
    radial-gradient(
      circle at bottom left,
      rgba(189, 224, 254, 0.25),
      transparent 40%
    ),
    #fff9fb;
}

.titulo-pagina {
  font-family: "Playfair Display", Georgia, serif;
  color: #592236;
  font-weight: 800;
}

.footer-sorveteria {
  background-color: #592236;
  color: #ffdbe7;
  border-top: 3px solid #f7c59f;
}
</style>
