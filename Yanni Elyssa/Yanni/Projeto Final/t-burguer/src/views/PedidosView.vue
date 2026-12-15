<template>
  <div>
    <h1 class="h3 mb-4">Pedidos</h1>

    <div v-if="carregado && !listaPedidos.length" class="text-center py-5">
      <p class="text-muted">Você ainda não tem pedidos.</p>
      <router-link to="/" class="btn btn-gloss">Montar meu primeiro gloss</router-link>
    </div>

    <div class="row row-cols-1 row-cols-lg-2 g-4">
      <div v-for="pedido in listaPedidos" :key="pedido.id" class="col">
        <div class="card h-100">
          <div class="card-body">
            <div class="d-flex gap-3">
              <img
                :src="pedido.gloss.foto"
                :alt="pedido.gloss.nome"
                style="width: 96px; height: 72px; object-fit: cover; border-radius: 0.5rem"
              />
              <div class="flex-grow-1">
                <div class="d-flex justify-content-between">
                  <h2 class="h5 mb-0">{{ pedido.gloss.nome }}</h2>
                  <span class="badge badge-preco">{{ formatarMoeda(pedido.total) }}</span>
                </div>
                <p class="mb-0 small text-muted">Pedido #{{ pedido.id }} de {{ pedido.nome }}</p>
              </div>
            </div>

            <ul class="small mt-3 mb-3 ps-3">
              <li>Acabamento: {{ pedido.acabamento.descricao }}</li>
              <li>
                Aromas:
                {{ pedido.aromas.length ? pedido.aromas.map((a) => a.nome).join(", ") : "nenhum" }}
              </li>
              <li>
                Extras:
                {{ pedido.extras.length ? pedido.extras.map((e) => e.nome).join(", ") : "nenhum" }}
              </li>
            </ul>

            <label class="form-label small fw-bold mb-1" :for="'status' + pedido.id">Status</label>
            <select
              :id="'status' + pedido.id"
              class="form-select form-select-sm mb-3"
              :value="pedido.statusId"
              @change="alterarStatus(pedido, Number($event.target.value))"
            >
              <option v-for="s in listaStatus" :key="s.id" :value="s.id">
                {{ s.descricao }}
              </option>
            </select>

            <div class="d-flex gap-2">
              <button class="btn btn-outline-gloss btn-sm flex-grow-1" @click="editar(pedido)">
                Editar
              </button>
              <button class="btn btn-outline-danger btn-sm flex-grow-1" @click="excluir(pedido)">
                Excluir
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from "@/services/api";
import { notificarSucesso } from "@/store/feedback";
import { formatarMoeda } from "@/utils/formatar";

export default {
  name: "PedidosView",
  data() {
    return {
      listaPedidos: [],
      listaStatus: [],
      carregado: false,
    };
  },
  methods: {
    formatarMoeda,
    async carregar() {
      try {
        const [pedidos, status] = await Promise.all([
          api.get("/pedidos"),
          api.get("/status_pedido"),
        ]);
        this.listaPedidos = pedidos;
        this.listaStatus = status;
      } catch (e) {
        // erro já notificado pelo serviço de API
      } finally {
        this.carregado = true;
      }
    },
    editar(pedido) {
      this.$router.push({ path: "/config-pedido", query: { editar: pedido.id } });
    },
    async alterarStatus(pedido, novoStatusId) {
      try {
        const atualizado = await api.patch(`/pedidos/${pedido.id}`, { statusId: novoStatusId });
        pedido.statusId = atualizado.statusId;
        const status = this.listaStatus.find((s) => s.id === novoStatusId);
        notificarSucesso(`Pedido #${pedido.id} agora está: ${status.descricao}.`, {
          titulo: "Pedido modificado",
        });
      } catch (e) {
        this.carregar(); // volta o select para o valor real do servidor
      }
    },
    async excluir(pedido) {
      if (!window.confirm(`Excluir o pedido #${pedido.id} de ${pedido.nome}?`)) return;
      try {
        await api.delete(`/pedidos/${pedido.id}`);
        this.listaPedidos = this.listaPedidos.filter((p) => p.id !== pedido.id);
        notificarSucesso(`Pedido #${pedido.id} excluído.`, { titulo: "Pedido excluído" });
      } catch (e) {
        // erro já notificado pelo serviço de API
      }
    },
  },
  mounted() {
    this.carregar();
  },
};
</script>
