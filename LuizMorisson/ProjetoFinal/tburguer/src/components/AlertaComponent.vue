<template>
  <div v-if="mensagem" class="mb-3" role="alert">
    <!-- Layout específico para ERRO: coluna lateral sólida vermelha -->
    <div
      v-if="tipo === 'erro'"
      class="d-flex align-items-stretch rounded shadow-sm overflow-hidden border border-danger bg-white"
    >
      <div
        class="bg-danger text-white d-flex align-items-center justify-content-center px-3"
      >
        <i class="bi bi-x-octagon-fill fs-4"></i>
      </div>
      <div class="p-3 flex-grow-1 bg-danger-subtle text-danger-emphasis">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <div>
            <strong class="d-block">{{ tituloEfetivo }}</strong>
            <span>{{ mensagem }}</span>
            <ul v-if="itens && itens.length" class="mb-0 mt-1 ps-3 small">
              <li v-for="(item, idx) in itens" :key="idx">{{ item }}</li>
            </ul>
          </div>
          <button
            v-if="fechavel"
            type="button"
            class="btn-close"
            aria-label="Fechar"
            @click="$emit('fechar')"
          ></button>
        </div>
      </div>
    </div>

    <!-- Layout específico para ALERTA: cabeçalho superior âmbar -->
    <div
      v-else-if="tipo === 'alerta'"
      class="rounded shadow-sm overflow-hidden border border-warning bg-warning-subtle text-warning-emphasis"
    >
      <div
        class="bg-warning text-dark px-3 py-2 d-flex justify-content-between align-items-center"
      >
        <div class="d-flex align-items-center gap-2 fw-bold">
          <i class="bi bi-exclamation-triangle-fill"></i>
          <span>{{ tituloEfetivo }}</span>
        </div>
        <button
          v-if="fechavel"
          type="button"
          class="btn-close"
          aria-label="Fechar"
          @click="$emit('fechar')"
        ></button>
      </div>
      <div class="p-3">
        <p class="mb-0">{{ mensagem }}</p>
        <ul v-if="itens && itens.length" class="mb-0 mt-2 ps-3 small fw-semibold">
          <li v-for="(item, idx) in itens" :key="idx">{{ item }}</li>
        </ul>
      </div>
    </div>

    <!-- Layout específico para SUCESSO: faixa superior verde manjericão -->
    <div
      v-else-if="tipo === 'sucesso'"
      class="rounded shadow-sm border border-success border-top-0 bg-success-subtle text-success-emphasis p-3"
      style="border-top: 4px solid #15803d !important"
    >
      <div class="d-flex justify-content-between align-items-center gap-3">
        <div class="d-flex align-items-center gap-3">
          <span
            class="badge rounded-circle bg-success p-2 d-inline-flex align-items-center justify-content-center"
          >
            <i class="bi bi-check-lg fs-5"></i>
          </span>
          <div>
            <strong class="d-block">{{ tituloEfetivo }}</strong>
            <span>{{ mensagem }}</span>
          </div>
        </div>
        <button
          v-if="fechavel"
          type="button"
          class="btn-close"
          aria-label="Fechar"
          @click="$emit('fechar')"
        ></button>
      </div>
    </div>

    <!-- Layout específico para INFO: cartão compacto arredondado azul -->
    <div
      v-else
      class="rounded-pill px-4 py-2 shadow-sm border border-info bg-info-subtle text-info-emphasis d-flex justify-content-between align-items-center gap-3"
    >
      <div class="d-flex align-items-center gap-2">
        <i class="bi bi-info-circle-fill fs-5 text-info"></i>
        <div>
          <strong class="me-1">{{ tituloEfetivo }}:</strong>
          <span>{{ mensagem }}</span>
          <span v-if="itens && itens.length" class="ms-1 fw-semibold">
            ({{ itens.join(", ") }})
          </span>
        </div>
      </div>
      <button
        v-if="fechavel"
        type="button"
        class="btn-close"
        aria-label="Fechar"
        @click="$emit('fechar')"
      ></button>
    </div>
  </div>
</template>

<script>
export default {
  name: "AlertaComponent",
  emits: ["fechar"],
  props: {
    tipo: {
      type: String,
      default: "info",
      validator: (val) => ["erro", "alerta", "info", "sucesso"].includes(val),
    },
    titulo: {
      type: String,
      default: "",
    },
    mensagem: {
      type: String,
      default: "",
    },
    itens: {
      type: Array,
      default: () => [],
    },
    fechavel: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    tituloEfetivo() {
      if (this.titulo) return this.titulo;
      const mapa = {
        erro: "Erro",
        alerta: "Atenção",
        info: "Informação",
        sucesso: "Sucesso",
      };
      return mapa[this.tipo] || "Informação";
    },
  },
};
</script>
