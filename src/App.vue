<template>
  <header class="topbar">
    <div class="container topbar-inner">
      <router-link to="/" class="brand" aria-label="TechStore">
        <span class="brand-mark"><i class="bi bi-lightning-charge-fill"></i></span>
        <span>Tech<span>Store</span></span>
      </router-link>

      <div class="header-search">
        <i class="bi bi-search"></i>
        <input
          v-model="search"
          type="search"
          placeholder="Buscar produtos..."
          @input="emitSearch"
        />
      </div>

      <nav class="header-actions">
        <router-link to="/" class="header-link">Produtos</router-link>
        <router-link to="/pedidos" class="header-link">Pedidos</router-link>
        <router-link to="/carrinho" class="cart-button" aria-label="Carrinho">
          <i class="bi bi-cart3"></i>
          <span>Carrinho</span>
          <b>{{ cartCount }}</b>
        </router-link>
      </nav>
    </div>
  </header>

  <alert-component />

  <router-view :search-term="search" />

  <footer>
    <div class="container footer-inner">
      <div>
        <strong class="footer-brand">TechStore</strong>
        <p>Os melhores produtos de tecnologia para voce.</p>
      </div>
      <div>
        <strong>Atendimento</strong>
        <p>Segunda a sexta, 8h as 18h</p>
        <p>contato@techstore.com.br</p>
      </div>
      <div>
        <strong>Institucional</strong>
        <p>Entrega e devolucao</p>
        <p>Politica de privacidade</p>
      </div>
    </div>
  </footer>
</template>

<script>
import { cartCount, cartState } from "@/store/cart";
import AlertComponent from "@/components/AlertComponent.vue";

export default {
  name: "App",
  components: { AlertComponent },
  data: () => ({ search: "" }),
  computed: {
    cartCount: () => cartCount.value,
    cartState: () => cartState,
    alertIcon() {
      return {
        "success": "bi bi-check-circle-fill",
        "error": "bi bi-x-circle-fill",
        "warning": "bi bi-exclamation-triangle-fill",
        "info": "bi bi-info-circle-fill",
      }[cartState.alert?.type] || "bi bi-info-circle-fill";
    },
  },
  methods: {
    emitSearch() {
      window.dispatchEvent(new CustomEvent("techstore-search", { detail: this.search }));
    },
  },
};
</script>

<style>
:root { --navy:#0b1f3a; --blue:#1769aa; --cyan:#35b8e5; --ink:#172033; --muted:#697386; --surface:#f4f7fb; }
* { box-sizing:border-box; }
body { margin:0; background:var(--surface); color:var(--ink); font-family:Inter,Segoe UI,Arial,sans-serif; }
a { text-decoration:none; }
.topbar { height:82px; background:#fff; border-bottom:1px solid #e6edf5; position:sticky; top:0; z-index:50; }
.topbar-inner { height:100%; display:flex; align-items:center; gap:28px; }
.container { width:min(1180px, calc(100% - 32px)); margin:auto; }
.brand { display:flex; align-items:center; gap:9px; color:var(--navy); font-size:23px; font-weight:800; white-space:nowrap; }
.brand > span:last-child span { color:var(--cyan); }
.brand-mark { width:39px; height:39px; border-radius:10px; display:grid; place-items:center; color:#fff; background:linear-gradient(135deg,var(--navy),var(--cyan)); }
.header-search { flex:1; max-width:520px; height:44px; display:flex; align-items:center; gap:10px; background:#f2f5f9; border:1px solid #e4eaf2; border-radius:10px; padding:0 14px; }
.header-search input { flex:1; border:0; outline:0; background:transparent; }
.header-actions { display:flex; align-items:center; gap:18px; margin-left:auto; }
.header-link { color:var(--ink); font-weight:700; }
.cart-button { height:44px; display:flex; align-items:center; gap:8px; color:#fff; background:var(--navy); border-radius:10px; padding:0 12px; }
.cart-button b { width:21px; height:21px; display:grid; place-items:center; border-radius:50%; background:var(--cyan); color:var(--navy); font-size:12px; }
.alert-toast { position:fixed; top:92px; right:24px; z-index:100; min-width:280px; padding:14px 18px; border-radius:10px; color:#fff; box-shadow:0 12px 30px #0b1f3a33; animation:toast-in .25s ease-out; }
.alert-success { background:#198754; }.alert-warning { background:#d97706; }.alert-error { background:#dc3545; }.alert-info { background:#1769aa; }
@keyframes toast-in { from { transform:translateY(-8px); opacity:0 } }
footer { background:#07182c; color:#cbd5e1; margin-top:70px; }
.footer-inner { display:grid; grid-template-columns:2fr 1fr 1fr; gap:40px; padding:38px 0; }
.footer-brand { color:#fff; font-size:20px; }.footer-inner p { margin:8px 0 0; font-size:14px; }
@media(max-width:800px) {
  .topbar { height:auto; }.topbar-inner { flex-wrap:wrap; padding:12px 0; gap:12px; }
  .header-search { order:3; flex-basis:100%; max-width:none; }.header-actions { gap:10px; }.header-link { display:none; }
  .cart-button span { display:none; }.footer-inner { grid-template-columns:1fr; }
}
</style>
