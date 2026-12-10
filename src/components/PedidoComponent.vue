<template>
  <div class="checkout-layout">
    <section class="checkout-product">
      <img :src="product.image" :alt="product.name" />
      <div>
        <span class="product-category">PRODUTO SELECIONADO</span>
        <h2>{{ product.name }}</h2>
        <p>{{ product.description }}</p>
        <strong>R$ {{ money(product.price) }}</strong>
      </div>
    </section>

    <form class="checkout-form" novalidate @submit.prevent="submitOrder">
      <h2>Finalize seu pedido</h2>
      <p>Confira seus dados e a quantidade antes de confirmar.</p>
      <AlertComponent
        :show="!!alert.message"
        :type="alert.type"
        :message="alert.message"
        @close="alert.message = ''"
      />
      <div class="mb-3">
        <label for="customer-name" class="form-label">Nome da conta</label>
        <input
          id="customer-name"
          :value="auth.user.name"
          class="form-control"
          readonly
        />
      </div>
      <div class="mb-3">
        <label for="customer-email" class="form-label">E-mail da conta</label>
        <input
          id="customer-email"
          :value="auth.user.email"
          class="form-control"
          readonly
        />
      </div>
      <div class="mb-3">
        <label for="quantity" class="form-label">
          Quantidade <span class="required">*</span>
        </label>
        <input
          id="quantity"
          v-model.number="quantity"
          type="number"
          min="1"
          :max="product.stock"
          class="form-control"
          required
        />
        <small class="text-secondary">
          Disponível em estoque: {{ product.stock }} unidade(s)
        </small>
      </div>
      <div class="mb-4">
        <label for="notes" class="form-label">Observações</label>
        <textarea
          id="notes"
          v-model.trim="notes"
          class="form-control"
          rows="3"
          placeholder="Alguma informação adicional?"
        ></textarea>
      </div>
      <div class="checkout-total">
        <span>Total do pedido</span>
        <strong>
          R$ {{ money(Number(product.price) * Number(quantity || 0)) }}
        </strong>
      </div>
      <button
        class="btn btn-primary btn-lg w-100 mt-3"
        type="submit"
        :disabled="loading"
      >
        <span
          v-if="loading"
          class="spinner-border spinner-border-sm me-2"
          aria-hidden="true"
        ></span>
        {{ loading ? "Registrando..." : "Confirmar pedido" }}
      </button>
      <p class="required-note mt-3 mb-0">
        <span class="required">*</span> Campos obrigatórios
      </p>
    </form>
  </div>
</template>

<script>
import AlertComponent from "./AlertComponent.vue";
import { api } from "@/services/api";
import { auth } from "@/services/auth";

export default {
  name: "PedidoComponent",
  components: { AlertComponent },
  props: { product: { type: Object, required: true } },
  emits: ["created"],
  data() {
    return {
      auth,
      quantity: 1,
      notes: "",
      loading: false,
      alert: { type: "info", message: "" },
    };
  },
  methods: {
    money(value) {
      return Number(value).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      });
    },
    async submitOrder() {
      if (!this.quantity) {
        this.alert = {
          type: "warning",
          message: "Informe a quantidade desejada.",
        };
        return;
      }

      if (
        !Number.isInteger(this.quantity) ||
        this.quantity < 1 ||
        this.quantity > Number(this.product.stock)
      ) {
        this.alert = {
          type: "warning",
          message: "A quantidade informada não está disponível em estoque.",
        };
        return;
      }

      this.loading = true;
      try {
        await api.post("/orders", {
          productId: this.product.id,
          quantity: Number(this.quantity),
          notes: this.notes,
        });
        this.$emit("created");
      } catch (error) {
        this.alert = {
          type: "error",
          message:
            error.message ||
            "Não foi possível registrar o pedido. Tente novamente.",
        };
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
