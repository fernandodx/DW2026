<template>
  <nav-bar-component />
  <div class="container py-5">
    <router-view />
  </div>
  <footer class="rodape">
    <span class="rodape-marca">Fornly</span>
    <span>Cardápio digital · pedidos online</span>
  </footer>
</template>

<script>
import NavBarComponent from "./components/NavBarComponent.vue";

export default {
  name: "App",
  components: { NavBarComponent },
};
</script>

<style>
:root {
  --fornly-principal: #4f5d2f;
  --fornly-principal-escuro: #3d4825;
  --fornly-apoio: #6b7a3b;
  --fornly-fundo: #f6f1e4;
  --fornly-superficie: #fbf8f0;
  --fornly-texto: #262b1a;
  --fornly-suave: #6f7261;
  --fornly-borda: #e0d9c3;
}

body {
  background-color: var(--fornly-fundo);
  color: var(--fornly-texto);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

h1,
h2,
h3,
.h3 {
  font-family: "DM Serif Display", Georgia, serif;
  font-weight: 400;
  letter-spacing: 0.2px;
}

.text-muted {
  color: var(--fornly-suave) !important;
}

.text-fornly {
  color: var(--fornly-principal) !important;
}

/* rodapé */
.rodape {
  border-top: 1px solid var(--fornly-borda);
  padding: 28px 12px;
  text-align: center;
  color: var(--fornly-suave);
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.rodape-marca {
  font-family: "DM Serif Display", Georgia, serif;
  font-size: 1.3rem;
  color: var(--fornly-principal);
}

/* cards */
.card {
  background: var(--fornly-superficie);
  border: 1px solid var(--fornly-borda);
  border-radius: 16px;
  box-shadow: none;
  overflow: hidden;
}
.card .card-img-top {
  border-radius: 0;
}

.preco {
  font-weight: 700;
  color: var(--fornly-principal);
  white-space: nowrap;
}

/* botões */
.btn {
  border-radius: 10px;
  font-weight: 500;
}
.btn-fornly {
  background-color: var(--fornly-principal);
  border-color: var(--fornly-principal);
  color: #fff;
}
.btn-fornly:hover,
.btn-fornly:focus {
  background-color: var(--fornly-principal-escuro);
  border-color: var(--fornly-principal-escuro);
  color: #fff;
}
.btn-outline-fornly {
  border-color: var(--fornly-principal);
  color: var(--fornly-principal);
}
.btn-outline-fornly:hover {
  background-color: var(--fornly-principal);
  color: #fff;
}

/* formulários */
.form-control,
.form-select {
  background-color: var(--fornly-superficie);
  border-color: var(--fornly-borda);
  border-radius: 10px;
}
.form-control:focus,
.form-select:focus,
.form-check-input:focus {
  border-color: var(--fornly-apoio);
  box-shadow: 0 0 0 0.2rem rgba(107, 122, 59, 0.2);
}
.form-check-input:checked {
  background-color: var(--fornly-principal);
  border-color: var(--fornly-principal);
}
.border.rounded {
  border-color: var(--fornly-borda) !important;
  background: var(--fornly-superficie);
  border-radius: 10px !important;
}

/* listas e avisos */
.list-group-item {
  background: var(--fornly-superficie);
  border-color: var(--fornly-borda);
}
.modal-content {
  background: var(--fornly-fundo);
  border: 1px solid var(--fornly-borda);
  border-radius: 16px;
}
.modal-header,
.modal-footer {
  border-color: var(--fornly-borda);
}

/* status do pedido */
.status-pill {
  font-size: 0.8rem;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 999px;
}
.status-andamento {
  background: #e8e0c5;
  color: var(--fornly-texto);
}
.status-ok {
  background: var(--fornly-principal);
  color: #fff;
}
</style>
