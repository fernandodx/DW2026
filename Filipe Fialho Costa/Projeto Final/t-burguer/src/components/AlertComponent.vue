<template>
  <div
    v-if="mensagem"
    :class="['alert alert-dismissible fade show shadow-sm d-flex align-items-start gap-3', config.classe]"
    role="alert"
  >
    <i :class="['bi fs-4 mt-1', config.icone]"></i>

    <div class="flex-grow-1">
      <strong class="d-block mb-1">{{ config.titulo }}</strong>

      <p v-if="!Array.isArray(mensagem)" class="mb-0">
        {{ mensagem }}
      </p>

      <div v-else>
        <p class="mb-1">Preencha os seguintes campos obrigatórios antes de continuar:</p>
        <ul class="mb-0 ps-3">
          <li v-for="(item, index) in mensagem" :key="index">{{ item }}</li>
        </ul>
      </div>
    </div>

    <button
      type="button"
      class="btn-close"
      aria-label="Fechar"
      @click="$emit('fechar')"
    ></button>
  </div>
</template>

<script>
export default {
  name: "AlertComponent",
  props: {
    tipo: {
      type: String,
      default: "info", // 'erro' | 'alerta' | 'info'
    },
    mensagem: {
      type: [String, Array],
      default: "",
    },
  },
  emits: ["fechar"],
  computed: {
    config() {
      const estilos = {
        erro: {
          classe: "alert-danger border-start border-danger border-4",
          icone: "bi-x-octagon-fill text-danger",
          titulo: "Erro na operação",
        },
        alerta: {
          classe: "alert-warning border-start border-warning border-4",
          icone: "bi-exclamation-triangle-fill text-warning",
          titulo: "Atenção",
        },
        info: {
          classe: "alert-info border-start border-info border-4",
          icone: "bi-info-circle-fill text-info",
          titulo: "Notificação",
        },
      };
      return estilos[this.tipo] || estilos.info;
    },
  },
};
</script>