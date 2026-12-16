<template>
  <transition name="alerta-fade">
    <div
      v-if="visivel"
      :class="['alerta-dinamico', `alerta-dinamico--${tipoNormalizado}`]"
      role="alert"
    >
      <div class="alerta-dinamico__icone">
        <i :class="['bi', configTipo.icone]"></i>
      </div>

      <div class="alerta-dinamico__conteudo">
        <div class="d-flex align-items-center flex-wrap gap-2 mb-1">
          <span :class="['alerta-dinamico__badge', `badge--${tipoNormalizado}`]">
            {{ configTipo.rotulo }}
          </span>
          <strong v-if="titulo" class="alerta-dinamico__titulo">
            {{ titulo }}
          </strong>
        </div>

        <p v-if="mensagem" class="mb-0 alerta-dinamico__mensagem">
          {{ mensagem }}
        </p>

        <ul v-if="itens && itens.length" class="alerta-dinamico__lista mt-2 mb-0">
          <li v-for="(item, index) in itens" :key="index">{{ item }}</li>
        </ul>
      </div>

      <button
        v-if="fechavel"
        type="button"
        class="btn-close alerta-dinamico__fechar"
        aria-label="Fechar alerta"
        @click="$emit('fechar')"
      ></button>
    </div>
  </transition>
</template>

<script>
const CONFIG_TIPOS = {
  erro: {
    icone: "bi-x-octagon-fill",
    rotulo: "Erro",
  },
  alerta: {
    icone: "bi-exclamation-triangle-fill",
    rotulo: "Atenção",
  },
  info: {
    icone: "bi-info-circle-fill",
    rotulo: "Informação",
  },
  sucesso: {
    icone: "bi-check-circle-fill",
    rotulo: "Sucesso",
  },
};

export default {
  name: "AlertaComponent",
  emits: ["fechar"],
  props: {
    visivel: {
      type: Boolean,
      default: true,
    },
    tipo: {
      type: String,
      default: "info",
      validator: (valor) => ["erro", "alerta", "info", "sucesso"].includes(valor),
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
    tipoNormalizado() {
      return CONFIG_TIPOS[this.tipo] ? this.tipo : "info";
    },
    configTipo() {
      return CONFIG_TIPOS[this.tipoNormalizado];
    },
  },
};
</script>

<style scoped>
.alerta-dinamico {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  padding: 1rem 1.15rem;
  border-radius: 0.75rem;
  border: 1px solid transparent;
  border-left-width: 6px;
  text-align: left;
  box-shadow: 0 6px 18px rgba(30, 22, 20, 0.08);
  position: relative;
}

.alerta-dinamico__icone {
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 0.65rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.alerta-dinamico__conteudo {
  flex: 1;
  min-width: 0;
}

.alerta-dinamico__badge {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
}

.alerta-dinamico__titulo {
  font-size: 0.96rem;
}

.alerta-dinamico__mensagem {
  font-size: 0.9rem;
  line-height: 1.45;
}

.alerta-dinamico__lista {
  padding-left: 1.15rem;
  font-size: 0.88rem;
  font-weight: 600;
}

.alerta-dinamico__fechar {
  flex-shrink: 0;
  margin-top: 0.1rem;
}

/* Tipo: Erro */
.alerta-dinamico--erro {
  background: #fef2f2;
  border-color: #fecaca;
  border-left-color: #b91c1c;
  color: #7f1d1d;
}
.alerta-dinamico--erro .alerta-dinamico__icone {
  background: #fee2e2;
  color: #b91c1c;
}
.badge--erro {
  background: #b91c1c;
  color: #ffffff;
}

/* Tipo: Alerta */
.alerta-dinamico--alerta {
  background: #fffbeb;
  border-color: #fde68a;
  border-left-color: #d97706;
  color: #78350f;
}
.alerta-dinamico--alerta .alerta-dinamico__icone {
  background: #fef3c7;
  color: #b45309;
}
.badge--alerta {
  background: #d97706;
  color: #ffffff;
}

/* Tipo: Informação */
.alerta-dinamico--info {
  background: #eff6ff;
  border-color: #bfdbfe;
  border-left-color: #1d4ed8;
  color: #1e3a8a;
}
.alerta-dinamico--info .alerta-dinamico__icone {
  background: #dbeafe;
  color: #1d4ed8;
}
.badge--info {
  background: #1d4ed8;
  color: #ffffff;
}

/* Tipo: Sucesso */
.alerta-dinamico--sucesso {
  background: #f0fdf4;
  border-color: #bbf7d0;
  border-left-color: #15803d;
  color: #14532d;
}
.alerta-dinamico--sucesso .alerta-dinamico__icone {
  background: #dcfce7;
  color: #15803d;
}
.badge--sucesso {
  background: #15803d;
  color: #ffffff;
}

.alerta-fade-enter-active,
.alerta-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.alerta-fade-enter-from,
.alerta-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
