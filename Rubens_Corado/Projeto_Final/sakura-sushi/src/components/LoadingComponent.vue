<template>
  <!-- Barra fina no topo da página: aparece em QUALQUER requisição HTTP -->
  <div
    v-if="global"
    class="barra-loading"
    :class="{ 'barra-loading--ativa': loading.ativo }"
    role="progressbar"
    aria-label="Carregando"
    :aria-hidden="!loading.ativo"
  >
    <span></span>
  </div>

  <!-- Bloco de carregamento usado dentro das telas -->
  <div v-else class="loading-bloco" role="status">
    <div class="loading-bloco__sushi" aria-hidden="true">
      <span></span><span></span><span></span>
    </div>
    <p class="loading-bloco__texto">{{ texto }}</p>
  </div>
</template>

<script>
import { loading } from "@/stores/loading";

export default {
  name: "LoadingComponent",
  props: {
    global: { type: Boolean, default: false },
    texto: { type: String, default: "Carregando..." },
  },
  data() {
    return { loading };
  },
};
</script>

<style scoped>
.barra-loading {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  z-index: 3000;
  overflow: hidden;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
}
.barra-loading--ativa {
  opacity: 1;
}
.barra-loading span {
  position: absolute;
  inset: 0;
  width: 40%;
  background: linear-gradient(
    90deg,
    transparent,
    var(--sakura-rosa),
    var(--sakura-vermelho),
    transparent
  );
  animation: correr 1s ease-in-out infinite;
}
@keyframes correr {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(250%);
  }
}

.loading-bloco {
  padding: 3rem 1rem;
  text-align: center;
  color: var(--sumi-suave);
}
.loading-bloco__sushi {
  display: inline-flex;
  gap: 0.6rem;
  margin-bottom: 0.75rem;
}
/* três "sushis" pulando em sequência */
.loading-bloco__sushi span {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #f38b5c 0 30%,
    #fbf8f1 31% 70%,
    #1f2a22 71%
  );
  animation: pular 0.9s ease-in-out infinite;
}
.loading-bloco__sushi span:nth-child(2) {
  animation-delay: 0.15s;
}
.loading-bloco__sushi span:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes pular {
  0%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-12px);
  }
}
.loading-bloco__texto {
  margin: 0;
  font-weight: 600;
}
@media (prefers-reduced-motion: reduce) {
  .barra-loading span,
  .loading-bloco__sushi span {
    animation-duration: 3s;
  }
}
</style>
