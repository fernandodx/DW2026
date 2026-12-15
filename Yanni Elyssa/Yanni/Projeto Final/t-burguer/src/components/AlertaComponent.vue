<template>
  <div :class="['alerta', `alerta-${tipoValido}`]" role="alert">
    <span class="alerta-icone" aria-hidden="true">{{ config.icone }}</span>
    <div class="alerta-corpo">
      <strong class="alerta-titulo">{{ tituloFinal }}</strong>
      <p v-if="mensagem" class="mb-0">{{ mensagem }}</p>
      <ul v-if="itens.length" class="mb-0 mt-1 ps-3">
        <li v-for="item in itens" :key="item">{{ item }}</li>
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
</template>

<script>
const TIPOS = {
  sucesso: { icone: "✔", titulo: "Tudo certo" },
  erro: { icone: "✖", titulo: "Ops, algo deu errado" },
  alerta: { icone: "!", titulo: "Atenção" },
  info: { icone: "i", titulo: "Informação" },
};

export default {
  name: "AlertaComponent",
  props: {
    tipo: { type: String, default: "info" },
    titulo: { type: String, default: "" },
    mensagem: { type: String, default: "" },
    itens: { type: Array, default: () => [] },
    fechavel: { type: Boolean, default: false },
  },
  emits: ["fechar"],
  computed: {
    tipoValido() {
      return TIPOS[this.tipo] ? this.tipo : "info";
    },
    config() {
      return TIPOS[this.tipoValido];
    },
    tituloFinal() {
      return this.titulo || this.config.titulo;
    },
  },
};
</script>

<style scoped>
.alerta {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-radius: 0.6rem;
  text-align: left;
  font-size: 0.92rem;
}
.alerta-icone {
  flex: 0 0 auto;
  width: 1.7rem;
  height: 1.7rem;
  display: grid;
  place-items: center;
  font-weight: 800;
  color: #fff;
}
.alerta-corpo {
  flex: 1 1 auto;
}
.alerta-titulo {
  display: block;
}

/* Cada tipo tem cor, ícone e borda diferentes */
.alerta-sucesso {
  background: #e8f8ef;
  color: #14532d;
  border: 1px solid #86d4a6;
  border-left: 6px solid #1f9d55;
}
.alerta-sucesso .alerta-icone {
  background: #1f9d55;
  border-radius: 50%;
}

.alerta-erro {
  background: #fdecee;
  color: #7f1d2d;
  border: 2px solid #e5484d;
}
.alerta-erro .alerta-icone {
  background: #e5484d;
  border-radius: 0.35rem;
}

.alerta-alerta {
  background: #fff8e1;
  color: #6b4a00;
  border: 2px dashed #f0b429;
}
.alerta-alerta .alerta-icone {
  background: #f0b429;
  border-radius: 50% 50% 50% 0;
}

.alerta-info {
  background: #eaf3ff;
  color: #123b6d;
  border: 1px solid #9cc2f4;
  border-top: 5px solid #2f7de1;
}
.alerta-info .alerta-icone {
  background: #2f7de1;
  border-radius: 50%;
  font-style: italic;
  font-family: Georgia, serif;
}
</style>
