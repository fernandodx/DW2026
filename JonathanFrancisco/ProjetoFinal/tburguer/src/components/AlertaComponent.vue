<template>
  <transition name="alerta-fade">
    <div
      v-if="visivel"
      :class="['alerta-box', `alerta-${tipoNormalizado}`]"
      role="alert"
    >
      <template v-if="tipoNormalizado === 'erro'">
        <div class="alerta-erro-cabecalho">
          <div class="d-flex align-items-center gap-2">
            <i class="bi bi-x-octagon-fill fs-5"></i>
            <span class="alerta-tag-erro">ERRO</span>
            <strong class="mb-0">{{ tituloFinal }}</strong>
          </div>
          <button
            v-if="dispensavel"
            type="button"
            class="btn-close btn-close-sm"
            aria-label="Fechar"
            @click="$emit('fechar')"
          ></button>
        </div>
        <div class="alerta-erro-corpo">
          <p v-if="mensagem" class="mb-0">{{ mensagem }}</p>
          <ul v-if="itens && itens.length" class="alerta-lista mt-2 mb-0">
            <li v-for="(item, index) in itens" :key="index">{{ item }}</li>
          </ul>
        </div>
      </template>

      <template v-else-if="tipoNormalizado === 'alerta'">
        <div class="alerta-aviso-grid">
          <div class="alerta-aviso-icone">
            <i class="bi bi-exclamation-triangle-fill"></i>
          </div>
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <strong class="alerta-aviso-titulo">{{ tituloFinal }}</strong>
              <button
                v-if="dispensavel"
                type="button"
                class="btn-close btn-close-sm"
                aria-label="Fechar"
                @click="$emit('fechar')"
              ></button>
            </div>
            <p v-if="mensagem" class="mb-0 mt-1 small">{{ mensagem }}</p>
            <ul v-if="itens && itens.length" class="alerta-lista mt-2 mb-0 small">
              <li v-for="(item, index) in itens" :key="index">{{ item }}</li>
            </ul>
          </div>
        </div>
      </template>

      <template v-else-if="tipoNormalizado === 'sucesso'">
        <div class="alerta-sucesso-conteudo">
          <div class="alerta-sucesso-icone">
            <i class="bi bi-check-circle-fill"></i>
          </div>
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between align-items-center gap-2">
              <strong class="alerta-sucesso-titulo">{{ tituloFinal }}</strong>
              <button
                v-if="dispensavel"
                type="button"
                class="btn-close btn-close-sm"
                aria-label="Fechar"
                @click="$emit('fechar')"
              ></button>
            </div>
            <p v-if="mensagem" class="mb-0 mt-1 small">{{ mensagem }}</p>
            <ul v-if="itens && itens.length" class="alerta-lista mt-2 mb-0 small">
              <li v-for="(item, index) in itens" :key="index">{{ item }}</li>
            </ul>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="alerta-info-conteudo">
          <span class="alerta-info-pill">
            <i class="bi bi-info-circle-fill me-1"></i>
            Info
          </span>
          <div class="flex-grow-1">
            <strong v-if="tituloFinal" class="me-2">{{ tituloFinal }}:</strong>
            <span>{{ mensagem }}</span>
            <ul v-if="itens && itens.length" class="alerta-lista mt-2 mb-0 small">
              <li v-for="(item, index) in itens" :key="index">{{ item }}</li>
            </ul>
          </div>
          <button
            v-if="dispensavel"
            type="button"
            class="btn-close btn-close-sm"
            aria-label="Fechar"
            @click="$emit('fechar')"
          ></button>
        </div>
      </template>
    </div>
  </transition>
</template>

<script>
export default {
  name: "AlertaComponent",
  emits: ["fechar"],
  props: {
    tipo: {
      type: String,
      default: "info",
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
    visivel: {
      type: Boolean,
      default: true,
    },
    dispensavel: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    tipoNormalizado() {
      const mapa = {
        erro: "erro",
        error: "erro",
        danger: "erro",
        alerta: "alerta",
        warning: "alerta",
        aviso: "alerta",
        sucesso: "sucesso",
        success: "sucesso",
        info: "info",
        informacao: "info",
      };
      return mapa[this.tipo?.toLowerCase()] || "info";
    },
    tituloFinal() {
      if (this.titulo) return this.titulo;
      const padroes = {
        erro: "Ocorreu um erro",
        alerta: "Atenção aos campos",
        sucesso: "Operação realizada",
        info: "Informação",
      };
      return padroes[this.tipoNormalizado];
    },
  },
};
</script>

<style scoped>
.alerta-box {
  text-align: left;
  margin-bottom: 1rem;
  box-shadow: 0 6px 18px rgba(74, 34, 48, 0.08);
}

.alerta-erro {
  background-color: #fff5f6;
  border: 1px solid #f5c2c7;
  border-left: 6px solid #dc3545;
  border-radius: 10px;
  overflow: hidden;
  color: #842029;
}

.alerta-erro-cabecalho {
  background-color: #f8d7da;
  padding: 0.65rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.alerta-tag-erro {
  background-color: #dc3545;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
}

.alerta-erro-corpo {
  padding: 0.8rem 1rem;
  font-size: 0.94rem;
}

.alerta-alerta {
  background-color: #fffbeb;
  border: 2px dashed #f59e0b;
  border-radius: 14px;
  padding: 0.9rem 1rem;
  color: #78350f;
}

.alerta-aviso-grid {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.alerta-aviso-icone {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: #fef3c7;
  color: #d97706;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  flex-shrink: 0;
}

.alerta-aviso-titulo {
  color: #92400e;
  font-size: 0.98rem;
}

.alerta-info {
  background: linear-gradient(135deg, #eef9ff 0%, #f0fdf9 100%);
  border: 1px solid #bae6fd;
  border-radius: 20px;
  padding: 0.75rem 1.1rem;
  color: #0c4a6e;
  font-size: 0.92rem;
}

.alerta-info-conteudo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.alerta-info-pill {
  background-color: #0284c7;
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  white-space: nowrap;
}

.alerta-sucesso {
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  border-top: 4px solid #10b981;
  border-radius: 12px;
  padding: 0.85rem 1rem;
  color: #065f46;
}

.alerta-sucesso-conteudo {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
}

.alerta-sucesso-icone {
  color: #10b981;
  font-size: 1.35rem;
  line-height: 1;
  margin-top: 2px;
}

.alerta-sucesso-titulo {
  color: #064e3b;
}

.alerta-lista {
  padding-left: 1.2rem;
}

.alerta-fade-enter-active,
.alerta-fade-leave-active {
  transition: all 0.25s ease;
}

.alerta-fade-enter-from,
.alerta-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
