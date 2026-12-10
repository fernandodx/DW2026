<template>
  <div v-if="ui.requisicoes > 0" class="loading-fundo">
    <div class="loading-caixa">
      <div class="spinner-border" role="status"></div>
      <div class="mt-2 small">Passando o café...</div>
    </div>
  </div>
</template>

<script>
import { ui } from "@/services/ui";
export default {
  name: "LoadingComponent",
  data() {
    return { ui };
  },
};
</script>

<style scoped>
.loading-fundo {
  position: fixed;
  inset: 0;
  background: rgba(43, 29, 20, 0.45);
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
}
.loading-caixa {
  background: #f5ecdf;
  color: #2b1d14;
  padding: 24px 32px;
  border-radius: 14px;
}
.spinner-border {
  color: #c8963e;
}
</style>
