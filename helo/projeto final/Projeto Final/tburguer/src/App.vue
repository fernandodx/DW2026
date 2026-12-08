<template>
  <nav-bar-component />
  <main>
    <router-view />
  </main>
  <notificacoes-component />
  <rodape-component />
</template>

<script>
import NavBarComponent from "./components/NavBarComponent.vue";
import NotificacoesComponent from "./components/NotificacoesComponent.vue";
import RodapeComponent from "./components/RodapeComponent.vue";

export default {
  name: "App",
  components: { NavBarComponent, NotificacoesComponent, RodapeComponent },
};
</script>

<style>
:root {
  --acai-roxo: #5b1f6b;
  --acai-roxo-escuro: #2a0834;
  --acai-roxo-vivo: #8e2bb0;
  --acai-roxo-claro: #f3e6f8;
  --acai-verde: #9be15d;
  --acai-verde-escuro: #4f8a1c;
  --acai-rosa: #ff5c8a;
  --acai-creme: #fff8f1;
  --gradiente-acai: linear-gradient(135deg, #5b1f6b 0%, #8e2bb0 100%);
  --sombra-roxa: 0 12px 30px -10px rgba(91, 31, 107, 0.35);
  --raio: 22px;
}

body {
  background: var(--acai-creme);
}

#app {
  font-family: "Nunito", "Segoe UI", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2b1733;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

h1,
h2,
h3,
h4,
.h3,
.h4,
.h5,
.fonte-titulo {
  font-family: "Fredoka", "Nunito", sans-serif;
  font-weight: 600;
}

/* Cabeçalho das páginas internas */
.cabecalho-pagina {
  background: var(--gradiente-acai);
  color: #fff;
  padding: 36px 0 60px;
  position: relative;
  overflow: hidden;
}
.cabecalho-pagina h1 {
  color: #fff;
  margin: 0;
}
.cabecalho-pagina p {
  color: #ead6f2;
  margin: 4px 0 0;
}
.cabecalho-pagina::after {
  /* bolinhas decorativas de açaí */
  content: "";
  position: absolute;
  right: -60px;
  top: -60px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(155, 225, 93, 0.35), transparent 70%);
}
.conteudo-sobreposto {
  margin-top: -36px;
  position: relative;
}

/* Título de seção com sublinhado decorativo */
.titulo-secao {
  color: var(--acai-roxo);
  position: relative;
  display: inline-block;
  padding-bottom: 6px;
}
.titulo-secao::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 48px;
  height: 5px;
  border-radius: 5px;
  background: var(--acai-verde);
}

/* Botões */
.btn-acai {
  background: var(--gradiente-acai);
  border: 0;
  color: #fff;
  font-weight: 800;
  border-radius: 999px;
  padding: 0.6rem 1.4rem;
  box-shadow: var(--sombra-roxa);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.btn-acai:hover,
.btn-acai:focus {
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 16px 30px -10px rgba(91, 31, 107, 0.55);
}
.btn-acai:disabled {
  color: #fff;
  opacity: 0.7;
}
.btn-outline-acai {
  border: 2px solid var(--acai-roxo);
  color: var(--acai-roxo);
  font-weight: 800;
  border-radius: 999px;
}
.btn-outline-acai:hover {
  background: var(--acai-roxo);
  color: #fff;
}
.btn-verde {
  background: var(--acai-verde);
  color: #1d3307;
  font-weight: 800;
  border: 0;
  border-radius: 999px;
}
.btn-verde:hover {
  background: #b5f07e;
  color: #1d3307;
}
.btn-claro {
  background: rgba(255, 255, 255, 0.15);
  border: 2px solid rgba(255, 255, 255, 0.6);
  color: #fff;
  font-weight: 800;
  border-radius: 999px;
  backdrop-filter: blur(6px);
}
.btn-claro:hover {
  background: #fff;
  color: var(--acai-roxo);
}

.badge-preco {
  background: var(--acai-verde);
  color: #1d3307;
  font-weight: 800;
}

.form-control,
.form-select {
  border-radius: 14px;
  padding: 0.65rem 0.9rem;
  border: 2px solid #eadcf0;
}
.form-control:focus,
.form-select:focus {
  border-color: var(--acai-roxo-vivo);
  box-shadow: 0 0 0 0.2rem rgba(142, 43, 176, 0.15);
}
</style>
