<template>
  <article class="prato" :class="{ 'prato--limitado': limitado }">
    <div v-if="limitado" class="prato__fita">
      <i class="bi bi-stars" aria-hidden="true"></i> Edição limitada
    </div>
    <div class="prato__foto">
      <img :src="prato.foto" :alt="prato.nome" loading="lazy" />
      <span v-if="prato.eh_novidade && !limitado" class="badge selo-novo prato__novo">
        Novidade
      </span>
    </div>
    <div class="prato__corpo">
      <p v-if="!limitado && prato.categoria" class="prato__categoria">
        {{ prato.categoria }}
      </p>
      <p v-else-if="limitado" class="prato__categoria">
        <i class="bi bi-hourglass-split" aria-hidden="true"></i>
        Só enquanto durar
      </p>
      <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
        <h3 class="prato__nome">{{ prato.nome }}</h3>
        <span class="prato__preco">{{ formatarMoeda(prato.valor) }}</span>
      </div>
      <p class="prato__descricao">{{ prato.descricao }}</p>
      <button
        type="button"
        class="btn w-100 mt-2"
        :class="limitado ? 'btn-ouro' : 'btn-outline-sakura'"
        @click="$emit('selecionar', prato)"
      >
        <i class="bi bi-bag-plus" aria-hidden="true"></i>
        {{ limitado ? "Quero experimentar" : "Monte o seu" }}
      </button>
    </div>
  </article>
</template>

<script>
import { formatarMoeda } from "@/utils/formatar";

export default {
  name: "PratoCardComponent",
  emits: ["selecionar"],
  props: {
    prato: { type: Object, required: true },
    limitado: { type: Boolean, default: false },
  },
  methods: { formatarMoeda },
};
</script>

<style scoped>
.prato {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  text-align: left;
  background: #fff;
  border: 1px solid var(--washi-escuro);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 18px rgba(27, 20, 20, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.prato:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 28px rgba(27, 20, 20, 0.12);
}
.prato__foto {
  position: relative;
}
.prato__foto img {
  display: block;
  width: 100%;
  height: 190px;
  object-fit: cover;
}
.prato__novo {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
}
.prato__corpo {
  padding: 1rem 1.1rem 1.2rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.prato__categoria {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--sakura-vermelho);
  font-weight: 700;
  margin: 0 0 0.3rem;
}
.prato__nome {
  font-size: 1.15rem;
  margin: 0;
}
.prato__preco {
  white-space: nowrap;
  font-weight: 800;
  color: var(--sakura-vermelho);
}
.prato__descricao {
  color: var(--sumi-suave);
  font-size: 0.92rem;
  flex: 1;
  margin-bottom: 0.5rem;
}

/* ---------- Destaque dos itens "limitado" ---------- */
.prato--limitado {
  background: linear-gradient(160deg, #24161a, #140e0f);
  color: var(--washi);
  border: 2px solid var(--ouro);
  box-shadow: 0 0 0 4px rgba(201, 162, 39, 0.15),
    0 12px 32px rgba(201, 162, 39, 0.25);
}
.prato--limitado:hover {
  box-shadow: 0 0 0 4px rgba(201, 162, 39, 0.3),
    0 16px 40px rgba(201, 162, 39, 0.35);
}
.prato--limitado .prato__foto img {
  height: 220px;
}
.prato--limitado .prato__categoria {
  color: var(--ouro-claro);
}
.prato--limitado .prato__nome {
  color: #fff;
  font-size: 1.35rem;
}
.prato--limitado .prato__preco {
  color: var(--ouro-claro);
  font-size: 1.15rem;
}
.prato--limitado .prato__descricao {
  color: rgba(247, 241, 227, 0.8);
}
.prato__fita {
  position: absolute;
  z-index: 2;
  top: 18px;
  right: -46px;
  transform: rotate(35deg);
  width: 200px;
  text-align: center;
  padding: 0.3rem 0;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--sumi);
  background: linear-gradient(90deg, var(--ouro), var(--ouro-claro), var(--ouro));
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35);
}
/* brilho que passa sobre a foto do item limitado */
.prato--limitado .prato__foto::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 30%,
    rgba(255, 236, 170, 0.35) 50%,
    transparent 70%
  );
  transform: translateX(-100%);
  animation: brilho 3.5s ease-in-out infinite;
}
@keyframes brilho {
  0%,
  60% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .prato--limitado .prato__foto::after {
    animation: none;
  }
}
</style>
