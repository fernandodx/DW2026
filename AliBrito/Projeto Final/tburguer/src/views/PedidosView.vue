<template>
  <section class="text-start">
    <div class="mb-4">
      <p class="text-pizza text-uppercase fw-bold small mb-1">Acompanhe seu pedido</p>
      <h1 class="h2 mb-1">Seus pedidos</h1>
      <p class="text-muted mb-0">
        Consulte os detalhes e acompanhe cada etapa do preparo.
      </p>
    </div>

    <LoadingComponent v-if="loading" label="Carregando seus pedidos..." />
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    <div v-else-if="!orders.length" class="empty-orders text-center py-5">
      <i class="bi bi-receipt display-4 text-pizza" aria-hidden="true"></i>
      <h2 class="h4 mt-3">Nenhum pedido por aqui ainda</h2>
      <p class="text-muted">Escolha uma pizza e faça seu primeiro pedido.</p>
      <router-link to="/menu" class="btn btn-pizza">Ver cardápio</router-link>
    </div>
    <div v-else class="d-grid gap-3">
      <article v-for="order in orders" :key="order.id" class="card">
        <div class="card-body p-4">
          <div
            class="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-3"
          >
            <div class="d-flex gap-3 align-items-start">
              <img
                :src="order.pizza.photo"
                :alt="order.pizza.name"
                class="order-image"
              />
              <div>
                <p class="small text-muted mb-1">
                  Pedido #{{ order.id }} · {{ formatDate(order.createdAt) }}
                </p>
                <h2 class="h5 mb-1">{{ order.pizza.name }}</h2>
                <p class="mb-1">
                  {{ order.size.name }} · {{ order.crust.name }}
                </p>
                <p class="small text-muted mb-1">
                  {{ order.customerName }} · {{ order.customerPhone }}
                </p>
                <p class="small text-muted mb-0">{{ order.address }}</p>
              </div>
            </div>
            <div class="text-md-end">
              <span class="badge status-badge mb-2">{{ order.status }}</span>
              <p class="h5 text-pizza mb-0">{{ formatPrice(order.total) }}</p>
            </div>
          </div>

          <div v-if="order.toppings.length || order.beverages.length" class="small mt-3">
            <strong>Adicionais: </strong>
            <span>{{ [...order.toppings, ...order.beverages].map((item) => item.name).join(", ") }}</span>
          </div>
          <p v-if="order.notes" class="small text-muted mt-2 mb-0">
            <strong>Observação: </strong>{{ order.notes }}
          </p>

          <div class="d-flex flex-wrap justify-content-end gap-2 mt-3">
            <label class="visually-hidden" :for="`status-${order.id}`"
              >Atualizar status do pedido {{ order.id }}</label
            >
            <select
              :id="`status-${order.id}`"
              class="form-select form-select-sm status-select"
              :value="order.status"
              :disabled="busyOrderId === order.id"
              @change="atualizarStatus(order, $event.target.value)"
            >
              <option
                v-for="status in statuses"
                :key="status.id"
                :value="status.name"
              >
                {{ status.name }}
              </option>
            </select>
            <button
              class="btn btn-outline-danger btn-sm"
              :disabled="busyOrderId === order.id"
              @click="deletarPedido(order)"
            >
              <span
                v-if="busyOrderId === order.id"
                class="spinner-border spinner-border-sm me-1"
                aria-hidden="true"
              ></span>
              <i v-else class="bi bi-trash me-1" aria-hidden="true"></i>
              Excluir
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import { apiRequest, getApiErrorMessage } from "@/services/api";

export default {
  name: "PedidosView",
  components: { LoadingComponent },
  inject: ["notify"],
  data() {
    return {
      orders: [],
      statuses: [],
      loading: true,
      error: "",
      busyOrderId: null,
    };
  },
  async mounted() {
    await this.carregarPedidos();
  },
  methods: {
    async carregarPedidos() {
      this.loading = true;
      this.error = "";
      try {
        const [orders, statuses] = await Promise.all([
          apiRequest("/orders?_sort=createdAt&_order=desc"),
          apiRequest("/statuses"),
        ]);
        this.orders = orders;
        this.statuses = statuses;
      } catch (error) {
        this.error = "Não foi possível carregar a lista de pedidos.";
        this.notify({
          type: "danger",
          message: `Erro ao consultar os pedidos: ${getApiErrorMessage(error)}`,
        });
      } finally {
        this.loading = false;
      }
    },
    async atualizarStatus(order, status) {
      this.busyOrderId = order.id;
      try {
        const updatedOrder = await apiRequest(`/orders/${order.id}`, {
          method: "PATCH",
          body: JSON.stringify({ status }),
        });
        this.orders = this.orders.map((item) =>
          item.id === order.id ? updatedOrder : item
        );
        this.notify({
          type: "success",
          message: `Pedido #${order.id} atualizado para "${status}".`,
        });
      } catch (error) {
        this.notify({
          type: "danger",
          message: `Não foi possível atualizar o pedido: ${getApiErrorMessage(error)}`,
        });
      } finally {
        this.busyOrderId = null;
      }
    },
    async deletarPedido(order) {
      if (!window.confirm(`Deseja excluir o pedido #${order.id}?`)) {
        return;
      }
      this.busyOrderId = order.id;
      try {
        await apiRequest(`/orders/${order.id}`, { method: "DELETE" });
        this.orders = this.orders.filter((item) => item.id !== order.id);
        this.notify({
          type: "success",
          message: `Pedido #${order.id} excluído.`,
        });
      } catch (error) {
        this.notify({
          type: "danger",
          message: `Não foi possível excluir o pedido: ${getApiErrorMessage(error)}`,
        });
      } finally {
        this.busyOrderId = null;
      }
    },
    formatPrice(value) {
      return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(value);
    },
    formatDate(value) {
      return new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
      }).format(new Date(value));
    },
  },
};
</script>

<style scoped>
.empty-orders {
  border: 1px dashed #d9c7af;
  border-radius: 1rem;
  background: #fffdf8;
}

.order-image {
  width: 5rem;
  height: 5rem;
  flex: 0 0 5rem;
  border-radius: 0.6rem;
  object-fit: cover;
}

.status-badge {
  background: var(--pizza-green);
  font-size: 0.85rem;
}

.status-select {
  width: auto;
  min-width: 10rem;
}

@media (max-width: 575px) {
  .order-image {
    width: 4rem;
    height: 4rem;
    flex-basis: 4rem;
  }
}
</style>
