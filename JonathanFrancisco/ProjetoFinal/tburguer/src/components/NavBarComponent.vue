<template>
  <nav class="navbar navbar-expand-md navbar-sorveteria shadow-sm sticky-top">
    <div class="container">
      <router-link to="/" class="navbar-brand d-flex align-items-center gap-2">
        <img
          src="/img/logo_sorveteria.svg"
          alt="Sorveteria"
          class="navbar-logo"
          @error="esconderLogo"
        />
        <div class="d-flex flex-column lh-1">
          <span class="brand-nome">Sorveteria</span>
          <small class="brand-subtitulo">Artesanal</small>
        </div>
      </router-link>

      <div class="navbar-nav flex-row gap-2 gap-md-3">
        <router-link class="nav-link nav-pill" to="/">
          <i class="bi bi-grid-fill me-1"></i>
          Cardápio
        </router-link>
        <router-link class="nav-link nav-pill" to="/pedidos">
          <i class="bi bi-receipt-cutoff me-1"></i>
          Pedidos
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBarComponent",
  methods: {
    esconderLogo(event) {
      event.target.style.display = "none";
    },
  },
};
</script>

<style scoped>
.navbar-sorveteria {
  background: linear-gradient(90deg, #592236 0%, #8a2c4f 60%, #b83b66 100%);
  border-bottom: 4px solid #f7c59f;
  padding: 0.7rem 0;
}

.navbar-logo {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #ffe4ec;
  background-color: #fff7f9;
}

.brand-nome {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 1.35rem;
  font-weight: 800;
  color: #fff5f8;
  letter-spacing: 0.02em;
}

.brand-subtitulo {
  font-size: 0.7rem;
  color: #ffd6e4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nav-pill {
  color: #ffe8ef !important;
  font-weight: 700;
  padding: 0.45rem 0.95rem !important;
  border-radius: 999px;
  transition: all 0.2s ease;
}

.nav-pill:hover {
  background-color: rgba(255, 255, 255, 0.16);
  color: #ffffff !important;
}

.nav-pill.router-link-exact-active {
  background-color: #fff5f8;
  color: #8a2c4f !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
}
</style>
