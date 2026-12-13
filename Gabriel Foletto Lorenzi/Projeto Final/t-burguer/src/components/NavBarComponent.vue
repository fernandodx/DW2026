<template>
  <nav class="navbar navbar-dark border-bottom border-3 navbar-borda">
    <div class="container">
      <router-link
        to="/"
        class="navbar-brand fw-bold d-flex align-items-center gap-2"
      >
        <img src="/img/logo_fornly.svg" alt="" width="42" height="42" />
        <span class="marca">
          <span class="marca-nome">Forn<span class="marca-ly">ly</span></span>
          <small class="marca-sub">pizzaria</small>
        </span>
      </router-link>
      <div class="navbar-nav flex-row gap-3">
        <router-link class="nav-link text-white" to="/">Cardápio</router-link>
        <router-link class="nav-link text-white" to="/pedidos">
          Pedidos
          <span v-if="carrinho.itens.length" class="badge bg-light text-dark">{{
            carrinho.itens.length
          }}</span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { carrinho } from "@/carrinho";

export default {
  name: "NavBarComponent",
  data() {
    return { carrinho };
  },
};
</script>

<style scoped>
.navbar-borda {
  background-color: var(--fornly-marrom);
  border-color: var(--fornly-dourado) !important;
}
.marca {
  display: inline-flex;
  flex-direction: column;
  line-height: 1;
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}
.marca-ly {
  color: var(--fornly-dourado);
}
.marca-sub {
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.85;
  margin-top: 2px;
}
</style>
