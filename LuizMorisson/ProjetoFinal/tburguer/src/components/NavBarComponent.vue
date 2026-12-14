<template>
  <nav class="navbar navbar-dark navbar-pizzaria shadow-sm">
    <div class="container">
      <router-link
        to="/"
        class="navbar-brand d-flex align-items-center gap-2 fw-bold text-warning mb-0"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 32 32"
          class="rounded-circle border border-warning bg-dark p-1"
          aria-hidden="true"
        >
          <path d="M16 3 L28 26 Q16 30 4 26 Z" fill="#f59e0b" />
          <path d="M16 6 L25 24 Q16 27 7 24 Z" fill="#fde68a" />
          <circle cx="15" cy="15" r="2.2" fill="#dc2626" />
          <circle cx="19" cy="20" r="2" fill="#dc2626" />
          <circle cx="12" cy="21" r="1.8" fill="#dc2626" />
          <ellipse cx="16" cy="18.5" rx="1.6" ry="0.9" fill="#15803d" />
        </svg>
        <span>Bella Massa Pizzaria</span>
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link nav-pizzaria" to="/">Cardápio</router-link>
        <router-link class="nav-link nav-pizzaria" to="/pedidos">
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
.navbar-pizzaria {
  background-color: #7f1d1d;
  border-bottom: 3px solid #eab308;
}

.nav-pizzaria {
  color: #fef3c7;
  font-weight: 600;
  transition: color 0.2s ease;
}

.nav-pizzaria:hover,
.nav-pizzaria.router-link-exact-active {
  color: #fbbf24;
  text-decoration: underline;
  text-underline-offset: 6px;
}
</style>
