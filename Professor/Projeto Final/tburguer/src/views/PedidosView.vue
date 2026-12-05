<template>
  <div>
    <h1>Pedidos</h1>
    <table class="table table-hover align-middle">
      <thead class="table-dark">
        <tr>
          <th>#</th>
          <th>Cliente</th>
          <th>Burguer</th>
          <th>Ponto</th>
          <th>Adicionais</th>
          <th>Status</th>
          <th>Ação</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
          <td>{{ pedido.id }}</td>
          <td>{{ pedido.nome }}</td>
          <td>{{ pedido.burguer.nome }}</td>
          <td>{{ pedido.ponto.descricao }}</td>
          <td>
            <span
              v-for="(complemento, index) in pedido.complemento"
              :key="index"
              class="badge bg-light text-dark border me-1"
              >{{ complemento.nome }}</span
            >
            <span
              v-for="(bebida, index) in pedido.bebidas"
              :key="index"
              class="badge bg-info text-dark border me-1"
              >{{ bebida.nome }}</span
            >
          </td>
          <td>
            <select
              class="form-selec form-select-sm"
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
            >
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "PedidosView",
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
    };
  },
  methods: {
    async consultarPedidos() {
      const response = await fetch("http://localhost:3000/pedidos");
      this.listaPedidosRealizados = await response.json();
    },
    async consultarStatus() {
      const response = await fetch("http://localhost:3000/status_pedido");
      this.listaStatusPedido = await response.json();
    },
    async deletar(id) {
      const response = await fetch(`http://localhost:3000/pedidos/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        console.log("Pedido deletado");
      }
    },
    async atualizarStatus(event, id) {
      const response = await fetch(`http://localhost:3000/pedidos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statusId: Number(event.target.value) }),
      });
      if (response.ok) {
        console.log("Status alterado com sucesso!");
      }
    },
  },
  mounted() {
    this.consultarPedidos();
    this.consultarStatus();
  },
};
</script>
