<template>
  <nav class="navbar barra">
    <div class="container">
      <router-link to="/" class="navbar-brand d-flex align-items-center gap-2">
        <img src="/img/logo_fornly.svg" alt="" width="38" height="38" />
        <span class="marca">Fornly</span>
      </router-link>
      <div class="navbar-nav flex-row gap-4">
        <router-link class="nav-link" to="/">Cardápio</router-link>
        <router-link class="nav-link" to="/pedidos">
          Pedidos
          <span v-if="carrinho.itens.length" class="contador">{{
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
.barra {
  background-color: var(--fornly-fundo);
  border-bottom: 1px solid var(--fornly-borda);
  padding-top: 14px;
  padding-bottom: 14px;
}
.marca {
  font-family: "DM Serif Display", Georgia, serif;
  font-size: 1.7rem;
  color: var(--fornly-principal);
  line-height: 1;
}
.nav-link {
  color: var(--fornly-texto);
  font-weight: 500;
  padding: 4px 0;
  border-bottom: 2px solid transparent;
}
.nav-link:hover {
  color: var(--fornly-principal);
}
.nav-link.router-link-exact-active {
  color: var(--fornly-principal);
  border-bottom-color: var(--fornly-principal);
}
.contador {
  display: inline-block;
  min-width: 20px;
  padding: 0 6px;
  margin-left: 4px;
  border-radius: 999px;
  background: var(--fornly-principal);
  color: #fff;
  font-size: 0.75rem;
  text-align: center;
}
</style>
