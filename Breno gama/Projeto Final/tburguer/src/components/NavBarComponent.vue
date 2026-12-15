<template>
  <nav class="navbar navbar-dark tgelato-navbar sticky-top shadow-sm">
    <div class="container py-1">
      <router-link
        to="/"
        class="navbar-brand d-flex align-items-center gap-2 fw-bold text-decoration-none"
      >
        <img
          src="/img/logo_tgelato.jpg"
          alt="Logo T-Gelato"
          class="tgelato-logo"
        />
        <div class="d-flex flex-column lh-1">
          <span class="tgelato-brand-title">T-Gelato</span>
          <small class="tgelato-brand-subtitle">Gelateria Artesanal</small>
        </div>
      </router-link>

      <div class="navbar-nav flex-row gap-2 gap-sm-3">
        <router-link
          class="nav-link tgelato-nav-link px-3 py-2 rounded-pill"
          active-class="tgelato-nav-link--active"
          exact-active-class="tgelato-nav-link--active"
          to="/"
        >
          <i class="bi bi-grid-fill me-1" aria-hidden="true"></i>
          Cardápio
        </router-link>
        <router-link
          class="nav-link tgelato-nav-link px-3 py-2 rounded-pill"
          active-class="tgelato-nav-link--active"
          to="/pedidos"
        >
          <i class="bi bi-receipt-cutoff me-1" aria-hidden="true"></i>
          Pedidos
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
.tgelato-navbar {
  background-color: #3b1f2b;
  border-bottom: 3px solid #d6336c;
}

.tgelato-logo {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #f5c28c;
}

.tgelato-brand-title {
  color: #fff5ea;
  font-size: 1.2rem;
  letter-spacing: 0.02em;
}

.tgelato-brand-subtitle {
  color: #f5c28c;
  font-size: 0.72rem;
  font-weight: 500;
}

.tgelato-nav-link {
  color: #fcebf1 !important;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.tgelato-nav-link:hover {
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff !important;
}

.tgelato-nav-link--active {
  background-color: #d6336c;
  color: #ffffff !important;
}
</style>
