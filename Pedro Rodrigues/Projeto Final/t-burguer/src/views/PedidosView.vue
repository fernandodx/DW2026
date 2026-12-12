<template>
  <div>
    <h1 class="h3 mb-4">Pedidos</h1>
    <alerta-component
      :mensagem="mensagemAlerta"
      :tipo="tipoAlerta"
      @fechar="mensagemAlerta = ''"
    />
    <div class="table-responsive">
      <table class="table table-hover align-middle bg-white">
        <thead class="table-dark">
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Camisa</th>
            <th>Tamanho</th>
            <th>Personalização</th>
            <th>Adicionais</th>
            <th>Valor total</th>
            <th>Status</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="carregando">
            <td colspan="9" class="text-center text-muted py-4">
              <span
                class="spinner-border spinner-border-sm text-success me-2"
                role="status"
              ></span>
              Carregando pedidos...
            </td>
          </tr>
          <tr v-else-if="listaPedidosRealizados.length === 0">
            <td colspan="9" class="text-center text-muted">
              Nenhum pedido realizado.
            </td>
          </tr>
          <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
            <td>{{ pedido.id }}</td>
            <td>{{ pedido.nome }}</td>
            <td>
              {{ pedido.camisa ? pedido.camisa.nome : "-" }}
              <span
                v-if="pedido.camisa && pedido.camisa.eh_limitada"
                class="badge bg-warning text-dark"
                >Limitada</span
              >
            </td>
            <td>{{ pedido.tamanho ? pedido.tamanho.descricao : "-" }}</td>
            <td>
              <span v-if="pedido.estampa"
                >{{ pedido.estampa.nome }} {{ pedido.estampa.numero }}</span
              >
              <span v-else class="text-muted small">Sem personalização</span>
            </td>
            <td>
              <span
                v-for="(item, index) in pedido.personalizacoes"
                :key="'p' + index"
                class="badge bg-light text-dark border me-1"
                >{{ item.nome }}</span
              >
              <span
                v-for="(acessorio, index) in pedido.acessorios"
                :key="'a' + index"
                class="badge bg-info text-dark border me-1"
                >{{ acessorio.nome }}</span
              >
            </td>
            <td class="text-nowrap">{{ formatarPreco(pedido.valorTotal) }}</td>
            <td>
              <select
                class="form-select form-select-sm"
                :disabled="pedidoProcessando !== null"
                @change="atualizarStatus($event, pedido)"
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
                title="Excluir pedido"
                :disabled="pedidoProcessando !== null"
              >
                <span
                  v-if="pedidoProcessando === pedido.id"
                  class="spinner-border spinner-border-sm"
                  role="status"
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
  components: { AlertaComponent },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      carregando: false,
      // id do pedido que está sendo alterado ou excluído (null = nenhum)
      pedidoProcessando: null,
      mensagemAlerta: "",
      tipoAlerta: "info",
    };
  },
  methods: {
    mostrarAlerta(tipo, mensagem) {
      this.tipoAlerta = tipo;
      this.mensagemAlerta = mensagem;
    },
    async consultarPedidos() {
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`);
        if (!response.ok) {
          this.mostrarAlerta(
            "danger",
            `Não foi possível carregar os pedidos (código ${response.status}).`
          );
          return;
        }
        this.listaPedidosRealizados = await response.json();
      } catch (erro) {
        console.error(erro);
        this.mostrarAlerta(
          "danger",
          "Erro de comunicação com a API. Verifique se o servidor está em execução."
        );
      }
    },
    async consultarStatus() {
      try {
        const response = await fetch(`${this.$apiUrl}/status_pedido`);
        if (!response.ok) {
          this.mostrarAlerta(
            "danger",
            `Não foi possível carregar os status (código ${response.status}).`
          );
          return;
        }
        this.listaStatusPedido = await response.json();
      } catch (erro) {
        console.error(erro);
        this.mostrarAlerta(
          "danger",
          "Erro de comunicação com a API. Verifique se o servidor está em execução."
        );
      }
    },
    async deletar(id) {
      if (this.pedidoProcessando !== null) {
        return;
      }
      if (!confirm(`Deseja excluir o pedido nº ${id}?`)) {
        return;
      }
      this.pedidoProcessando = id;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${id}`, {
          method: "DELETE",
        });
        if (!response.ok) {
          this.mostrarAlerta(
            "danger",
            `Não foi possível excluir o pedido nº ${id} (código ${response.status}).`
          );
          return;
        }
        // Remove o pedido da tabela sem precisar recarregar a página
        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (pedido) => pedido.id !== id
        );
        this.mostrarAlerta("success", `Pedido nº ${id} excluído com sucesso.`);
      } catch (erro) {
        console.error(erro);
        this.mostrarAlerta(
          "danger",
          `Erro de comunicação com a API. O pedido nº ${id} não foi excluído.`
        );
      } finally {
        this.pedidoProcessando = null;
      }
    },
    async atualizarStatus(event, pedido) {
      const novoStatus = Number(event.target.value);
      if (this.pedidoProcessando !== null) {
        event.target.value = pedido.statusId;
        return;
      }
      this.pedidoProcessando = pedido.id;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${pedido.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId: novoStatus }),
        });
        if (!response.ok) {
          // Volta o select para o status que continua salvo
          event.target.value = pedido.statusId;
          this.mostrarAlerta(
            "danger",
            `Não foi possível alterar o status do pedido nº ${pedido.id} (código ${response.status}).`
          );
          return;
        }
        pedido.statusId = novoStatus;
        const status = this.listaStatusPedido.find(
          (item) => item.id === novoStatus
        );
        this.mostrarAlerta(
          "success",
          `Status do pedido nº ${pedido.id} alterado para "${status.descricao}".`
        );
      } catch (erro) {
        console.error(erro);
        event.target.value = pedido.statusId;
        this.mostrarAlerta(
          "danger",
          `Erro de comunicação com a API. O status do pedido nº ${pedido.id} não foi alterado.`
        );
      } finally {
        this.pedidoProcessando = null;
      }
    },
    formatarPreco(valor) {
      if (typeof valor !== "number") {
        return "-";
      }
      return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
  },
  async mounted() {
    // Mensagem deixada pela página de personalização após criar o pedido.
    // É apagada logo em seguida para não reaparecer ao atualizar a página.
    const mensagemPedido = sessionStorage.getItem("mensagemPedido");
    if (mensagemPedido) {
      sessionStorage.removeItem("mensagemPedido");
      this.mostrarAlerta("success", mensagemPedido);
    }

    this.carregando = true;
    await Promise.all([this.consultarPedidos(), this.consultarStatus()]);
    this.carregando = false;
  },
};
</script>
