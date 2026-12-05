<template>
  <div class="container py-4">
    <h1 class="h3 mb-4">Meus Pedidos</h1>

    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-warning" role="status">
        <span class="visually-hidden">Carregando...</span>
      </div>
    </div>

    <p v-else-if="pedidos.length === 0" class="text-muted">
      Você ainda não fez nenhum pedido.
    </p>

    <div v-else class="row row-cols-1 row-cols-md-2 g-4">
      <div v-for="pedido in pedidos" :key="pedido._id" class="col">
        <div class="card h-100">
          <div class="row g-0">
            <div class="col-4">
              <img
                :src="pedido.car ? pedido.car.foto : '/img/banner.png'"
                class="img-fluid rounded-start h-100"
                style="object-fit: cover"
              />
            </div>
            <div class="col-8">
              <div class="card-body position-relative">
                <button
                  class="btn btn-sm position-absolute top-0 end-0 m-2 p-1"
                  title="Excluir pedido"
                  @click="excluirPedido(pedido._id)"
                >
                  <img
                    src="/img/icone_lixeira.png"
                    alt="Excluir"
                    width="20"
                    height="20"
                  />
                </button>
                <h2 class="h5 card-title mb-1 pe-4">
                  {{ pedido.car ? pedido.car.nome : "---" }}
                </h2>
                <p class="card-text small text-muted mb-1">
                  Cliente: {{ pedido.nome }}
                </p>
                <p class="card-text small mb-1">
                  Motor: {{ pedido.tipoMotor ? pedido.tipoMotor.descricao : "-" }}
                </p>
                <p class="card-text small mb-1">
                  Câmbio:
                  {{ pedido.tipoCambio ? pedido.tipoCambio.descricao : "-" }}
                </p>
                <p v-if="pedido.opcionais" class="card-text small mb-0">
                  Opcionais: {{ pedido.opcionais }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="mostrarPopup" class="popup-backdrop" @click.self="fecharPopup">
      <div class="popup-card card shadow">
        <div class="card-body text-center p-4">
          <i class="bi bi-trash-fill text-danger fs-1"></i>
          <h3 class="h5 fw-bold mt-3">Pedido excluído!</h3>
          <p class="text-muted mb-4">O pedido foi removido com sucesso.</p>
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
  name: "PedidosView",
  data() {
    return {
      pedidos: [],
      carregando: false,
      mostrarPopup: false,
    };
  },
  methods: {
    async consultarPedidos() {
      this.carregando = true;
      try {
        const response = await fetch(`${API_URL}/pedidos`);
        this.pedidos = await response.json();
      } finally {
        this.carregando = false;
      }
    },
    async excluirPedido(id) {
      await fetch(`${API_URL}/pedidos/${id}`, {
        method: "DELETE",
      });
      this.pedidos = this.pedidos.filter((pedido) => pedido._id !== id);
      this.mostrarPopup = true;
    },
    fecharPopup() {
      this.mostrarPopup = false;
    },
  },
  mounted() {
    this.consultarPedidos();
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
