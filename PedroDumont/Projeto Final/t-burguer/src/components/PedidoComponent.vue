<template>
  <div class="mx-auto" style="max-width: 700px">
    <div class="card">
      <img
        :src="car ? car.foto : '/img/banner.jpeg'"
        class="card-img-top"
        style="height: 200px; object-fit: cover"
      />
      <div class="card-body">
        <h2 class="card-title h4">
          {{ car ? car.nome : "---" }}
        </h2>
        <div v-if="carregandoOpcoes" class="text-center py-4">
          <div class="spinner-border text-warning" role="status">
            <span class="visually-hidden">Carregando...</span>
          </div>
        </div>
        <form v-else @submit.prevent="confirmarPedido">
          <div class="mb-3">
            <label class="form-label fw-bold">Nome Cliente</label>
            <input
              v-model="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Seu Nome"
              required
            />
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Tipo de Motor</label>
            <select v-model="tipoMotorSelecionado" class="form-select" required>
              <option value="" selected>Selecione</option>
              <option
                v-for="motor in tiposmotor"
                :key="motor.id"
                :value="motor"
              >
                {{ motor.descricao }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Tipo de Câmbio</label>
            <select v-model="tipoCambioSelecionado" class="form-select" required>
              <option value="" selected>Selecione</option>
              <option
                v-for="cambio in tiposcambio"
                :key="cambio.id"
                :value="cambio"
              >
                {{ cambio.descricao }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Opcionais</label>
            <input
              v-model="opcionais"
              type="text"
              class="form-control"
              placeholder="Ex: bodykit, rodas esportivas, escape esportivo"
            />
          </div>
          <button type="submit" class="btn btn-warning fw-bold w-100">
            Confirmar Pedido
          </button>
        </form>
      </div>
    </div>

    <div v-if="mostrarPopup" class="popup-backdrop" @click.self="fecharPopup">
      <div class="popup-card card shadow">
        <div class="card-body text-center p-4">
          <i class="bi bi-check-circle-fill text-success fs-1"></i>
          <h3 class="h5 fw-bold mt-3">Pedido criado com sucesso!</h3>
          <p class="text-muted mb-4">
            Seu {{ car ? car.nome : "carro" }} está sendo preparado.
          </p>
          <button class="btn btn-warning fw-bold w-100" @click="fecharPopup">
            Fechar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { API_URL } from "@/config/api";

export default {
  name: "PedidoComponent",
  props: {
    car: { type: Object, default: null },
  },
  data() {
    return {
      tiposmotor: [],
      tiposcambio: [],
      tipoMotorSelecionado: "",
      tipoCambioSelecionado: "",
      nomeCliente: "",
      opcionais: "",
      carregandoOpcoes: false,
      mostrarPopup: false,
    };
  },
  methods: {
    async getTiposMotor() {
      const response = await fetch(`${API_URL}/tipos_motor`);
      this.tiposmotor = await response.json();
    },
    async getTiposCambio() {
      const response = await fetch(`${API_URL}/tipos_cambio`);
      this.tiposcambio = await response.json();
    },
    async confirmarPedido() {
      await fetch(`${API_URL}/pedidos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: this.nomeCliente,
          car: this.car,
          tipoMotor: this.tipoMotorSelecionado,
          tipoCambio: this.tipoCambioSelecionado,
          opcionais: this.opcionais,
        }),
      });
      this.mostrarPopup = true;
    },
    fecharPopup() {
      this.mostrarPopup = false;
    },
  },
  async mounted() {
    this.carregandoOpcoes = true;
    try {
      await Promise.all([this.getTiposMotor(), this.getTiposCambio()]);
    } finally {
      this.carregandoOpcoes = false;
    }
  },
};
</script>

<style scoped>
.popup-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
}

.popup-card {
  width: 90%;
  max-width: 360px;
  border-top: 4px solid var(--jdm-accent, #e2231a);
}
</style>
