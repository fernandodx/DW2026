<template>
  <div class="alert-area">
    <div
      v-for="a in ui.alertas"
      :key="a.id"
      class="alerta"
      :class="'alerta-' + a.tipo"
      role="alert"
    >
      <i :class="'bi ' + config[a.tipo].icone"></i>
      <div class="flex-grow-1 text-start">
        <strong>{{ config[a.tipo].titulo }}</strong>
        <div>{{ a.mensagem }}</div>
      </div>
      <button class="btn-close" @click="fechar(a.id)" aria-label="Fechar" />
    </div>
  </div>
</template>

<script>
import { ui, fechar } from "@/services/ui";

export default {
  name: "AlertComponent",
  data() {
    return {
      ui,
      config: {
        erro: { icone: "bi-x-octagon-fill", titulo: "Erro" },
        alerta: { icone: "bi-exclamation-triangle-fill", titulo: "Atenção" },
        info: { icone: "bi-info-circle-fill", titulo: "Informação" },
        sucesso: { icone: "bi-check-circle-fill", titulo: "Tudo certo" },
      },
    };
  },
  methods: { fechar },
};
</script>

<style scoped>
.alert-area {
  position: fixed;
  top: 76px;
  right: 16px;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: min(360px, calc(100vw - 32px));
}
.alerta {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border-left: 6px solid;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  font-size: 0.92rem;
}
.alerta > i {
  font-size: 1.4rem;
}
.alerta-erro {
  background: #fdecea;
  border-color: #b3261e;
  color: #7a1712;
}
.alerta-alerta {
  background: #fff4d6;
  border-color: #c8963e;
  color: #6b4b0a;
}
.alerta-info {
  background: #e6f0f7;
  border-color: #2b6f94;
  color: #1c4a63;
}
.alerta-sucesso {
  background: #e5f3e8;
  border-color: #2f7d46;
  color: #1d5230;
}
</style>
