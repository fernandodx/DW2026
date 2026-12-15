<template>
  <div class="text-start">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h2 class="h3 mb-0 titulo-pagina">Pedidos</h2>
      <div class="d-flex gap-2">
        <button type="button" class="btn btn-sm btn-donut-contorno" :disabled="carregando" @click="carregar">
          <i class="bi bi-arrow-clockwise me-1"></i> Atualizar
        </button>
        <router-link to="/" class="btn btn-sm btn-donut"><i class="bi bi-plus-lg me-1"></i> Novo pedido</router-link>
      </div>
    </div>

    <loading-component v-if="carregando" mensagem="Buscando os pedidos…" />

    <alert-component v-else-if="erro" tipo="erro" titulo="Não conseguimos carregar os pedidos" :mensagem="erro">
      <button type="button" class="btn btn-sm btn-outline-light" @click="carregar">
        <i class="bi bi-arrow-clockwise me-1"></i> Tentar novamente
      </button>
    </alert-component>

    <template v-else>
      <alert-component
        v-if="!listaPedidos.length"
        tipo="info"
        titulo="Nenhum pedido por aqui ainda"
        mensagem="Quando você fizer um pedido, ele aparece nesta lista."
      >
        <router-link to="/" class="btn btn-sm btn-donut">Ver o cardápio</router-link>
      </alert-component>

      <template v-else>
        <div class="filtros mb-3" role="group" aria-label="Filtrar por status">
          <button
            type="button"
            class="filtro"
            :class="{ 'filtro--ativo': filtroStatus === null }"
            @click="filtroStatus = null"
          >
            Todos <span>{{ listaPedidos.length }}</span>
          </button>
          <button
            v-for="s in listaStatus"
            :key="s.id"
            type="button"
            class="filtro"
            :class="{ 'filtro--ativo': filtroStatus === s.id }"
            @click="filtroStatus = s.id"
          >
            {{ s.descricao }} <span>{{ contarPorStatus(s.id) }}</span>
          </button>
        </div>

        <p v-if="!pedidosFiltrados.length" class="text-muted py-4 text-center">Nenhum pedido com esse status.</p>

        <div v-else class="tabela-caixa table-responsive">
          <table class="table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Cliente</th>
                <th>Donut</th>
                <th>Extras</th>
                <th class="text-end">Total</th>
                <th>Status</th>
                <th><span class="visually-hidden">Ações</span></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="pedido in pedidosFiltrados" :key="pedido.id">
                <td class="fw-bold" data-label="Pedido">{{ pedido.id }}</td>
                <td data-label="Cliente">
                  <div class="fw-bold">{{ pedido.nome }}</div>
                  <small class="text-muted">{{ formatarData(pedido.criadoEm) }}</small>
                </td>
                <td data-label="Donut">
                  <div class="d-flex align-items-center gap-2">
                    <img :src="pedido.donut.foto" alt="" width="44" height="44" class="miniatura" />
                    <div>
                      <div class="fw-bold">{{ pedido.donut.nome }}</div>
                      <small class="text-muted">{{ pedido.embalagem.descricao }} · {{ pedido.embalagem.quantidade }} un.</small>
                    </div>
                  </div>
                </td>
                <td class="extras" data-label="Extras">
                  <span v-for="a in pedido.adicionais" :key="'a' + a.id" class="badge etiqueta etiqueta--adicional">{{ a.nome }}</span>
                  <span v-for="b in pedido.bebidas" :key="'b' + b.id" class="badge etiqueta etiqueta--bebida">{{ b.nome }}</span>
                  <small v-if="!pedido.adicionais.length && !pedido.bebidas.length" class="text-muted">—</small>
                  <div v-if="pedido.observacao" class="obs" :title="pedido.observacao">
                    <i class="bi bi-chat-left-text"></i> {{ pedido.observacao }}
                  </div>
                </td>
                <td class="text-end fw-bold text-nowrap" data-label="Total">{{ formatarMoeda(pedido.total) }}</td>
                <td data-label="Status">
                  <div class="d-inline-flex align-items-center gap-2">
                    <select
                      class="form-select form-select-sm status-select"
                      :class="`status-select--${pedido.statusId}`"
                      :value="pedido.statusId"
                      :disabled="salvandoId === pedido.id"
                      :aria-label="`Status do pedido ${pedido.id}`"
                      @change="atualizarStatus($event, pedido)"
                    >
                      <option v-for="s in listaStatus" :key="s.id" :value="s.id">{{ s.descricao }}</option>
                    </select>
                    <span
                      v-if="salvandoId === pedido.id"
                      class="spinner-border spinner-border-sm text-secondary"
                      role="status"
                      aria-label="Salvando status"
                    ></span>
                  </div>
                </td>
                <td class="text-end acoes">
                  <button
                    type="button"
                    class="btn btn-outline-danger btn-sm"
                    :aria-label="`Excluir pedido ${pedido.id}`"
                    @click="pedidoParaExcluir = pedido"
                  >
                    <i class="bi bi-trash"></i><span class="d-md-none ms-1">Excluir</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </template>

    <confirm-modal
      :aberto="!!pedidoParaExcluir"
      titulo="Excluir este pedido?"
      :mensagem="
        pedidoParaExcluir
          ? `O pedido #${pedidoParaExcluir.id} de ${pedidoParaExcluir.nome} será removido e não poderá ser recuperado.`
          : ''
      "
      texto-confirmar="Sim, excluir"
      :carregando="excluindo"
      @cancelar="pedidoParaExcluir = null"
      @confirmar="deletar"
    />
  </div>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import ConfirmModal from "@/components/ConfirmModal.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { api } from "@/services/api";
import { notify } from "@/services/notificacao";
import { formatarData, formatarMoeda } from "@/utils/formatar";

export default {
  name: "PedidosView",
  components: { AlertComponent, ConfirmModal, LoadingComponent },
  data() {
    return {
      listaPedidos: [],
      listaStatus: [],
      carregando: true,
      erro: "",
      filtroStatus: null,
      salvandoId: null,
      pedidoParaExcluir: null,
      excluindo: false,
    };
  },
  computed: {
    pedidosFiltrados() {
      const lista =
        this.filtroStatus === null
          ? this.listaPedidos
          : this.listaPedidos.filter((p) => p.statusId === this.filtroStatus);
      // mais recentes primeiro
      return [...lista].sort((a, b) => b.id - a.id);
    },
  },
  methods: {
    formatarData,
    formatarMoeda,
    contarPorStatus(id) {
      return this.listaPedidos.filter((p) => p.statusId === id).length;
    },
    async carregar() {
      this.carregando = true;
      this.erro = "";
      try {
        const [pedidos, status] = await Promise.all([api.get("/pedidos"), api.get("/status_pedido")]);
        this.listaPedidos = pedidos;
        this.listaStatus = status;
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    async deletar() {
      const pedido = this.pedidoParaExcluir;
      if (!pedido) return;
      this.excluindo = true;
      try {
        await api.delete(`/pedidos/${pedido.id}`);
        this.listaPedidos = this.listaPedidos.filter((p) => p.id !== pedido.id);
        notify.sucesso("Pedido excluído", `O pedido #${pedido.id} de ${pedido.nome} foi removido.`);
      } catch (e) {
        notify.erro("Erro ao excluir o pedido", e.message);
      } finally {
        this.excluindo = false;
        this.pedidoParaExcluir = null;
      }
    },
    async atualizarStatus(event, pedido) {
      const novoId = Number(event.target.value);
      const anterior = pedido.statusId;
      this.salvandoId = pedido.id;
      try {
        await api.patch(`/pedidos/${pedido.id}`, { statusId: novoId });
        pedido.statusId = novoId;
        const statusEncontrado = this.listaStatus.find((s) => s.id === novoId);
        const descricao = statusEncontrado ? statusEncontrado.descricao : `#${novoId}`;
        notify.info("Pedido atualizado", `O pedido #${pedido.id} agora está como "${descricao}".`);
      } catch (e) {
        event.target.value = anterior; // desfaz a troca visual
        notify.erro("Erro ao atualizar o pedido", e.message);
      } finally {
        this.salvandoId = null;
      }
    },
  },
  mounted() {
    this.carregar();
  },
};
</script>

<style scoped>
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.filtro {
  border: 2px solid var(--tema-200);
  background: #fff;
  color: var(--tema-800);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
}
.filtro span {
  display: inline-block;
  min-width: 1.4rem;
  margin-left: 0.25rem;
  padding: 0 0.35rem;
  border-radius: 999px;
  background: var(--tema-100);
  font-size: 0.78rem;
}
.filtro--ativo {
  background: var(--tema-700);
  border-color: var(--tema-700);
  color: #fff;
}
.filtro--ativo span {
  background: rgba(255, 255, 255, 0.25);
}
.tabela-caixa {
  background: #fff;
  border-radius: var(--raio-grande);
  box-shadow: 0 2px 14px rgba(59, 29, 18, 0.08);
}
.tabela-caixa thead th {
  background: var(--tema-900);
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  white-space: nowrap;
}
.tabela-caixa thead th:first-child {
  border-top-left-radius: var(--raio-grande);
}
.tabela-caixa thead th:last-child {
  border-top-right-radius: var(--raio-grande);
}
.miniatura {
  border-radius: 0.6rem;
  object-fit: cover;
  background: var(--tema-50);
}
.extras {
  min-width: 170px;
  max-width: 280px;
}
.etiqueta {
  margin: 0 0.25rem 0.25rem 0;
  font-weight: 700;
}
.etiqueta--adicional {
  background: var(--tema-100);
  color: var(--tema-800);
}
.etiqueta--bebida {
  background: #d6f0fb;
  color: #0d5675;
}
.obs {
  font-size: 0.8rem;
  color: #8a6a58;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.status-select {
  min-width: 150px;
  font-weight: 700;
  border-width: 2px;
}
.status-select--1 {
  background-color: #ffe3ee;
  border-color: #f2a8c4;
  color: #8f1a46;
}
.status-select--2 {
  background-color: #fff3cd;
  border-color: #f1d176;
  color: #6b4a00;
}
.status-select--3 {
  background-color: #d9ecff;
  border-color: #8dbaf0;
  color: #123d73;
}
.status-select--4 {
  background-color: #d8f3e2;
  border-color: #8fd3a9;
  color: #14532d;
}

/* Celular: cada pedido vira um cartão (sem rolagem horizontal) */
@media (max-width: 767.98px) {
  .tabela-caixa {
    background: transparent;
    box-shadow: none;
    overflow: visible;
  }
  .tabela-caixa table,
  .tabela-caixa tbody,
  .tabela-caixa tr,
  .tabela-caixa td {
    display: block;
    width: 100%;
  }
  .tabela-caixa thead {
    display: none;
  }
  .tabela-caixa tr {
    background: #fff;
    border-radius: var(--raio-grande);
    box-shadow: 0 2px 14px rgba(59, 29, 18, 0.08);
    margin-bottom: 1rem;
    padding: 0.4rem 0.9rem;
  }
  .tabela-caixa td {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    border: 0;
    border-bottom: 1px solid #f5e6dc;
    padding: 0.6rem 0;
    text-align: right !important;
    max-width: none;
    background: transparent;
  }
  .tabela-caixa td:last-child {
    border-bottom: 0;
  }
  .tabela-caixa td[data-label]::before {
    content: attr(data-label);
    flex: none;
    font-size: 0.75rem;
    font-weight: 800;
    text-transform: uppercase;
    color: var(--tema-600);
    text-align: left;
  }
  .extras {
    min-width: 0;
  }
  .acoes {
    justify-content: flex-end;
  }
}
</style>
