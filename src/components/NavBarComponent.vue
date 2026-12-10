<template>
  <nav class="navbar navbar-dark tech-navbar">
    <div class="container flex-wrap gap-2">
      <router-link to="/" class="navbar-brand d-flex align-items-center gap-2">
        <span class="brand-icon"><i class="bi bi-cpu-fill"></i></span>
        <span>TECH<span class="brand-accent">STORE</span></span>
      </router-link>
      <div class="navbar-nav flex-row align-items-center gap-3">
        <router-link class="nav-link" to="/">Produtos</router-link>
        <router-link v-if="auth.token" class="nav-link" to="/pedidos">
          Meus pedidos
        </router-link>
        <span v-if="auth.user" class="navbar-text d-none d-md-inline">
          {{ auth.user.name }}
        </span>
        <button
          v-if="auth.token"
          class="btn btn-outline-light btn-sm"
          type="button"
          @click="signOut"
        >
          Sair
        </button>
        <router-link v-else class="btn btn-outline-light btn-sm" to="/login">
          Entrar
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { auth } from "@/services/auth";

export default {
  name: "NavBarComponent",
  data() {
    return { auth };
  },
  methods: {
    signOut() {
      auth.clear();
      this.$router.push({ name: "menu" });
    },
  },
};
</script>
