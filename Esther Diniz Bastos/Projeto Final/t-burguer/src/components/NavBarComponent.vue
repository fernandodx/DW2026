<template>
  <nav class="nav-dm">
    <div class="container d-flex align-items-center justify-content-between py-2">
      <router-link to="/menu" class="d-flex align-items-center gap-2 text-decoration-none marca">
        <img src="/img/logo_dm.png" alt="Logo DM Distribuidor" width="42" height="42" />
        <span class="brand-title fs-5 fw-bold">DM Distribuidor</span>
      </router-link>
      <div class="d-flex gap-1">
        <router-link to="/menu" class="link-nav" active-class="ativo">Catálogo</router-link>
        <router-link to="/pedidos" class="link-nav" active-class="ativo">Pedidos</router-link>
      </div>
    </div>
  </nav>
</template>
<script>
export default { name: "NavBarComponent" };
</script>
<style scoped>
.nav-dm{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.marca{color:var(--ink)}
.marca img{border-radius:50%}
.link-nav{padding:.5rem 1rem;border-radius:999px;color:var(--mut);font-weight:600;text-decoration:none}
.link-nav:hover{color:var(--ink);background:#eef3fc}
.link-nav.ativo{background:var(--ink);color:#fff}
</style>
