<template>
  <footer class="bg-dark text-white pt-4 pb-3 mt-5">
    <div class="container">
      <div class="row gy-3 align-items-center">
        <div class="col-md-6 text-center text-md-start">
          <img src="/img/logo-camisa10.png" alt="Camisa 10" class="logo" />
          <p class="text-light mb-0 mt-2">Vista a história do futebol</p>
        </div>
        <div class="col-md-6 text-center text-md-end">
          <router-link to="/" class="text-white text-decoration-none me-3"
            >Catálogo</router-link
          >
          <router-link to="/pedidos" class="text-white text-decoration-none"
            >Pedidos</router-link
          >
        </div>
      </div>
      <hr class="border-secondary" />
      <p class="text-center text-light small mb-0">
        © 2026 Camisa 10 — Projeto de Desenvolvimento Web
      </p>
    </div>
  </footer>
</template>

<script>
export default {
  name: "FooterComponent",
};
</script>

<style scoped>
.logo {
  height: 36px;
}
</style>
