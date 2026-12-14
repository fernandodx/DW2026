<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0 fw-bold text-danger">
        <i class="bi bi-receipt-cutoff me-2"></i>Pedidos
      </h1>
      <router-link to="/" class="btn btn-danger btn-sm fw-bold">
        <i class="bi bi-plus-circle me-1"></i>Novo Pedido
      </router-link>
    </div>

    <alerta-component
      v-if="alerta.mensagem"
      :tipo="alerta.tipo"
      :titulo="alerta.titulo"
      :mensagem="alerta.mensagem"
      @fechar="alerta.mensagem = ''"
    />

    <loading-component
      v-if="loading"
      mensagem="Consultando pedidos da pizzaria..."
    />

    <alerta-component
      v-else-if="listaPedidosRealizados.length === 0"
      tipo="info"
      titulo="Sem pedidos"
      mensagem="Nenhum pedido registrado no momento. Acesse o cardápio para fazer o primeiro!"
      :fechavel="false"
    />

    <div v-else class="table-responsive shadow-sm rounded bg-white">
      <table class="table table-hover align-middle mb-0">
        <thead class="cabecalho-pedidos text-white">
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Pizza</th>
            <th>Massa</th>
            <th>Adicionais e Bebidas</th>
            <th>Status</th>
            <th class="text-center">Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
            <td class="fw-bold text-muted">#{{ pedido.id }}</td>
            <td class="fw-semibold">{{ pedido.nome }}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <img
                  v-if="pedido.pizza && pedido.pizza.foto"
                  :src="pedido.pizza.foto"
                  :alt="pedido.pizza.nome"
                  class="rounded"
                  width="42"
                  height="42"
                  style="object-fit: cover"
                />
                <span>{{ pedido.pizza ? pedido.pizza.nome : "---" }}</span>
              </div>
            </td>
            <td>{{ pedido.massa ? pedido.massa.descricao : "---" }}</td>
            <td>
              <ul class="list-unstyled mb-0 small">
                <li
                  v-for="(acomp, idx) in pedido.acompanhamentos || []"
                  :key="`a-${idx}`"
                >
                  <i class="bi bi-plus-circle-fill text-warning me-1"></i
                  >{{ acomp.nome }}
                </li>
                <li
                  v-for="(bebida, idx) in pedido.bebidas || []"
                  :key="`b-${idx}`"
                >
                  <i class="bi bi-cup-straw text-danger me-1"></i
                  >{{ bebida.nome }}
                </li>
                <li
                  v-if="
                    !(pedido.acompanhamentos && pedido.acompanhamentos.length) &&
                    !(pedido.bebidas && pedido.bebidas.length)
                  "
                  class="text-muted"
                >
                  Sem adicionais
                </li>
              </ul>
            </td>
            <td style="min-width: 190px">
              <select
                class="form-select form-select-sm"
                :value="pedido.statusId"
                :disabled="atualizandoId === pedido.id"
                @change="atualizarStatus(pedido, Number($event.target.value))"
              >
                <option
                  v-for="status in listaStatus"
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
                class="btn btn-outline-danger btn-sm"
                title="Excluir pedido"
                :disabled="atualizandoId === pedido.id"
                @click="deletarPedido(pedido)"
              >
                <span
                  v-if="atualizandoId === pedido.id"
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
import LoadingComponent from "@/components/LoadingComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "PedidosView",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatus: [],
      loading: false,
      atualizandoId: null,
      alerta: {
        tipo: "info",
        titulo: "",
        mensagem: "",
      },
    };
  },
  methods: {
    exibirAlerta(tipo, titulo, mensagem) {
      this.alerta = { tipo, titulo, mensagem };
    },
    async consultarDados() {
      this.loading = true;
      try {
        const apiUrl = this.$apiUrl || "http://localhost:3000";
        const [respPedidos, respStatus] = await Promise.all([
          fetch(`${apiUrl}/pedidos`),
          fetch(`${apiUrl}/status_pedido`),
        ]);

        if (!respPedidos.ok || !respStatus.ok) {
          throw new Error("Erro ao consultar pedidos");
        }

        this.listaPedidosRealizados = await respPedidos.json();
        this.listaStatus = await respStatus.json();
      } catch (error) {
        this.exibirAlerta(
          "erro",
          "Erro ao carregar pedidos",
          "Não foi possível consultar a lista de pedidos. Verifique se a API está ativa."
        );
      } finally {
        this.loading = false;
      }
    },
    async atualizarStatus(pedido, novoStatusId) {
      this.atualizandoId = pedido.id;
      try {
        const apiUrl = this.$apiUrl || "http://localhost:3000";
        const response = await fetch(`${apiUrl}/pedidos/${pedido.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId: novoStatusId }),
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }

        pedido.statusId = novoStatusId;
        const statusEncontrado = this.listaStatus.find(
          (s) => s.id === novoStatusId
        );
        const descricaoStatus = statusEncontrado
          ? statusEncontrado.descricao
          : novoStatusId;

        this.exibirAlerta(
          "info",
          "Pedido modificado",
          `Status do pedido #${pedido.id} (${pedido.nome}) alterado para "${descricaoStatus}".`
        );
      } catch (error) {
        this.exibirAlerta(
          "erro",
          "Erro ao modificar pedido",
          `Não foi possível atualizar o status do pedido #${pedido.id}.`
        );
      } finally {
        this.atualizandoId = null;
      }
    },
    async deletarPedido(pedido) {
      this.atualizandoId = pedido.id;
      try {
        const apiUrl = this.$apiUrl || "http://localhost:3000";
        const response = await fetch(`${apiUrl}/pedidos/${pedido.id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }

        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (p) => p.id !== pedido.id
        );

        this.exibirAlerta(
          "alerta",
          "Pedido removido",
          `O pedido #${pedido.id} de ${pedido.nome} foi excluído com sucesso.`
        );
      } catch (error) {
        this.exibirAlerta(
          "erro",
          "Erro ao deletar pedido",
          `Não foi possível remover o pedido #${pedido.id}.`
        );
      } finally {
        this.atualizandoId = null;
      }
    },
  },
  mounted() {
    if (this.$route.query.criado === "1") {
      const pedidoId = this.$route.query.pedidoId;
      const cliente = this.$route.query.cliente;
      const detalhe = pedidoId ? ` #${pedidoId}` : "";
      const nome = cliente ? ` para ${cliente}` : "";
      this.exibirAlerta(
        "sucesso",
        "Pedido criado com sucesso",
        `Pedido${detalhe}${nome} registrado e enviado para a cozinha!`
      );
      this.$router.replace({ path: "/pedidos" });
    }
    this.consultarDados();
  },
};
</script>

<style scoped>
.cabecalho-pedidos th {
  background-color: #7f1d1d;
  color: #fef3c7;
  border-color: #991b1b;
}
</style>
