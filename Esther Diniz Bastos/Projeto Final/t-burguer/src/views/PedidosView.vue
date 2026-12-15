<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div>
        <h1 class="h3 fw-bold mb-0"> Pedidos Realizados</h1>
        <small class="text-muted">Gerencie o andamento e status dos pedidos da DM Distribuidor</small>
      </div>
      <router-link to="/menu" class="btn btn-primary fw-bold rounded-pill px-4">
        + Novo Pedido
      </router-link>
    </div>

    <alerta-component
      :visivel="alerta.visivel"
      :tipo="alerta.tipo"
      :titulo="alerta.titulo"
      :mensagem="alerta.mensagem"
      @fechar="alerta.visivel = false"
    />

    <loading-component
      v-if="carregando" mensagem="Carregando lista de pedidos..."
    />

    <div v-else-if="pedidos.length === 0" class="bg-white rounded-4 border p-5 text-center shadow-sm">
      <h2 class="h5 fw-bold mb-2">Nenhum pedido cadastrado ainda</h2>
      <p class="text-muted small mb-3">Escolha um produto no catálogo de atacado para registrar o primeiro pedido.</p>
      <router-link to="/menu" class="btn btn-primary rounded-pill px-4 fw-bold">
Ir para o Catálogo
      </router-link>
    </div>

    <div v-else class="bg-white rounded-4 shadow-sm border overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">#</th>
              <th>Cliente</th>
              <th>Produto</th>
              <th>Entrega</th>
              <th>Opcionais</th>
              <th>Status</th>
              <th class="text-end pe-4">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="pedido in pedidos" :key="pedido.id">
              <td class="ps-4 fw-bold text-primary">#{{ pedido.id }}</td>
              <td class="fw-semibold">{{ pedido.nome }}</td>
              <td>
                <span class="fw-semibold d-block">{{ pedido.produto?.nome }}</span>
                <span class="badge bg-success-subtle text-success">
R$ {{ Number(pedido.produto?.valor || 0).toFixed(2).replace(".", ",") }}
                </span>
              </td>
              <td>
                <span class="badge bg-light text-dark border">
                  {{ pedido.entrega?.descricao }}
                </span>
              </td>
              <td>
                <ul class="list-unstyled mb-0 small">
                  <li v-for="ac in pedido.acessorios" :key="'ac-' + ac.id">
                    • {{ ac.nome }}
                  </li>
                  <li v-for="cb in pedido.cabos_energia" :key="'cb-' + cb.id">
                    • {{ cb.nome }}
                  </li>
                  <li
                    v-if="
                      (!pedido.acessorios || pedido.acessorios.length === 0) &&
                      (!pedido.cabos_energia || pedido.cabos_energia.length === 0)
                    " class="text-muted"
                  >
Sem opcionais
                  </li>
                </ul>
              </td>
              <td style="min-width: 185px">
                <select
                  class="form-select form-select-sm fw-semibold"
                  :value="pedido.statusId"
                  @change="atualizarStatus($event, pedido)"
                >
                  <option
                    v-for="st in listaStatus"
                    :key="st.id"
                    :value="st.id"
                  >
                    {{ st.descricao }}
                  </option>
                </select>
              </td>
              <td class="text-end pe-4">
                <button
                  @click="deletarPedido(pedido)" class="btn btn-outline-danger btn-sm rounded-pill px-3"
                >
Cancelar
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
import LoadingComponent from "@/components/LoadingComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";
import { API_URL } from "@/config";

export default {
  name: "PedidosView",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  data() {
    return {
      pedidos: [],
      listaStatus: [],
      carregando: false,
      alerta: {
        visivel: false,
        tipo: "info",
        titulo: "",
        mensagem: "",
      },
    };
  },
  methods: {
    exibirNotificacao(tipo, titulo, mensagem) {
      this.alerta = {
        visivel: true,
        tipo,
        titulo,
        mensagem,
      };
    },
    async carregarDados() {
      this.carregando = true;
      try {
        const [resPedidos, resStatus] = await Promise.all([
          fetch(`${API_URL}/pedidos`),
          fetch(`${API_URL}/status_pedido`),
        ]);
        if (!resPedidos.ok || !resStatus.ok) {
          throw new Error("Erro ao carregar pedidos.");
        }
        this.pedidos = await resPedidos.json();
        this.listaStatus = await resStatus.json();
      } catch (error) {
        this.exibirNotificacao(
          "erro",
          "Erro ao carregar pedidos",
          "Não foi possível consultar os pedidos no servidor."
        );
      } finally {
        this.carregando = false;
      }
    },
    async atualizarStatus(event, pedido) {
      const novoStatusId = Number(event.target.value);
      const statusObj = this.listaStatus.find((s) => s.id === novoStatusId);
      try {
        const response = await fetch(`${API_URL}/pedidos/${pedido.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId: novoStatusId }),
        });
        if (!response.ok) throw new Error("Erro ao atualizar status.");
        pedido.statusId = novoStatusId;
        this.exibirNotificacao(
          "info",
          "Status do pedido atualizado",
          `O pedido #${pedido.id} (${pedido.nome}) foi alterado para "${statusObj?.descricao}".`
        );
      } catch (error) {
        this.exibirNotificacao(
          "erro",
          "Falha ao atualizar",
          "Não foi possível modificar o status deste pedido."
        );
      }
    },
    async deletarPedido(pedido) {
      const confirmou = window.confirm(
        `Deseja realmente cancelar o pedido #${pedido.id} de ${pedido.nome}?`
      );
      if (!confirmou) return;
      try {
        const response = await fetch(`${API_URL}/pedidos/${pedido.id}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Erro ao deletar pedido.");
        this.pedidos = this.pedidos.filter((p) => p.id !== pedido.id);
        this.exibirNotificacao(
          "alerta",
          "Pedido cancelado e removido",
          `O pedido #${pedido.id} de ${pedido.nome} foi excluído com sucesso.`
        );
      } catch (error) {
        this.exibirNotificacao(
          "erro",
          "Falha ao excluir",
          "Não foi possível remover o pedido."
        );
      }
    },
  },
  mounted() {
    if (this.$route.query.notificacao === "criado") {
      const cliente = this.$route.query.cliente || "Cliente";
      this.exibirNotificacao(
        "info",
        "Pedido realizado com sucesso!",
        `O pedido de ${cliente} foi registrado na DM Distribuidor.`
      );
      this.$router.replace({ path: "/pedidos" });
    }
    this.carregarDados();
  },
};
</script>
