<template>
  <header class="hero">
    <div class="container hero-in">
      <h1>Eletrônicos e variedades<br />no preço de atacado.</h1>
      <p>Receptores, smartwatches, acessórios e utilidades. Siga <strong>@dm_shopstore1</strong> e pague preço de atacado.</p>
      <ul>
        <li>Até 6x sem juros</li>
        <li>Retirada na loja, QNN 18 Conj. E Lote 01</li>
        <li>Entrega no DF e Entorno</li>
      </ul>
    </div>
  </header>
</template>
<script>
export default { name: "BannerComponent" };
</script>
<style scoped>
.hero{background:linear-gradient(180deg,#e4edff 0,var(--bg) 100%)}
.hero-in{max-width:1180px;padding-top:56px;padding-bottom:40px}
h1{font-size:clamp(2rem,5vw,3.4rem);font-weight:800;line-height:1.05;margin:0 0 16px}
p{max-width:560px;color:var(--mut);font-size:1.1rem;margin:0 0 20px}
ul{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:0;list-style:none}
li{background:#fff;border:1px solid var(--line);border-radius:999px;padding:.4rem 1rem;font-size:.9rem;font-weight:600}
</style>
