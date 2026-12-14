<template>
  <div class="text-start">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Pedidos</h1>
      <button
        class="btn btn-outline-light btn-sm"
        :disabled="carregando"
        @click="carregarDados"
      >
        <i class="bi bi-arrow-clockwise me-1"></i>Atualizar
      </button>
    </div>

    <loading-component v-if="carregando" mensagem="Buscando os pedidos..." />

    <alert-component
      v-else-if="erro"
      tipo="erro"
      titulo="Não foi possível carregar os pedidos"
      :mensagem="erro"
    />

    <alert-component
      v-else-if="!listaPedidos.length"
      tipo="info"
      titulo="Nenhum pedido por enquanto"
      mensagem="Escolha um drink no cardápio para fazer o primeiro pedido."
    >
      <router-link to="/" class="btn btn-bar btn-sm mt-2">Ver cardápio</router-link>
    </alert-component>

    <div v-else class="table-responsive">
      <table class="table table-hover align-middle tabela">
        <thead>
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Mesa</th>
            <th>Drink</th>
            <th>Intensidade</th>
            <th>Extras</th>
            <th>Total</th>
            <th>Status</th>
            <th class="text-end">Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in listaPedidos" :key="pedido.id">
            <td>{{ pedido.id }}</td>
            <td>
              {{ pedido.nome }}
              <small
                v-if="pedido.observacao"
                class="d-block text-body-secondary"
                :title="pedido.observacao"
              >
                <i class="bi bi-chat-left-text me-1"></i>{{ pedido.observacao }}
              </small>
            </td>
            <td>{{ pedido.mesa }}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <img :src="pedido.drink.foto" :alt="pedido.drink.nome" class="miniatura" />
                {{ pedido.drink.nome }}
              </div>
            </td>
            <td>{{ pedido.intensidade.descricao }}</td>
            <td>
              <span
                v-for="adicional in pedido.adicionais"
                :key="'a' + adicional.id"
                class="badge badge-adicional me-1"
                >{{ adicional.nome }}</span
              >
              <span
                v-for="petisco in pedido.petiscos"
                :key="'p' + petisco.id"
                class="badge badge-petisco me-1"
                >{{ petisco.nome }}</span
              >
              <span
                v-if="!pedido.adicionais.length && !pedido.petiscos.length"
                class="text-body-secondary"
                >—</span
              >
            </td>
            <td class="text-nowrap">R$ {{ pedido.valorTotal }}</td>
            <td>
              <select
                class="form-select form-select-sm"
                :disabled="pedidoEmAlteracao === pedido.id"
                :value="pedido.statusId"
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
            <td class="text-end text-nowrap">
              <!-- exclusão em dois cliques, para evitar apagar sem querer -->
              <template v-if="pedidoParaExcluir === pedido.id">
                <button
                  class="btn btn-danger btn-sm me-1"
                  :disabled="pedidoEmAlteracao === pedido.id"
                  @click="deletar(pedido)"
                >
                  Confirmar
                </button>
                <button class="btn btn-outline-light btn-sm" @click="pedidoParaExcluir = null">
                  Cancelar
                </button>
              </template>
              <button
                v-else
                class="btn btn-outline-danger btn-sm"
                title="Excluir pedido"
                @click="pedidoParaExcluir = pedido.id"
              >
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import api from "@/services/api.js";
import { notificar } from "@/services/notificacoes.js";
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidosView",
  components: { AlertComponent, LoadingComponent },
  data() {
    return {
      listaPedidos: [],
      listaStatusPedido: [],
      carregando: false,
      erro: "",
      pedidoParaExcluir: null,
      pedidoEmAlteracao: null,
    };
  },
  methods: {
    async carregarDados() {
      this.carregando = true;
      this.erro = "";
      try {
        const [pedidos, status] = await Promise.all([
          api.buscarPedidos(),
          api.buscarStatus(),
        ]);
        // pedidos mais novos primeiro
        this.listaPedidos = pedidos.sort((a, b) => b.id - a.id);
        this.listaStatusPedido = status;
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    descricaoStatus(statusId) {
      const status = this.listaStatusPedido.find((s) => s.id === statusId);
      return status ? status.descricao : "";
    },
    async atualizarStatus(event, pedido) {
      const novoStatusId = Number(event.target.value);
      this.pedidoEmAlteracao = pedido.id;
      try {
        await api.atualizarStatusPedido(pedido.id, novoStatusId);
        pedido.statusId = novoStatusId;
        notificar(
          "info",
          `Agora está como "${this.descricaoStatus(novoStatusId)}".`,
          `Pedido #${pedido.id} atualizado`
        );
      } catch (e) {
        // volta o select para o status antigo
        event.target.value = pedido.statusId;
        notificar("erro", e.message, "Não foi possível alterar o status");
      } finally {
        this.pedidoEmAlteracao = null;
      }
    },
    async deletar(pedido) {
      this.pedidoEmAlteracao = pedido.id;
      try {
        await api.deletarPedido(pedido.id);
        this.listaPedidos = this.listaPedidos.filter((p) => p.id !== pedido.id);
        notificar(
          "alerta",
          `O pedido de ${pedido.nome} (${pedido.drink.nome}) foi removido.`,
          `Pedido #${pedido.id} excluído`
        );
      } catch (e) {
        notificar("erro", e.message, "Não foi possível excluir o pedido");
      } finally {
        this.pedidoEmAlteracao = null;
        this.pedidoParaExcluir = null;
      }
    },
  },
  mounted() {
    this.carregarDados();
  },
};
</script>

<style scoped>
.tabela {
  --bs-table-bg: #22163a;
  --bs-table-hover-bg: #2c1d49;
}
.tabela thead th {
  background: var(--bar-roxo);
  color: var(--bar-menta);
  white-space: nowrap;
}
.miniatura {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 8px;
}
.badge-adicional {
  background: rgba(46, 230, 192, 0.15);
  color: var(--bar-menta);
  border: 1px solid rgba(46, 230, 192, 0.4);
}
.badge-petisco {
  background: rgba(255, 179, 71, 0.15);
  color: var(--bar-ambar);
  border: 1px solid rgba(255, 179, 71, 0.4);
}
.form-select-sm {
  min-width: 170px;
}
</style>
