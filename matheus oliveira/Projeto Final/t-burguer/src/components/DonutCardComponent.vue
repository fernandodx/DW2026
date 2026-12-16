<template>
  <article class="cartao" :class="{ 'cartao--limitado': destaque }">
    <div class="cartao__foto">
      <img :src="item.foto" :alt="`Donut ${item.nome}`" loading="lazy" />
      <span v-if="destaque" class="cartao__fita">
        <i class="bi bi-lightning-charge-fill"></i> Edição limitada
      </span>
      <span v-else-if="item.eh_novidade" class="cartao__novo">Novidade</span>
    </div>
    <div class="cartao__corpo">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
        <h3 class="cartao__nome">{{ item.nome }}</h3>
        <span class="cartao__preco">{{ formatarMoeda(item.valor) }} <small>/un</small></span>
      </div>
      <p v-if="destaque && item.disponivel_ate" class="cartao__prazo">
        <i class="bi bi-hourglass-split"></i> Disponível só até {{ item.disponivel_ate }}
      </p>
      <p class="cartao__descricao">{{ item.descricao }}</p>
      <button type="button" class="btn btn-donut w-100" :class="{ 'btn-ouro': destaque }" @click="$emit('selecionar', item)">
        <i class="bi bi-bag-plus me-1"></i> Quero este
      </button>
    </div>
  </article>
</template>

<script>
import { formatarMoeda } from "@/utils/formatar";

export default {
  name: "DonutCardComponent",
  props: {
    item: { type: Object, required: true },
    destaque: { type: Boolean, default: false },
  },
  emits: ["selecionar"],
  methods: { formatarMoeda },
};
</script>

<style scoped>
.cartao {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: var(--raio-grande);
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(59, 29, 18, 0.08);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  text-align: left;
}
.cartao:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(59, 29, 18, 0.18);
}
.cartao__foto {
  position: relative;
  aspect-ratio: 3 / 2;
  background: var(--tema-50);
}
.cartao__foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.cartao__novo {
  position: absolute;
  top: 0.7rem;
  left: 0.7rem;
  background: var(--apoio);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
}
.cartao__corpo {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1rem 1.1rem 1.1rem;
}
.cartao__nome {
  font-family: var(--fonte-titulo);
  font-weight: 500;
  font-size: 1.25rem;
  margin: 0;
  color: var(--tema-900);
}
.cartao__preco {
  flex: none;
  background: var(--tema-100);
  color: var(--tema-800);
  font-weight: 800;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.95rem;
}
.cartao__descricao {
  flex: 1;
  color: #7a5a48;
  font-size: 0.92rem;
  margin-bottom: 0.9rem;
}
.cartao__prazo {
  margin: 0 0 0.4rem;
  font-size: 0.82rem;
  font-weight: 800;
  color: #a05e00;
}

/* Destaque dos itens "limitado" */
.cartao--limitado {
  border: 3px solid transparent;
  background:
    linear-gradient(#fffdf6, #fffdf6) padding-box,
    linear-gradient(135deg, #f7c948, #f0508c, #27b8a6, #f7c948) border-box;
  box-shadow: 0 10px 30px rgba(240, 80, 140, 0.25), 0 0 0 4px rgba(247, 201, 72, 0.18);
}
.cartao--limitado:hover {
  box-shadow: 0 16px 38px rgba(240, 80, 140, 0.35), 0 0 0 5px rgba(247, 201, 72, 0.3);
}
.cartao--limitado .cartao__nome {
  font-size: 1.45rem;
}
.cartao--limitado .cartao__preco {
  background: #fdecb3;
  color: #6b4500;
}
.cartao__fita {
  position: absolute;
  top: 0.8rem;
  left: -0.4rem;
  background: linear-gradient(90deg, #f0508c, #f59e0b);
  color: #fff;
  font-weight: 800;
  font-size: 0.8rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.35rem 1rem 0.35rem 0.8rem;
  border-radius: 0 999px 999px 0;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
}
</style>
