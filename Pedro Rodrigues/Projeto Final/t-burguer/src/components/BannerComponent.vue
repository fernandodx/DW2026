<template>
  <!-- A camada escura sobre a foto deixa o texto legível -->
  <div
    class="banner text-bg-dark d-flex align-items-center"
    :style="{
      background:
        'linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url(/img/banner-camisa10.jpg) center 70% / cover',
    }"
  >
    <div class="container py-4">
      <h1 class="display-5 fw-bold text-white">
        Vista a história do <span class="text-verde">futebol</span>
      </h1>
      <p class="fs-5 text-light">
        Camisas de clubes, seleções e edições especiais.
      </p>
      <button
        type="button"
        class="btn btn-success fw-bold px-4"
        @click="verCatalogo"
      >
        Ver catálogo
      </button>
    </div>
  </div>
</template>
<script>
export default {
  name: "BannerComponent",
  methods: {
    verCatalogo() {
      const secao = document.getElementById("produtos");
      if (secao) {
        // Já está no catálogo: só rola até os produtos
        secao.scrollIntoView({ behavior: "smooth" });
      } else {
        // Está em outra página: abre o catálogo já na seção de produtos
        this.$router.push({ path: "/", hash: "#produtos" });
      }
    },
  },
};
</script>

<style scoped>
.banner {
  min-height: 250px;
}
</style>
