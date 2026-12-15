<template>
  <div>
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
      <div class="text-start">
        <h2 class="font-serif-pizza h3 fw-bold mb-1">Pedidos em Andamento</h2>
        <p class="text-muted small mb-0">
          Acompanhe o preparo no forno a lenha, atualize o status ou remova pedidos.
        </p>
      </div>
      <div class="d-flex gap-2 align-self-start">
        <button
          @click="carregarDados"
          class="btn btn-outline-secondary btn-sm"
          :disabled="carregando"
        >
          <i class="bi bi-arrow-clockwise me-1"></i>Atualizar
        </button>
        <router-link to="/" class="btn btn-pizza btn-sm">
          <i class="bi bi-plus-circle me-1"></i>Novo Pedido
        </router-link>
      </div>
    </div>

    <loading-component
      v-if="carregando"
      mensagem="Consultando pedidos e status na cozinha..."
      tamanho="lg"
    />

    <div v-else-if="erroCarregamento" class="mb-4">
      <alerta-component
        tipo="erro"
        titulo="Falha ao consultar pedidos"
        :mensagem="erroCarregamento"
        :fechavel="false"
      />
      <div class="text-center mt-3">
        <button @click="carregarDados" class="btn btn-pizza">
          <i class="bi bi-arrow-clockwise me-1"></i>Tentar novamente
        </button>
      </div>
    </div>

    <div v-else-if="listaPedidosRealizados.length === 0">
      <alerta-component
        tipo="info"
        titulo="Nenhum pedido registrado"
        mensagem="Ainda não há pedidos na fila do forno. Que tal montar a primeira pizza agora?"
        :fechavel="false"
      />
      <div class="text-center mt-3">
        <router-link to="/" class="btn btn-pizza">
          <i class="bi bi-book me-1"></i>Ver Cardápio
        </router-link>
      </div>
    </div>

    <div v-else class="table-responsive shadow-sm rounded-3 border bg-white">
      <table class="table table-hover align-middle mb-0 text-start">
        <thead class="tabela-cabecalho">
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Pizza &amp; Tamanho</th>
            <th>Massa</th>
            <th>Bordas &amp; Bebidas</th>
            <th>Total</th>
            <th>Status</th>
            <th class="text-center">Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
            <td class="fw-bold text-muted">#{{ pedido.id }}</td>
            <td>
              <div class="fw-semibold">{{ pedido.nome }}</div>
              <small v-if="pedido.observacoes" class="text-muted d-block">
                <i class="bi bi-chat-left-text me-1"></i>{{ pedido.observacoes }}
              </small>
            </td>
            <td>
              <div class="d-flex align-items-center gap-2 flex-wrap">
                <span class="fw-semibold">
                  {{ pedido.pizza?.nome || "---" }}
                </span>
                <span
                  v-if="pedido.pizza?.eh_limitado"
                  class="badge bg-warning text-dark"
                >
                  Limitada
                </span>
              </div>
              <small class="text-muted">
                {{ pedido.tamanho?.descricao || "Grande" }}
              </small>
            </td>
            <td>{{ pedido.massa?.descricao || "---" }}</td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <span
                  v-for="(borda, index) in pedido.bordas || []"
                  :key="`borda-${index}`"
                  class="badge bg-warning-subtle text-dark border border-warning-subtle"
                >
                  {{ borda.nome }}
                </span>
                <span
                  v-for="(bebida, index) in pedido.bebidas || []"
                  :key="`bebida-${index}`"
                  class="badge bg-info-subtle text-dark border border-info-subtle"
                >
                  {{ bebida.nome }}
                </span>
                <span
                  v-if="!(pedido.bordas?.length) && !(pedido.bebidas?.length)"
                  class="text-muted small"
                >
                  Sem adicionais
                </span>
              </div>
            </td>
            <td class="fw-bold text-success text-nowrap">
              {{ formatarMoeda(pedido.valorTotal) }}
            </td>
            <td style="min-width: 185px">
              <div class="d-flex align-items-center gap-2">
                <select
                  class="form-select form-select-sm"
                  :value="pedido.statusId"
                  :disabled="atualizandoId === pedido.id || deletandoId === pedido.id"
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
                <span
                  v-if="atualizandoId === pedido.id"
                  class="spinner-border spinner-border-sm text-danger"
                  role="status"
                  aria-hidden="true"
                ></span>
              </div>
            </td>
            <td class="text-center">
              <button
                @click="deletar(pedido)"
                class="btn btn-outline-danger btn-sm"
                :disabled="deletandoId === pedido.id || atualizandoId === pedido.id"
                title="Remover pedido"
              >
                <span
                  v-if="deletandoId === pedido.id"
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
import LoadingComponent from "@/components/LoadingComponent.vue";
import { mostrarNotificacao } from "@/utils/notificacao";

export default {
  name: "PedidosView",
  components: {
    AlertaComponent,
    LoadingComponent,
  },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      carregando: false,
      erroCarregamento: "",
      atualizandoId: null,
      deletandoId: null,
    };
  },
  methods: {
    formatarMoeda(valor) {
      return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
    async carregarDados() {
      this.carregando = true;
      this.erroCarregamento = "";
      try {
        const [resPedidos, resStatus] = await Promise.all([
          fetch(`${this.$apiUrl}/pedidos`),
          fetch(`${this.$apiUrl}/status_pedido`),
        ]);

        if (!resPedidos.ok || !resStatus.ok) {
          throw new Error("Não foi possível carregar os pedidos e status.");
        }

        this.listaPedidosRealizados = await resPedidos.json();
        this.listaStatusPedido = await resStatus.json();
      } catch (erro) {
        this.erroCarregamento =
          erro.message || "Falha ao conectar com o servidor da pizzaria.";
      } finally {
        this.carregando = false;
      }
    },
    async deletar(pedido) {
      this.deletandoId = pedido.id;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${pedido.id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.error || "Não foi possível deletar o pedido.");
        }

        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (item) => item.id !== pedido.id
        );

        mostrarNotificacao({
          tipo: "alerta",
          titulo: "Pedido removido",
          mensagem: `O pedido #${pedido.id} (${pedido.nome}) foi excluído com sucesso.`,
        });
      } catch (erro) {
        mostrarNotificacao({
          tipo: "erro",
          titulo: "Erro ao remover pedido",
          mensagem: erro.message || "Tente novamente em instantes.",
        });
      } finally {
        this.deletandoId = null;
      }
    },
    async atualizarStatus(event, pedido) {
      const novoStatusId = Number(event.target.value);
      const statusAnterior = pedido.statusId;
      this.atualizandoId = pedido.id;

      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${pedido.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId: novoStatusId }),
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.error || "Erro ao atualizar status do pedido.");
        }

        pedido.statusId = novoStatusId;
        const statusEncontrado = this.listaStatusPedido.find(
          (s) => s.id === novoStatusId
        );

        mostrarNotificacao({
          tipo: "sucesso",
          titulo: "Status atualizado",
          mensagem: `Pedido #${pedido.id} (${pedido.nome}) alterado para "${
            statusEncontrado?.descricao || novoStatusId
          }".`,
        });
      } catch (erro) {
        pedido.statusId = statusAnterior;
        event.target.value = statusAnterior;
        mostrarNotificacao({
          tipo: "erro",
          titulo: "Falha ao atualizar status",
          mensagem: erro.message || "Não foi possível salvar a alteração.",
        });
      } finally {
        this.atualizandoId = null;
      }
    },
  },
  mounted() {
    this.carregarDados();
  },
};
</script>

<style scoped>
.tabela-cabecalho th {
  background-color: #1e1614;
  color: #fef3c7;
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border-bottom: 2px solid #b91c1c;
}
</style>
