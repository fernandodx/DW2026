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
            <select class="form-selec form-select-sm">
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
          <td>{{ pedido.id }}</td>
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
  },
  mounted() {
    this.consultarPedidos();
    this.consultarStatus();
  },
};
</script>
