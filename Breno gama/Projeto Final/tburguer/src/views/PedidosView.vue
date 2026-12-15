<template>
  <div>
    <div
      class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-4"
    >
      <div>
        <h2 class="h3 fw-bold mb-1">Pedidos da Gelateria</h2>
        <p class="text-muted small mb-0">
          Gerencie o andamento dos pedidos realizados pelos clientes.
        </p>
      </div>
      <div class="d-flex gap-2">
        <button
          type="button"
          class="btn btn-outline-secondary btn-sm"
          :disabled="carregando"
          @click="carregarDados"
        >
          <i class="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>
          Atualizar
        </button>
        <router-link to="/" class="btn btn-sm tgelato-btn-novo">
          <i class="bi bi-plus-circle me-1" aria-hidden="true"></i>
          Novo Pedido
        </router-link>
      </div>
    </div>

    <loading-component
      v-if="carregando"
      message="Carregando lista de pedidos e status..."
    />

    <div v-else-if="erroCarregamento" class="my-3">
      <alert-message-component
        type="error"
        title="Erro ao carregar pedidos"
        :message="erroCarregamento"
        :dismissible="false"
      />
      <button
        type="button"
        class="btn btn-sm tgelato-btn-novo mt-3"
        @click="carregarDados"
      >
        <i class="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>
        Tentar novamente
      </button>
    </div>

    <div v-else-if="!listaPedidosRealizados.length" class="my-3">
      <alert-message-component
        type="info"
        title="Nenhum pedido registrado"
        message="Ainda não há pedidos cadastrados. Acesse o cardápio para montar o primeiro gelato!"
        :dismissible="false"
      />
    </div>

    <div v-else class="table-responsive tgelato-table-wrapper">
      <table class="table table-hover align-middle mb-0">
        <thead class="tgelato-thead">
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Gelato</th>
            <th>Recipiente</th>
            <th>Coberturas &amp; Bebidas</th>
            <th>Total</th>
            <th>Status</th>
            <th class="text-center">Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
            <td class="fw-semibold">{{ pedido.id }}</td>
            <td>
              <div class="fw-semibold">{{ pedido.nome }}</div>
              <small v-if="pedido.observacoes" class="text-muted d-block">
                Obs.: {{ pedido.observacoes }}
              </small>
            </td>
            <td>
              <div class="fw-semibold">
                {{ pedido.gelato ? pedido.gelato.nome : "---" }}
              </div>
              <span
                v-if="pedido.gelato && pedido.gelato.limitado"
                class="badge tgelato-badge-limitado"
              >
                <i class="bi bi-stars me-1" aria-hidden="true"></i>
                Limitado
              </span>
            </td>
            <td>
              {{ pedido.recipiente ? pedido.recipiente.descricao : "---" }}
            </td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <span
                  v-for="(cobertura, index) in pedido.coberturas || []"
                  :key="`cob-${index}`"
                  class="badge bg-light text-dark border"
                >
                  {{ cobertura.nome }}
                </span>
                <span
                  v-for="(bebida, index) in pedido.bebidas || []"
                  :key="`beb-${index}`"
                  class="badge tgelato-badge-bebida"
                >
                  {{ bebida.nome }}
                </span>
                <span
                  v-if="
                    !(pedido.coberturas && pedido.coberturas.length) &&
                    !(pedido.bebidas && pedido.bebidas.length)
                  "
                  class="text-muted small"
                >
                  Sem adicionais
                </span>
              </div>
            </td>
            <td class="fw-semibold text-success text-nowrap">
              R$ {{ formatarValor(calcularTotalPedido(pedido)) }}
            </td>
            <td style="min-width: 190px">
              <select
                class="form-select form-select-sm"
                :value="pedido.statusId"
                :disabled="processandoId === pedido.id"
                aria-label="Status do pedido"
                @change="atualizarStatus($event, pedido)"
              >
                <option
                  v-for="status in listaStatusPedido"
                  :key="status.id"
                  :value="status.id"
                >
                  {{ status.descricao }}
                </option>
              </select>
            </td>
            <td class="text-center">
              <button
                type="button"
                @click="deletar(pedido.id)"
                class="btn btn-outline-danger btn-sm"
                :disabled="processandoId === pedido.id"
                title="Excluir pedido"
                aria-label="Excluir pedido"
              >
                <span
                  v-if="processandoId === pedido.id"
                  class="spinner-border spinner-border-sm"
                  aria-hidden="true"
                ></span>
                <i v-else class="bi bi-trash" aria-hidden="true"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import AlertMessageComponent from "@/components/AlertMessageComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { showAlert } from "@/services/alertStore";
import { apiService } from "@/services/api";

export default {
  name: "PedidosView",
  components: {
    AlertMessageComponent,
    LoadingComponent,
  },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      carregando: false,
      erroCarregamento: "",
      processandoId: null,
    };
  },
  methods: {
    formatarValor(valor) {
      return Number(valor || 0)
        .toFixed(2)
        .replace(".", ",");
    },
    calcularTotalPedido(pedido) {
      if (typeof pedido.valorTotal === "number") {
        return pedido.valorTotal;
      }
      const base = Number(pedido.gelato?.valor || 0);
      const recipiente = Number(pedido.recipiente?.adicional || 0);
      const coberturas = (pedido.coberturas || []).reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      const bebidas = (pedido.bebidas || []).reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      return base + recipiente + coberturas + bebidas;
    },
    async carregarDados() {
      this.carregando = true;
      this.erroCarregamento = "";
      try {
        const [pedidos, status] = await Promise.all([
          apiService.getPedidos(),
          apiService.getStatusPedido(),
        ]);
        this.listaPedidosRealizados = Array.isArray(pedidos) ? pedidos : [];
        this.listaStatusPedido = Array.isArray(status) ? status : [];
      } catch (error) {
        this.erroCarregamento =
          error.message || "Não foi possível carregar os pedidos.";
        showAlert({
          type: "error",
          title: "Falha na consulta",
          message: this.erroCarregamento,
        });
      } finally {
        this.carregando = false;
      }
    },
    async deletar(id) {
      this.processandoId = id;
      try {
        await apiService.deletarPedido(id);
        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (pedido) => pedido.id !== id
        );
        showAlert({
          type: "success",
          title: "Pedido excluído",
          message: "Pedido excluído com sucesso!",
        });
      } catch (error) {
        showAlert({
          type: "error",
          title: "Erro ao excluir pedido",
          message:
            error.message || "Não foi possível realizar a exclusão do pedido.",
        });
      } finally {
        this.processandoId = null;
      }
    },
    async atualizarStatus(event, pedido) {
      const novoStatusId = Number(event.target.value);
      const statusAnterior = pedido.statusId;
      this.processandoId = pedido.id;

      try {
        await apiService.atualizarStatusPedido(pedido.id, novoStatusId);
        pedido.statusId = novoStatusId;
        showAlert({
          type: "info",
          title: "Status atualizado",
          message: "Status do pedido atualizado com sucesso!",
        });
      } catch (error) {
        event.target.value = statusAnterior;
        showAlert({
          type: "error",
          title: "Erro ao atualizar status",
          message:
            error.message ||
            "Não foi possível atualizar o status do pedido.",
        });
      } finally {
        this.processandoId = null;
      }
    },
  },
  mounted() {
    this.carregarDados();
  },
};
</script>

<style scoped>
.tgelato-btn-novo {
  background-color: #d6336c;
  border-color: #d6336c;
  color: #ffffff;
  font-weight: 600;
}

.tgelato-btn-novo:hover {
  background-color: #b82559;
  border-color: #b82559;
  color: #ffffff;
}

.tgelato-table-wrapper {
  background-color: #ffffff;
  border-radius: 1rem;
  border: 1px solid #eedbe2;
  box-shadow: 0 6px 18px rgba(59, 31, 43, 0.06);
  overflow: hidden;
}

.tgelato-thead {
  background-color: #3b1f2b;
  color: #fff5ea;
}

.tgelato-thead th {
  background-color: #3b1f2b;
  color: #fff5ea;
  border-bottom: 2px solid #d6336c;
  font-weight: 600;
}

.tgelato-badge-limitado {
  background: linear-gradient(135deg, #d97706 0%, #d6336c 100%);
  color: #ffffff;
  font-size: 0.7rem;
}

.tgelato-badge-bebida {
  background-color: #e6f6f4;
  color: #165e55;
  border: 1px solid #a8dfd8;
}
</style>
