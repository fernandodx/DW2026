<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h3 fw-bold mb-1">
          <i class="bi bi-bag-check-fill text-info me-2"></i>Pedidos Realizados
        </h1>
        <p class="text-muted small mb-0">
          Acompanhe e atualize o status dos pedidos da T-Tech Eletrônicos
        </p>
      </div>
      <router-link to="/menu" class="btn btn-tech btn-sm fw-semibold">
        <i class="bi bi-plus-lg me-1"></i>Novo Pedido
      </router-link>
    </div>

    <alert-component
      :tipo="alerta.tipo"
      :mensagem="alerta.mensagem"
      @fechar="alerta.mensagem = ''"
    />

    <loading-component
      v-if="isLoading"
      mensagem="Carregando lista de pedidos..."
    />

    <div v-else class="card shadow-sm border-0 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="thead-tech">
            <tr>
              <th>#</th>
              <th>Cliente</th>
              <th>Produto</th>
              <th>Garantia</th>
              <th>Acessórios &amp; Periféricos</th>
              <th>Status</th>
              <th class="text-center">Ação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="listaPedidosRealizados.length === 0">
              <td colspan="7" class="text-center text-muted py-4">
                Nenhum pedido encontrado no momento.
              </td>
            </tr>
            <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
              <td class="fw-bold text-muted">#{{ pedido.id }}</td>
              <td class="fw-semibold">{{ pedido.nome }}</td>
              <td>{{ pedido.produto ? pedido.produto.nome : "---" }}</td>
              <td>
                <span class="small text-secondary">
                  {{ pedido.garantia ? pedido.garantia.descricao : "---" }}
                </span>
              </td>
              <td>
                <span
                  v-for="(acessorio, index) in pedido.acessorios"
                  :key="'ac-' + index"
                  class="badge bg-light text-dark border me-1 mb-1"
                >
                  <i class="bi bi-box-seam me-1"></i>{{ acessorio.nome }}
                </span>
                <span
                  v-for="(periferico, index) in pedido.perifericos"
                  :key="'pe-' + index"
                  class="badge bg-info-subtle text-dark border border-info-subtle me-1 mb-1"
                >
                  <i class="bi bi-usb-symbol me-1"></i>{{ periferico.nome }}
                </span>
                <span
                  v-if="
                    (!pedido.acessorios || pedido.acessorios.length === 0) &&
                    (!pedido.perifericos || pedido.perifericos.length === 0)
                  "
                  class="text-muted small"
                >
                  Sem adicionais
                </span>
              </td>
              <td style="min-width: 190px">
                <select
                  class="form-select form-select-sm"
                  :value="pedido.statusId"
                  @change="atualizarStatus($event, pedido.id)"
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
                  @click="deletar(pedido.id)"
                  class="btn btn-outline-danger btn-sm"
                  title="Excluir pedido"
                >
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidosView",
  components: { AlertComponent, LoadingComponent },
  data() {
    return {
      isLoading: false,
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      alerta: { tipo: "info", mensagem: "" },
    };
  },
  computed: {
    baseUrl() {
      return (
        this.$apiUrl || process.env.VUE_APP_API_URL || "http://localhost:3000"
      );
    },
  },
  methods: {
    async carregarDados() {
      this.isLoading = true;
      try {
        const [resPedidos, resStatus] = await Promise.all([
          fetch(`${this.baseUrl}/pedidos`),
          fetch(`${this.baseUrl}/status_pedido`),
        ]);
        if (!resPedidos.ok || !resStatus.ok) {
          throw new Error("Falha ao carregar pedidos");
        }
        this.listaPedidosRealizados = await resPedidos.json();
        this.listaStatusPedido = await resStatus.json();
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          mensagem: "Não foi possível carregar os pedidos. Verifique a conexão com a API.",
        };
      } finally {
        this.isLoading = false;
      }
    },
    async deletar(id) {
      try {
        const response = await fetch(`${this.baseUrl}/pedidos/${id}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Falha ao deletar");
        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (pedido) => pedido.id !== id
        );
        this.alerta = {
          tipo: "alerta",
          mensagem: `Pedido #${id} excluído com sucesso!`,
        };
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          mensagem: `Não foi possível excluir o pedido #${id}.`,
        };
      }
    },
    async atualizarStatus(event, id) {
      const novoStatusId = Number(event.target.value);
      try {
        const response = await fetch(`${this.baseUrl}/pedidos/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId: novoStatusId }),
        });
        if (!response.ok) throw new Error("Falha ao atualizar");
        const pedido = this.listaPedidosRealizados.find((p) => p.id === id);
        if (pedido) {
          pedido.statusId = novoStatusId;
        }
        this.alerta = {
          tipo: "info",
          mensagem: `Status do pedido #${id} atualizado com sucesso!`,
        };
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          mensagem: `Erro ao atualizar o status do pedido #${id}.`,
        };
      }
    },
  },
  mounted() {
    if (this.$route.query.status === "criado") {
      this.alerta = {
        tipo: "info",
        mensagem: "Pedido criado com sucesso e adicionado à fila!",
      };
      this.$router.replace({ path: "/pedidos" });
    }
    this.carregarDados();
  },
};
</script>

<style scoped>
.thead-tech th {
  background-color: var(--tech-dark, #0f172a);
  color: #f8fafc;
  border-bottom: 2px solid var(--tech-primary, #0284c7);
  font-weight: 600;
}

.btn-tech {
  background-color: var(--tech-primary, #0284c7);
  border-color: var(--tech-primary, #0284c7);
  color: #ffffff;
}

.btn-tech:hover {
  background-color: #0369a1;
  border-color: #0369a1;
  color: #ffffff;
}
</style>