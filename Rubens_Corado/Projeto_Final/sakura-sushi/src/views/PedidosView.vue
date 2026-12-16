<template>
  <div class="text-start">
    <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
      <h2 class="h3 mb-0">Pedidos</h2>
      <div class="d-flex gap-2">
        <button
          type="button"
          class="btn btn-outline-secondary btn-sm"
          :disabled="carregando"
          @click="carregar"
        >
          <i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Atualizar
        </button>
        <router-link to="/" class="btn btn-sakura btn-sm">
          <i class="bi bi-plus-lg" aria-hidden="true"></i> Novo pedido
        </router-link>
      </div>
    </div>

    <loading-component v-if="carregando" texto="Buscando pedidos..." />

    <alerta-component
      v-else-if="erro"
      tipo="erro"
      titulo="Não conseguimos carregar os pedidos"
      :mensagem="erro"
    >
      <button class="btn btn-sm btn-sakura mt-2" @click="carregar">
        <i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Tentar de novo
      </button>
    </alerta-component>

    <alerta-component
      v-else-if="!listaPedidosRealizados.length"
      tipo="info"
      titulo="Nenhum pedido por aqui"
      mensagem="Assim que alguém fizer um pedido, ele aparece nesta lista."
    >
      <router-link to="/" class="btn btn-sm btn-sakura mt-2">Ver cardápio</router-link>
    </alerta-component>

    <div v-else class="cartao table-responsive">
      <table class="table table-hover align-middle mb-0 tabela">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Cliente</th>
            <th scope="col">Prato</th>
            <th scope="col">Preparo</th>
            <th scope="col">Adicionais</th>
            <th scope="col">Total</th>
            <th scope="col">Status</th>
            <th scope="col"><span class="visually-hidden">Ações</span></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="pedido in listaPedidosRealizados"
            :key="pedido.id"
            :class="{ 'linha-nova': pedido.id === idNovo }"
          >
            <td class="fw-bold">{{ pedido.id }}</td>
            <td>{{ pedido.nome }}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <img
                  v-if="pedido.prato && pedido.prato.foto"
                  :src="pedido.prato.foto"
                  alt=""
                  class="miniatura"
                />
                <div>
                  <div class="fw-semibold">{{ pedido.prato ? pedido.prato.nome : "—" }}</div>
                  <span v-if="pedido.prato && pedido.prato.limitado" class="badge selo-limitado">
                    Edição limitada
                  </span>
                  <div v-if="pedido.observacao" class="small text-muted">
                    <i class="bi bi-chat-left-text" aria-hidden="true"></i>
                    {{ pedido.observacao }}
                  </div>
                </div>
              </div>
            </td>
            <td>{{ pedido.preparo ? pedido.preparo.descricao : "—" }}</td>
            <td>
              <span
                v-for="(item, index) in pedido.acompanhamentos"
                :key="'a' + index"
                class="badge badge-acomp me-1 mb-1"
                >{{ item.nome }}</span
              >
              <span
                v-for="(bebida, index) in pedido.bebidas"
                :key="'b' + index"
                class="badge badge-bebida me-1 mb-1"
                ><i class="bi bi-cup-straw" aria-hidden="true"></i> {{ bebida.nome }}</span
              >
              <span
                v-if="!temAdicionais(pedido)"
                class="text-muted small"
                >Nenhum</span
              >
            </td>
            <td class="fw-bold text-nowrap">{{ formatarMoeda(totalDo(pedido)) }}</td>
            <td>
              <select
                class="form-select form-select-sm status-select"
                :value="pedido.statusId"
                :disabled="processando === pedido.id"
                :aria-label="`Status do pedido ${pedido.id}`"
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
            <td class="text-end">
              <button
                type="button"
                class="btn btn-sm text-nowrap"
                :class="confirmandoId === pedido.id ? 'btn-danger' : 'btn-outline-danger'"
                :disabled="processando === pedido.id"
                :aria-label="confirmandoId === pedido.id ? `Confirmar exclusão do pedido ${pedido.id}` : `Excluir pedido ${pedido.id}`"
                @click="deletar(pedido)"
              >
                <span
                  v-if="processando === pedido.id"
                  class="spinner-border spinner-border-sm"
                  aria-hidden="true"
                ></span>
                <template v-else-if="confirmandoId === pedido.id">Confirmar?</template>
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
import { api } from "@/services/api";
import { notificar } from "@/stores/notificacoes";
import { formatarMoeda, calcularTotal } from "@/utils/formatar";
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidosView",
  components: { AlertaComponent, LoadingComponent },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      carregando: true,
      erro: "",
      processando: null,
      confirmandoId: null,
      timerConfirmacao: null,
    };
  },
  computed: {
    idNovo() {
      return Number(this.$route.query.novo) || null;
    },
  },
  methods: {
    formatarMoeda,
    temAdicionais(pedido) {
      return (
        (pedido.acompanhamentos || []).length + (pedido.bebidas || []).length > 0
      );
    },
    totalDo(pedido) {
      return (
        pedido.total ??
        calcularTotal(pedido.prato, pedido.acompanhamentos, pedido.bebidas)
      );
    },
    descricaoStatus(id) {
      const status = this.listaStatusPedido.find((s) => s.id === id);
      return status ? status.descricao : `#${id}`;
    },
    async carregar() {
      this.carregando = true;
      this.erro = "";
      try {
        const [pedidos, status] = await Promise.all([
          api.get("/pedidos"),
          api.get("/status_pedido"),
        ]);
        // pedidos mais recentes primeiro
        this.listaPedidosRealizados = [...pedidos].sort((a, b) => b.id - a.id);
        this.listaStatusPedido = status;
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    async atualizarStatus(event, pedido) {
      const novoStatus = Number(event.target.value);
      const anterior = pedido.statusId;
      this.processando = pedido.id;
      try {
        await api.patch(`/pedidos/${pedido.id}`, { statusId: novoStatus });
        pedido.statusId = novoStatus;
        notificar.sucesso(
          `Pedido #${pedido.id} atualizado`,
          `Status alterado para "${this.descricaoStatus(novoStatus)}".`
        );
      } catch (e) {
        event.target.value = anterior; // volta o select para o valor antigo
        notificar.erro(`Não foi possível alterar o pedido #${pedido.id}`, e.message);
      } finally {
        this.processando = null;
      }
    },
    async deletar(pedido) {
      // 1º clique pede confirmação, 2º clique exclui
      if (this.confirmandoId !== pedido.id) {
        this.confirmandoId = pedido.id;
        clearTimeout(this.timerConfirmacao);
        this.timerConfirmacao = setTimeout(() => (this.confirmandoId = null), 4000);
        return;
      }
      clearTimeout(this.timerConfirmacao);
      this.confirmandoId = null;
      this.processando = pedido.id;
      try {
        await api.delete(`/pedidos/${pedido.id}`);
        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (p) => p.id !== pedido.id
        );
        notificar.sucesso(
          `Pedido #${pedido.id} excluído`,
          `O pedido de ${pedido.nome} foi removido da lista.`
        );
      } catch (e) {
        notificar.erro(`Não foi possível excluir o pedido #${pedido.id}`, e.message);
      } finally {
        this.processando = null;
      }
    },
  },
  mounted() {
    this.carregar();
  },
  beforeUnmount() {
    clearTimeout(this.timerConfirmacao);
  },
};
</script>

<style scoped>
.tabela thead th {
  background: var(--sumi);
  color: var(--washi);
  font-weight: 600;
  white-space: nowrap;
}
.miniatura {
  width: 56px;
  height: 42px;
  object-fit: cover;
  border-radius: 6px;
}
.badge-acomp {
  background: var(--washi);
  color: var(--sumi);
  border: 1px solid var(--washi-escuro);
  font-weight: 500;
}
.badge-bebida {
  background: #e3f0f7;
  color: #163f6e;
  border: 1px solid #c4dceb;
  font-weight: 500;
}
.status-select {
  min-width: 180px;
}
.linha-nova > td {
  animation: destacar 3s ease-out;
}
@keyframes destacar {
  0%,
  40% {
    background: #fde3ea;
  }
  100% {
    background: transparent;
  }
}
</style>
