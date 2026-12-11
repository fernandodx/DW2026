<template>
  <main class="container page">
    <div class="page-heading"><span>Historico</span><h1>Meus pedidos</h1></div>

    <div v-if="loading" class="state"><i class="spinner"></i><p>Carregando pedidos...</p></div>
    <div v-else-if="error" class="state"><h2>Erro ao carregar</h2><p>{{ error }}</p></div>
    <div v-else-if="orders.length" class="order-list">
      <article v-for="order in orders" :key="order.id" class="order-card">
        <header>
          <div><span>Pedido</span><strong>#{{ order.id }}</strong></div>
          <div><span>Cliente</span><strong>{{ order.cliente || "Nao informado" }}</strong></div>
          <div><span>Data</span><strong>{{ formatDate(order.data) }}</strong></div>
        </header>

        <div class="order-body">
          <div class="order-products">
            <div v-for="product in order.produtos" :key="product.id" class="order-product">
              <img :src="product.imagem" :alt="product.nome" />
              <div><strong>{{ product.nome }}</strong><span>{{ product.quantidade }} unidade(s)</span></div>
            </div>
          </div>
          <aside>
            <span>Total do pedido</span>
            <strong>{{ formatPrice(order.valorTotal) }}</strong>
            <label>
              Status *
              <select
                v-model="order.status"
                :class="{ invalid: editingId === order.id && !order.status }"
                :disabled="updatingId === order.id"
              >
                <option value="">Selecione o status</option>
                <option>Pedido realizado</option>
                <option>Em processamento</option>
                <option>Enviado</option>
                <option>Entregue</option>
                <option>Cancelado</option>
              </select>
            </label>
            <div class="order-actions">
              <button :disabled="updatingId === order.id" class="update" @click="updateOrder(order)">
                {{ updatingId === order.id ? "Atualizando..." : "Atualizar" }}
              </button>
              <button :disabled="deletingId === order.id" class="delete" @click="deleteOrder(order.id)">
                {{ deletingId === order.id ? "Excluindo..." : "Excluir" }}
              </button>
            </div>
          </aside>
        </div>
      </article>
    </div>
    <div v-else class="state"><i class="bi bi-box-seam"></i><h2>Voce ainda nao fez pedidos</h2><router-link to="/">Ir para a loja</router-link></div>
  </main>
</template>

<script>
import { showAlert } from "@/store/cart";

export default {
  name: "PedidosView",
  data: () => ({ orders: [], loading: true, error: "", updatingId: null, deletingId: null, editingId: null }),
  methods: {
    async loadOrders() {
      this.loading = true;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`);
        if (!response.ok) throw new Error("Nao foi possivel carregar os pedidos.");
        this.orders = (await response.json()).sort((a, b) => b.id - a.id);
      } catch (error) {
        this.error = error.message;
        showAlert("error", error.message);
      } finally {
        this.loading = false;
      }
    },
    async updateOrder(order) {
      this.editingId = order.id;
      if (!order.status) {
        showAlert("warning", "Selecione o status do pedido.");
        return;
      }
      this.updatingId = order.id;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${order.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: order.status }),
        });
        if (!response.ok) throw new Error("Nao foi possivel atualizar o pedido.");
        showAlert("success", `Pedido #${order.id} atualizado com sucesso.`);
      } catch (error) {
        showAlert("error", error.message);
      } finally {
        this.updatingId = null;
      }
    },
    async deleteOrder(id) {
      this.deletingId = id;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${id}`, { method: "DELETE" });
        if (!response.ok) throw new Error("Nao foi possivel excluir o pedido.");
        this.orders = this.orders.filter((order) => order.id !== id);
        showAlert("success", `Pedido #${id} excluido com sucesso.`);
      } catch (error) {
        showAlert("error", error.message);
      } finally {
        this.deletingId = null;
      }
    },
    formatDate(value) {
      return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
    },
    formatPrice(value) {
      return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
    },
  },
  mounted() {
    this.loadOrders();
  },
};
</script>

<style scoped>
.page{min-height:520px;padding-top:44px}.page-heading span{color:#1769aa;font-size:12px;font-weight:900;text-transform:uppercase}.page-heading h1{margin:5px 0 24px;color:#0b1f3a}.order-list{display:grid;gap:16px}.order-card{background:#fff;border:1px solid #e2eaf3;border-radius:12px;overflow:hidden}.order-card header{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;padding:14px 18px;background:#f7f9fc;border-bottom:1px solid #e7edf4}.order-card header div{display:flex;flex-direction:column}.order-card header span{color:#697386;font-size:11px}.order-body{display:grid;grid-template-columns:1fr 220px;gap:20px;padding:18px}.order-products{display:grid;gap:10px}.order-product{display:flex;align-items:center;gap:12px}.order-product img{width:64px;height:54px;object-fit:cover;border-radius:7px}.order-product div{display:flex;flex-direction:column}.order-product span{color:#697386;font-size:12px}.order-body aside{display:flex;flex-direction:column;align-items:flex-end;border-left:1px solid #edf1f6;padding-left:18px}.order-body aside>strong{color:#0b1f3a;font-size:21px;margin:4px 0 12px}.order-body label{width:100%;font-size:12px;font-weight:800;color:#697386}.order-body select{width:100%;height:38px;margin-top:5px;border:1px solid #dfe6ef;border-radius:7px}.order-body select.invalid{border:2px solid #dc3545}.order-actions{display:flex;gap:8px;width:100%;margin-top:10px}.order-actions button{flex:1;height:38px;border:0;border-radius:7px;font-weight:800}.update{background:#1769aa;color:#fff}.delete{background:#fff1f1;color:#dc3545}.state{padding:70px;text-align:center;background:#fff;border:1px solid #e2eaf3;border-radius:12px;color:#697386}.state i{font-size:42px;color:#1769aa}.state a{display:inline-block;margin-top:10px;background:#1769aa;color:#fff;border-radius:8px;padding:11px 16px;font-weight:800}.spinner{display:inline-block;width:28px;height:28px;border:3px solid #dfe7f0;border-top-color:#1769aa;border-radius:50%;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}@media(max-width:600px){.order-card header{grid-template-columns:1fr 1fr}.order-card header div:last-child{grid-column:1/-1}.order-body{grid-template-columns:1fr}.order-body aside{align-items:flex-start;border-left:0;border-top:1px solid #edf1f6;padding:14px 0 0}}
</style>
