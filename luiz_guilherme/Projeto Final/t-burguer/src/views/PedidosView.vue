<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 fw-bold mb-0">
        <i class="bi bi-receipt-cutoff text-danger me-2"></i>Gerenciar Pedidos
      </h1>
      <router-link to="/" class="btn btn-danger btn-sm fw-bold">
        <i class="bi bi-plus-lg me-1"></i>Novo Pedido
      </router-link>
    </div>

    <!-- Alerta Dinâmico -->
    <div
      v-if="mensagemAlerta"
      :class="`alert alert-${tipoAlerta} alert-dismissible fade show`"
      role="alert"
    >
      {{ mensagemAlerta }}
      <button
        type="button"
        class="btn-close"
        @click="mensagemAlerta = ''"
      ></button>
    </div>

    <!-- Loading -->
    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-danger" role="status"></div>
      <p class="text-muted mt-2">Carregando pedidos...</p>
    </div>

    <!-- Lista Vazia -->
    <div
      v-else-if="listaPedidosRealizados.length === 0"
      class="alert alert-info text-center py-4"
    >
      Nenhum pedido registrado até o momento.
    </div>

    <!-- Tabela de Pedidos -->
    <div v-else class="table-responsive shadow-sm rounded">
      <table class="table table-hover align-middle bg-white mb-0">
        <thead class="table-dark">
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Pizza</th>
            <th>Massa / Tamanho</th>
            <th>Adicionais</th>
            <th>Total</th>
            <th>Status</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
            <td class="fw-bold">{{ pedido.id }}</td>
            <td>{{ pedido.nome }}</td>
            <td class="fw-semibold">{{ pedido.pizza?.nome }}</td>
            <td>{{ pedido.massa?.descricao }}</td>
            <td>
              <span
                v-for="(complemento, index) in pedido.complemento"
                :key="`c-${index}`"
                class="badge bg-warning text-dark me-1 mb-1"
              >
                {{ complemento.nome }}
              </span>
              <span
                v-for="(bebida, index) in pedido.bebidas"
                :key="`b-${index}`"
                class="badge bg-info text-dark me-1 mb-1"
              >
                {{ bebida.nome }}
              </span>
              <span
                v-if="
                  (!pedido.complemento || !pedido.complemento.length) &&
                  (!pedido.bebidas || !pedido.bebidas.length)
                "
                class="text-muted small"
              >
                Sem adicionais
              </span>
            </td>
            <td class="fw-bold text-success">
              R$ {{ formatarPreco(pedido.valorTotal || pedido.pizza?.valor || 0) }}
            </td>
            <td>
              <select
                class="form-select form-select-sm"
                @change="atualizarStatus($event, pedido.id)"
              >
                <option
                  v-for="status in listaStatusPedido"
                  :key="status.id"
                  :value="status.id"
                  :selected="status.id == pedido.statusId"
                >
                  {{ status.descricao }}
                </option>
              </select>
            </td>
            <td>
              <button
                @click="deletar(pedido.id)"
                class="btn btn-outline-danger btn-sm"
                title="Cancelar pedido"
              >
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "PedidosView",
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      carregando: true,
      mensagemAlerta: "",
      tipoAlerta: "success",
    };
  },
  methods: {
    formatarPreco(valor) {
      return Number(valor).toFixed(2).replace(".", ",");
    },
    exibirAlerta(mensagem, tipo = "success") {
      this.mensagemAlerta = mensagem;
      this.tipoAlerta = tipo;
    },
    async consultarPedidos() {
      const response = await fetch(`${this.$apiUrl}/pedidos`);
      this.listaPedidosRealizados = await response.json();
    },
    async consultarStatus() {
      const response = await fetch(`${this.$apiUrl}/status_pedido`);
      this.listaStatusPedido = await response.json();
    },
    async deletar(id) {
      const response = await fetch(`${this.$apiUrl}/pedidos/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (pedido) => pedido.id !== id
        );
        this.exibirAlerta(`Pedido #${id} removido com sucesso!`, "warning");
      }
    },
    async atualizarStatus(event, id) {
      const response = await fetch(`${this.$apiUrl}/pedidos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statusId: Number(event.target.value) }),
      });
      if (response.ok) {
        this.exibirAlerta(`Status do pedido #${id} atualizado!`, "success");
      }
    },
  },
  async mounted() {
    try {
      await Promise.all([this.consultarPedidos(), this.consultarStatus()]);
    } finally {
      this.carregando = false;
    }
  },
};
</script>