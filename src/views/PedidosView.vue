<template>
  <main class="container page-section">
    <div class="section-heading">
      <div>
        <span class="section-eyebrow">ACOMPANHE SUAS COMPRAS</span>
        <h1>Meus pedidos</h1>
        <p>Consulte, atualize ou exclua os pedidos registrados.</p>
      </div>
      <router-link to="/" class="btn btn-primary">
        <i class="bi bi-plus-lg me-1"></i> Novo pedido
      </router-link>
    </div>

    <AlertComponent
      :show="!!alert.message"
      :type="alert.type"
      :message="alert.message"
      @close="alert.message = ''"
    />
    <LoadingComponent :show="loading" message="Consultando pedidos..." />

    <div v-if="!loading && orders.length" class="orders-list">
      <article v-for="order in orders" :key="order.id" class="order-card">
        <img :src="order.productImage" :alt="order.productName" />
        <div class="order-info">
          <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
            <span class="order-number">Pedido #{{ order.id }}</span>
            <span class="status-badge" :class="statusClass(order.status)">
              {{ order.status }}
            </span>
          </div>
          <h2>{{ order.productName }}</h2>
          <p class="mb-1">{{ order.customerName }} · {{ order.email }}</p>
          <small class="text-secondary">
            {{ formatDate(order.createdAt) }} · {{ order.quantity }} unidade(s)
          </small>
        </div>
        <div class="order-actions">
          <strong>R$ {{ money(order.total) }}</strong>
          <div class="d-flex gap-2 mt-2">
            <button
              v-if="auth.user && auth.user.role === 'ADMIN'"
              class="btn btn-outline-primary btn-sm"
              type="button"
              :disabled="updatingId === order.id || order.status === 'Entregue'"
              :aria-label="`Atualizar status do pedido ${order.id}`"
              title="Avançar status"
              @click="advanceStatus(order)"
            >
              <span
                v-if="updatingId === order.id"
                class="spinner-border spinner-border-sm"
                aria-hidden="true"
              ></span>
              <i v-else class="bi bi-arrow-repeat"></i>
            </button>
            <button
              class="btn btn-outline-danger btn-sm"
              type="button"
              :disabled="deletingId === order.id"
              :aria-label="`Excluir pedido ${order.id}`"
              title="Excluir pedido"
              @click="deleteOrder(order.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </article>
    </div>
    <div v-else-if="!loading" class="empty-state">
      <i class="bi bi-bag"></i>
      <h3>Você ainda não possui pedidos</h3>
      <p>Explore nossos produtos e faça sua primeira compra.</p>
      <router-link to="/" class="btn btn-primary">Ver produtos</router-link>
    </div>
  </main>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { api } from "@/services/api";
import { auth } from "@/services/auth";

const ORDER_STATUSES = ["Recebido", "Em separação", "Enviado", "Entregue"];

export default {
  name: "PedidosView",
  components: { AlertComponent, LoadingComponent },
  data() {
    return {
      orders: [],
      auth,
      loading: false,
      updatingId: null,
      deletingId: null,
      alert: { type: "info", message: "" },
    };
  },
  methods: {
    async loadOrders() {
      this.loading = true;
      try {
        this.orders = await api.get("/orders?_sort=id&_order=desc");
      } catch (error) {
        this.alert = {
          type: "error",
          message: "Não foi possível consultar os pedidos. Verifique a API.",
        };
      } finally {
        this.loading = false;
      }
    },
    async deleteOrder(id) {
      if (!window.confirm(`Deseja realmente excluir o pedido #${id}?`)) return;

      this.deletingId = id;
      try {
        await api.delete(`/orders/${id}`);
        this.orders = this.orders.filter((order) => order.id !== id);
        this.alert = {
          type: "success",
          message: `Pedido #${id} excluído com sucesso.`,
        };
      } catch (error) {
        this.alert = {
          type: "error",
          message: `Não foi possível excluir o pedido #${id}.`,
        };
      } finally {
        this.deletingId = null;
      }
    },
    async advanceStatus(order) {
      const currentIndex = ORDER_STATUSES.indexOf(order.status);
      if (currentIndex < 0 || currentIndex >= ORDER_STATUSES.length - 1) return;

      const nextStatus = ORDER_STATUSES[currentIndex + 1];
      this.updatingId = order.id;
      try {
        await api.patch(`/orders/${order.id}`, { status: nextStatus });
        order.status = nextStatus;
        this.alert = {
          type: "success",
          message: `Pedido #${order.id} atualizado para "${nextStatus}".`,
        };
      } catch (error) {
        this.alert = {
          type: "error",
          message: `Não foi possível atualizar o pedido #${order.id}.`,
        };
      } finally {
        this.updatingId = null;
      }
    },
    money(value) {
      return Number(value).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      });
    },
    formatDate(value) {
      return new Date(value).toLocaleString("pt-BR");
    },
    statusClass(status) {
      return (
        {
          Recebido: "status-received",
          "Em separação": "status-progress",
          Enviado: "status-sent",
          Entregue: "status-done",
        }[status] || "status-received"
      );
    },
  },
  mounted() {
    if (this.$route.query.created) {
      this.alert = {
        type: "success",
        message:
          "Pedido criado com sucesso! Você já pode acompanhar o andamento por aqui.",
      };
    }
    this.loadOrders();
  },
};
</script>
