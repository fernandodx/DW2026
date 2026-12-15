<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
      <div>
        <p class="eyebrow mb-1">Acompanhe por aqui</p>
        <h1 class="h2 fw-bold mb-0">Pedidos</h1>
      </div>
      <router-link to="/" class="btn btn-brand fw-bold">
        <i class="bi bi-plus-lg me-1" aria-hidden="true"></i>Novo pedido
      </router-link>
    </div>

    <alert-component :message="aviso.message" :type="aviso.type" @dismiss="aviso.message = ''" />
    <alert-component :message="erro" type="error" @dismiss="erro = ''" />
    <loading-component v-if="carregando" message="Carregando seus pedidos..." />

    <div v-else-if="!pedidos.length" class="empty-state text-center">
      <i class="bi bi-receipt display-4 text-secondary" aria-hidden="true"></i>
      <h2 class="h5 fw-bold mt-3">Nenhum pedido por enquanto</h2>
      <p class="text-secondary">Escolha sua pizza favorita e faça o primeiro pedido.</p>
      <router-link to="/" class="btn btn-brand">Ver cardápio</router-link>
    </div>

    <div v-else class="table-responsive orders-table-wrap">
      <table class="table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Pedido</th>
            <th scope="col">Cliente e pizza</th>
            <th scope="col">Personalização</th>
            <th scope="col">Total</th>
            <th scope="col">Status</th>
            <th scope="col"><span class="visually-hidden">Ações</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pedido in pedidos" :key="pedido.id">
            <td class="fw-bold">#{{ pedido.id }}</td>
            <td>
              <div class="fw-bold">{{ pedido.nome }}</div>
              <div class="text-secondary small">{{ pedido.pizza.nome }} · {{ pedido.tamanho.nome }}</div>
            </td>
            <td class="small">
              <div>{{ pedido.borda.nome }}</div>
              <div v-if="pedido.complemento.length || pedido.bebidas.length" class="text-secondary">
                {{ nomesOpcionais(pedido) }}
              </div>
            </td>
            <td class="fw-bold">{{ moeda(pedido.total) }}</td>
            <td>
              <select
                class="form-select form-select-sm status-select"
                :value="pedido.statusId"
                :disabled="pedidoEmAcao === pedido.id"
                :aria-label="`Alterar status do pedido ${pedido.id}`"
                @change="atualizarStatus($event, pedido)"
              >
                <option v-for="status in statusPedidos" :key="status.id" :value="status.id">
                  {{ status.descricao }}
                </option>
              </select>
            </td>
            <td class="text-end">
              <button
                type="button"
                class="btn btn-outline-danger btn-sm"
                :disabled="pedidoEmAcao === pedido.id"
                :aria-label="`Excluir pedido ${pedido.id}`"
                @click="deletar(pedido)"
              >
                <span
                  v-if="pedidoEmAcao === pedido.id"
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
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidosView",
  components: { AlertComponent, LoadingComponent },
  data() {
    return {
      pedidos: [],
      statusPedidos: [],
      carregando: true,
      erro: "",
      aviso: { message: "", type: "info" },
      pedidoEmAcao: null,
    };
  },
  methods: {
    async consultarPedidos() {
      try {
        const [pedidosResponse, statusResponse] = await Promise.all([
          fetch(`${this.$apiUrl}/pedidos`),
          fetch(`${this.$apiUrl}/status_pedido`),
        ]);
        if (!pedidosResponse.ok || !statusResponse.ok) {
          throw new Error("Não foi possível carregar a lista de pedidos.");
        }
        [this.pedidos, this.statusPedidos] = await Promise.all([
          pedidosResponse.json(),
          statusResponse.json(),
        ]);
      } catch (error) {
        this.erro = error.message;
      } finally {
        this.carregando = false;
      }
    },
    async deletar(pedido) {
      this.erro = "";
      this.pedidoEmAcao = pedido.id;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${pedido.id}`, {
          method: "DELETE",
        });
        if (!response.ok) {
          const resultado = await response.json();
          throw new Error(resultado.message || "Não foi possível excluir o pedido.");
        }
        this.pedidos = this.pedidos.filter((item) => item.id !== pedido.id);
        this.aviso = { message: `Pedido #${pedido.id} excluído.`, type: "success" };
      } catch (error) {
        this.erro = error.message;
      } finally {
        this.pedidoEmAcao = null;
      }
    },
    async atualizarStatus(event, pedido) {
      this.erro = "";
      this.pedidoEmAcao = pedido.id;
      const statusId = Number(event.target.value);
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${pedido.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId }),
        });
        const resultado = await response.json();
        if (!response.ok) {
          throw new Error(resultado.message || "Não foi possível atualizar o pedido.");
        }
        pedido.statusId = resultado.statusId;
        const status = this.statusPedidos.find((item) => item.id === resultado.statusId);
        this.aviso = {
          message: `Status do pedido #${pedido.id} atualizado para ${status.descricao}.`,
          type: "success",
        };
      } catch (error) {
        event.target.value = pedido.statusId;
        this.erro = error.message;
      } finally {
        this.pedidoEmAcao = null;
      }
    },
    nomesOpcionais(pedido) {
      return [...pedido.complemento, ...pedido.bebidas]
        .map((item) => item.nome)
        .join(", ");
    },
    moeda(valor) {
      return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
  },
  mounted() {
    const pedidoCriado = sessionStorage.getItem("pedidoCriado");
    if (pedidoCriado) {
      this.aviso = { message: pedidoCriado, type: "success" };
      sessionStorage.removeItem("pedidoCriado");
    }
    this.consultarPedidos();
  },
};
</script>

<style scoped>
.eyebrow {
  color: #b94720;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.empty-state,
.orders-table-wrap {
  padding: 1.5rem;
  border-radius: 1rem;
  background: white;
  box-shadow: 0 0.4rem 1.4rem rgb(42 33 29 / 8%);
}

.table thead th {
  color: #6b5347;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.status-select {
  min-width: 150px;
}
</style>
