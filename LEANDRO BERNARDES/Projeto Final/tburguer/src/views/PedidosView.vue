<template>
  <div>
    <h1 class="h3 mb-4">Pedidos da Sorveteria</h1>

    <alerta-component
      :mensagem="alerta.mensagem"
      :tipo="alerta.tipo"
      @fechar="limparAlerta"
    />

    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Carregando pedidos...</span>
      </div>
      <p class="text-muted mt-2 mb-0">Carregando pedidos...</p>
    </div>

    <div v-else-if="listaPedidosRealizados.length === 0" class="alert alert-info">
      Nenhum pedido encontrado no momento.
    </div>

    <div v-else class="table-responsive">
      <table class="table table-hover align-middle">
        <thead class="table-primary">
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Gelato</th>
            <th>Recipiente</th>
            <th>Adicionais e Bebidas</th>
            <th>Status</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
            <td>{{ pedido.id }}</td>
            <td>{{ pedido.nome }}</td>
            <td>{{ pedido.burguer?.nome }}</td>
            <td>{{ pedido.ponto?.descricao }}</td>
            <td>
              <span
                v-for="(complemento, index) in pedido.complemento"
                :key="`comp-${index}`"
                class="badge bg-light text-dark border me-1 mb-1"
                >{{ complemento.nome }}</span
              >
              <span
                v-for="(bebida, index) in pedido.bebidas"
                :key="`beb-${index}`"
                class="badge bg-info text-dark border me-1 mb-1"
                >{{ bebida.nome }}</span
              >
            </td>
            <td>
              <select
                class="form-select form-select-sm"
                :disabled="idEmAtualizacao === pedido.id"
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
                :disabled="idEmExclusao === pedido.id"
                title="Excluir pedido"
              >
                <span
                  v-if="idEmExclusao === pedido.id"
                  class="spinner-border spinner-border-sm"
                  role="status"
                  aria-hidden="true"
                ></span>
                <i v-else class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "PedidosView",
  components: {
    AlertaComponent,
  },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      carregando: false,
      idEmAtualizacao: null,
      idEmExclusao: null,
      alerta: {
        mensagem: "",
        tipo: "info",
      },
    };
  },
  methods: {
    mostrarAlerta(mensagem, tipo = "info") {
      this.alerta = { mensagem, tipo };
    },
    limparAlerta() {
      this.alerta = { mensagem: "", tipo: "info" };
    },
    async consultarPedidos() {
      const response = await fetch("http://localhost:3000/pedidos");
      if (!response.ok) {
        throw new Error("Erro ao carregar pedidos.");
      }
      this.listaPedidosRealizados = await response.json();
    },
    async consultarStatus() {
      const response = await fetch("http://localhost:3000/status_pedido");
      if (!response.ok) {
        throw new Error("Erro ao carregar status.");
      }
      this.listaStatusPedido = await response.json();
    },
    async carregarDados() {
      this.carregando = true;
      this.limparAlerta();
      try {
        await Promise.all([this.consultarPedidos(), this.consultarStatus()]);
      } catch (error) {
        this.mostrarAlerta(
          "Não foi possível carregar os pedidos. Verifique se o servidor está rodando.",
          "danger"
        );
      } finally {
        this.carregando = false;
      }
    },
    async deletar(id) {
      this.idEmExclusao = id;
      this.limparAlerta();
      try {
        const response = await fetch(`http://localhost:3000/pedidos/${id}`, {
          method: "DELETE",
        });
        if (!response.ok) {
          throw new Error("Erro ao excluir pedido.");
        }
        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (pedido) => pedido.id !== id
        );
        this.mostrarAlerta(`Pedido #${id} excluído com sucesso!`, "success");
      } catch (error) {
        this.mostrarAlerta(
          `Não foi possível excluir o pedido #${id}. Tente novamente.`,
          "danger"
        );
      } finally {
        this.idEmExclusao = null;
      }
    },
    async atualizarStatus(event, id) {
      const novoStatusId = Number(event.target.value);
      this.idEmAtualizacao = id;
      this.limparAlerta();
      try {
        const response = await fetch(`http://localhost:3000/pedidos/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId: novoStatusId }),
        });
        if (!response.ok) {
          throw new Error("Erro ao atualizar status.");
        }
        const pedidoAlvo = this.listaPedidosRealizados.find((p) => p.id === id);
        if (pedidoAlvo) {
          pedidoAlvo.statusId = novoStatusId;
        }
        const statusObj = this.listaStatusPedido.find(
          (s) => s.id === novoStatusId
        );
        const nomeStatus = statusObj ? statusObj.descricao : novoStatusId;
        this.mostrarAlerta(
          `Status do pedido #${id} atualizado para "${nomeStatus}".`,
          "success"
        );
      } catch (error) {
        this.mostrarAlerta(
          `Não foi possível atualizar o status do pedido #${id}.`,
          "danger"
        );
      } finally {
        this.idEmAtualizacao = null;
      }
    },
  },
  mounted() {
    this.carregarDados();
  },
};
</script>