<template>
  <div>
    <h1 class="h3 mb-3">Pedidos</h1>
    <alerta-component v-bind="alertaCriacao" />
    <alerta-component v-bind="alerta" />
    <carregamento-component v-if="carregando" mensagem="Carregando pedidos..." />
    <div v-else-if="listaPedidosRealizados.length" class="table-responsive">
      <table class="table table-hover align-middle">
        <thead class="table-dark">
          <tr>
            <th scope="col">#</th>
            <th scope="col">Cliente</th>
            <th scope="col">Cookie</th>
            <th scope="col">Tamanho</th>
            <th scope="col">Quantidade</th>
            <th scope="col">Total</th>
            <th scope="col">Status</th>
            <th scope="col">Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
            <td>{{ pedido.id }}</td>
            <td>{{ pedido.nome }}</td>
            <td>{{ pedido.cookie?.nome || "—" }}</td>
            <td>{{ pedido.tamanho?.descricao || "—" }}</td>
            <td>{{ pedido.quantidade ?? "—" }}</td>
            <td>{{ pedido.totalCentavos == null ? "—" : formatarValor(pedido.totalCentavos) }}</td>
            <td>
              <select
                class="form-select form-select-sm"
                :value="pedido.statusId"
                :aria-label="'Status do pedido ' + pedido.id"
                :disabled="pedidoEmAlteracao !== null"
                @change="atualizarStatus($event, pedido)"
              >
                <option v-for="status in listaStatusPedido" :key="status.id" :value="status.id">
                  {{ status.descricao }}
                </option>
              </select>
            </td>
            <td>
              <button
                type="button"
                class="btn btn-outline-danger btn-sm"
                :aria-label="'Excluir pedido ' + pedido.id"
                :disabled="pedidoEmAlteracao !== null"
                @click="deletar(pedido.id)"
              >
                <i class="bi bi-trash" aria-hidden="true"></i>
              </button>
              <span v-if="pedidoEmAlteracao === pedido.id" class="spinner-border spinner-border-sm ms-2" role="status">
                <span class="visually-hidden">Processando pedido...</span>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";
import CarregamentoComponent from "@/components/CarregamentoComponent.vue";
import formatarValor from "@/formatarValor";

export default {
  name: "PedidosView",
  components: { AlertaComponent, CarregamentoComponent },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      carregando: true,
      pedidoEmAlteracao: null,
      alerta: {},
      alertaCriacao: {},
    };
  },
  methods: {
    formatarValor,
    async consultarPedidos() {
      try {
        const [respostaPedidos, respostaStatus] = await Promise.all([
          fetch(`${this.$apiUrl}/pedidos`),
          fetch(`${this.$apiUrl}/status_pedido`),
        ]);
        if (!respostaPedidos.ok || !respostaStatus.ok) {
          throw new Error("Falha ao consultar pedidos.");
        }
        [this.listaPedidosRealizados, this.listaStatusPedido] = await Promise.all([
          respostaPedidos.json(),
          respostaStatus.json(),
        ]);
        if (!this.listaPedidosRealizados.length) {
          this.alerta = { tipo: "informacao", mensagem: "Nenhum pedido cadastrado." };
        }
      } catch {
        this.alerta = { tipo: "erro", mensagem: "Não foi possível carregar os pedidos." };
      } finally {
        this.carregando = false;
      }
    },
    async deletar(id) {
      if (this.pedidoEmAlteracao !== null) return;

      this.pedidoEmAlteracao = id;
      this.alertaCriacao = {};
      this.alerta = {};

      try {
        const resposta = await fetch(`${this.$apiUrl}/pedidos/${id}`, {
          method: "DELETE",
        });
        if (!resposta.ok) throw new Error("Falha ao excluir pedido.");

        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (pedido) => pedido.id !== id
        );
        this.alerta = { tipo: "sucesso", mensagem: "Pedido excluído com sucesso." };
      } catch {
        this.alerta = { tipo: "erro", mensagem: "Não foi possível excluir o pedido." };
      } finally {
        this.pedidoEmAlteracao = null;
      }
    },
    async atualizarStatus(event, pedido) {
      const campoStatus = event.target;
      const statusId = Number(campoStatus.value);
      if (this.pedidoEmAlteracao !== null) {
        campoStatus.value = pedido.statusId;
        return;
      }

      this.pedidoEmAlteracao = pedido.id;
      this.alertaCriacao = {};
      this.alerta = {};

      try {
        const resposta = await fetch(`${this.$apiUrl}/pedidos/${pedido.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId }),
        });
        if (!resposta.ok) throw new Error("Falha ao alterar status.");

        pedido.statusId = statusId;
        this.alerta = { tipo: "sucesso", mensagem: "Status alterado com sucesso." };
      } catch {
        campoStatus.value = pedido.statusId;
        this.alerta = { tipo: "erro", mensagem: "Não foi possível alterar o status do pedido." };
      } finally {
        this.pedidoEmAlteracao = null;
      }
    },
  },
  mounted() {
    if (window.history.state?.pedidoCriado) {
      this.alertaCriacao = { tipo: "sucesso", mensagem: "Pedido criado com sucesso." };
      window.history.replaceState({ ...window.history.state, pedidoCriado: false }, "");
    }
    this.consultarPedidos();
  },
};
</script>
