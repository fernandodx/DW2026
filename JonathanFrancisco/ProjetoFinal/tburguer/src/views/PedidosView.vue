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
        <tr></tr>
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
    };
  },
  methods: {
    async consultarPedidos() {
      const response = await fetch("http://localhost:3000/pedidos");
      this.listaPedidosRealizados = await response.json();
    },
  },
};
</script>
