<template>
  <nav class="navbar navbar-expand navbar-pizzaria sticky-top shadow-sm">
    <div class="container">
      <router-link
        to="/"
        class="navbar-brand d-flex align-items-center gap-2 text-decoration-none"
      >
        <img
          src="/img/logo-monteiro.jpg"
          alt="Logo Monteiro Pizzaria"
          class="navbar-logo"
        />
        <div class="d-flex flex-column lh-sm text-start">
          <span class="brand-nome">Monteiro Pizzaria</span>
          <small class="brand-sub">Forno a Lenha &amp; Delivery</small>
        </div>
      </router-link>

      <div class="navbar-nav flex-row gap-2 gap-md-3">
        <router-link class="nav-link nav-pill-link" to="/">
          <i class="bi bi-book me-1"></i>Cardápio
        </router-link>
        <router-link class="nav-link nav-pill-link" to="/pedidos">
          <i class="bi bi-receipt me-1"></i>Pedidos
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBarComponent",
};
</script>

<style scoped>
.navbar-pizzaria {
  background: linear-gradient(90deg, #1e1614 0%, #2b1a17 100%);
  border-bottom: 3px solid #b91c1c;
  padding: 0.7rem 0;
}

.navbar-logo {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #f59e0b;
}

.brand-nome {
  font-family: "Playfair Display", Georgia, serif;
  font-weight: 800;
  font-size: 1.2rem;
  color: #fef3c7;
  letter-spacing: 0.01em;
}

.brand-sub {
  font-size: 0.68rem;
  color: #fca5a5;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.nav-pill-link {
  color: #fde68a !important;
  font-weight: 600;
  padding: 0.45rem 0.9rem !important;
  border-radius: 999px;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nav-pill-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff !important;
}

.nav-pill-link.router-link-exact-active {
  background-color: #b91c1c;
  color: #ffffff !important;
}
</style>
