<template>
  <nav class="navbar navbar-dark navbar-tech py-3">
    <div class="container">
      <router-link
        to="/"
        class="navbar-brand fw-bold d-flex align-items-center gap-2 brand-tech"
      >
        <i class="bi bi-cpu-fill fs-4"></i>
        <span>T-Tech Eletrônicos</span>
      </router-link>

      <div class="navbar-nav flex-row gap-4">
        <router-link class="nav-link nav-link-tech" to="/">
          <i class="bi bi-grid me-1"></i> Catálogo
        </router-link>
        <router-link class="nav-link nav-link-tech" to="/pedidos">
          <i class="bi bi-bag-check me-1"></i> Pedidos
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
.navbar-tech {
  background-color: var(--tech-dark, #0f172a);
  border-bottom: 3px solid var(--tech-primary, #0284c7);
}

.brand-tech {
  color: var(--tech-accent, #38bdf8);
  letter-spacing: -0.3px;
}

.brand-tech:hover {
  color: #7dd3fc;
}

.nav-link-tech {
  color: #e2e8f0;
  font-weight: 600;
  transition: color 0.2s ease;
}

.nav-link-tech:hover {
  color: var(--tech-accent, #38bdf8);
}
</style>