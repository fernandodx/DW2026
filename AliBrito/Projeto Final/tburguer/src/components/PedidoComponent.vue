<template>
  <section class="card mx-auto" style="max-width: 760px">
    <img
      :src="pizza.photo"
      :alt="pizza.name"
      class="card-img-top pizza-preview"
    />
    <div class="card-body p-4 p-md-5 text-start">
      <div class="d-flex flex-wrap justify-content-between align-items-start">
        <div>
          <p class="text-pizza fw-bold text-uppercase small mb-1">
            Sua escolha
          </p>
          <h2 class="h3 card-title">{{ pizza.name }}</h2>
        </div>
        <span v-if="pizza.limited" class="badge text-bg-danger"
          >Edição limitada</span
        >
      </div>
      <p class="text-muted">{{ pizza.description }}</p>

      <LoadingComponent v-if="loadingOptions" label="Carregando opções..." />
      <div v-else-if="optionsError" class="alert alert-danger" role="alert">
        {{ optionsError }}
      </div>
      <form v-else @submit.prevent="criarPedido">
        <AlertComponent
          type="warning"
          message="Campos obrigatórios: nome, telefone, tamanho, borda e endereço de entrega."
          :inline="true"
          @dismiss="requiredFieldsVisible = false"
          v-if="requiredFieldsVisible"
        />
        <div class="mb-3">
          <label for="customer-name" class="form-label fw-bold"
            >Seu nome <span class="text-pizza">*</span></label
          >
          <input
            id="customer-name"
            v-model.trim="customerName"
            class="form-control"
            autocomplete="name"
            placeholder="Como podemos chamar você?"
            required
          />
        </div>

        <div class="row">
          <div class="col-md-6 mb-3">
            <label for="customer-phone" class="form-label fw-bold"
              >Telefone <span class="text-pizza">*</span></label
            >
            <input
              id="customer-phone"
              v-model.trim="customerPhone"
              class="form-control"
              type="tel"
              autocomplete="tel"
              placeholder="(11) 99999-9999"
              required
            />
          </div>
          <div class="col-md-6 mb-3">
            <label for="pizza-size" class="form-label fw-bold"
              >Tamanho <span class="text-pizza">*</span></label
            >
            <select
              id="pizza-size"
              v-model="selectedSize"
              class="form-select"
              required
            >
              <option disabled value="">Selecione o tamanho</option>
              <option v-for="size in sizes" :key="size.id" :value="size">
                {{ size.name }} — {{ formatPrice(pizza.basePrice + size.priceAdjustment) }}
              </option>
            </select>
          </div>
        </div>

        <div class="mb-3">
          <label for="crust" class="form-label fw-bold"
            >Tipo de borda <span class="text-pizza">*</span></label
          >
          <select id="crust" v-model="selectedCrust" class="form-select" required>
            <option disabled value="">Selecione a borda</option>
            <option v-for="crust in crusts" :key="crust.id" :value="crust">
              {{ crust.name
              }}{{ crust.extraPrice ? ` (+${formatPrice(crust.extraPrice)})` : "" }}
            </option>
          </select>
        </div>

        <fieldset class="mb-3">
          <legend class="form-label fw-bold">Adicionais</legend>
          <div
            v-for="topping in toppings"
            :key="topping.id"
            class="form-check d-flex justify-content-between"
          >
            <label class="form-check-label" :for="`topping-${topping.id}`">
              <input
                :id="`topping-${topping.id}`"
                v-model="selectedToppings"
                class="form-check-input me-2"
                type="checkbox"
                :value="topping"
              />
              {{ topping.name }}
            </label>
            <span class="text-muted">{{ formatPrice(topping.price) }}</span>
          </div>
        </fieldset>

        <fieldset class="mb-3">
          <legend class="form-label fw-bold">Bebidas</legend>
          <div
            v-for="beverage in beverages"
            :key="beverage.id"
            class="form-check d-flex justify-content-between"
          >
            <label class="form-check-label" :for="`beverage-${beverage.id}`">
              <input
                :id="`beverage-${beverage.id}`"
                v-model="selectedBeverages"
                class="form-check-input me-2"
                type="checkbox"
                :value="beverage"
              />
              {{ beverage.name }}
            </label>
            <span class="text-muted">{{ formatPrice(beverage.price) }}</span>
          </div>
        </fieldset>

        <div class="mb-4">
          <label for="delivery-address" class="form-label fw-bold"
            >Endereço de entrega <span class="text-pizza">*</span></label
          >
          <textarea
            id="delivery-address"
            v-model.trim="address"
            class="form-control"
            rows="2"
            autocomplete="street-address"
            placeholder="Rua, número, bairro e complemento"
            required
          ></textarea>
        </div>

        <div class="mb-4">
          <label for="order-notes" class="form-label fw-bold"
            >Observações <span class="text-muted fw-normal">(opcional)</span></label
          >
          <textarea
            id="order-notes"
            v-model.trim="notes"
            class="form-control"
            rows="2"
            placeholder="Alguma instrução especial?"
          ></textarea>
        </div>

        <div class="order-total d-flex justify-content-between align-items-center">
          <span class="fw-bold">Total</span>
          <strong class="h4 mb-0">{{ formatPrice(total) }}</strong>
        </div>
        <button
          class="btn btn-pizza btn-lg w-100 mt-3"
          type="submit"
          :disabled="saving"
        >
          <span
            v-if="saving"
            class="spinner-border spinner-border-sm me-2"
            aria-hidden="true"
          ></span>
          {{ saving ? "Enviando pedido..." : "Confirmar pedido" }}
        </button>
        <p class="small text-muted mt-3 mb-0">
          <span class="text-pizza">*</span> Campos obrigatórios.
        </p>
      </form>
    </div>
  </section>
</template>

<script>
import LoadingComponent from "./LoadingComponent.vue";
import AlertComponent from "./AlertComponent.vue";
import { apiRequest, getApiErrorMessage } from "@/services/api";

export default {
  name: "PedidoComponent",
  components: { AlertComponent, LoadingComponent },
  inject: ["notify"],
  props: {
    pizza: { type: Object, required: true },
  },
  data() {
    return {
      sizes: [],
      crusts: [],
      toppings: [],
      beverages: [],
      selectedSize: "",
      selectedCrust: "",
      selectedToppings: [],
      selectedBeverages: [],
      customerName: "",
      customerPhone: "",
      address: "",
      notes: "",
      loadingOptions: true,
      optionsError: "",
      requiredFieldsVisible: true,
      saving: false,
    };
  },
  computed: {
    total() {
      const sizePrice = this.selectedSize
        ? this.pizza.basePrice + this.selectedSize.priceAdjustment
        : 0;
      const crustPrice = this.selectedCrust
        ? this.selectedCrust.extraPrice
        : 0;
      const toppingPrice = this.selectedToppings.reduce(
        (sum, topping) => sum + topping.price,
        0
      );
      const beveragePrice = this.selectedBeverages.reduce(
        (sum, beverage) => sum + beverage.price,
        0
      );
      return sizePrice + crustPrice + toppingPrice + beveragePrice;
    },
  },
  async mounted() {
    await this.carregarOpcoes();
  },
  methods: {
    async carregarOpcoes() {
      this.loadingOptions = true;
      this.optionsError = "";
      try {
        const [sizes, crusts, toppings, beverages] = await Promise.all([
          apiRequest("/sizes"),
          apiRequest("/crusts"),
          apiRequest("/toppings"),
          apiRequest("/beverages"),
        ]);
        this.sizes = sizes;
        this.crusts = crusts;
        this.toppings = toppings;
        this.beverages = beverages;
        this.selectedSize = sizes[0] || "";
        this.selectedCrust = crusts[0] || "";
      } catch (error) {
        this.optionsError = "Não foi possível carregar as opções do pedido.";
        this.notify({
          type: "danger",
          message: `Não foi possível carregar as opções: ${getApiErrorMessage(error)}`,
        });
      } finally {
        this.loadingOptions = false;
      }
    },
    formatPrice(value) {
      return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(value);
    },
    async criarPedido() {
      if (
        !this.customerName ||
        !this.customerPhone ||
        !this.selectedSize ||
        !this.selectedCrust ||
        !this.address
      ) {
        this.notify({
          type: "warning",
          message:
            "Preencha os campos obrigatórios: nome, telefone, tamanho, borda e endereço.",
        });
        return;
      }

      this.saving = true;
      const order = {
        customerName: this.customerName,
        customerPhone: this.customerPhone,
        address: this.address,
        pizza: this.pizza,
        size: this.selectedSize,
        crust: this.selectedCrust,
        toppings: this.selectedToppings,
        beverages: this.selectedBeverages,
        notes: this.notes,
        total: Number(this.total.toFixed(2)),
        status: "Recebido",
        createdAt: new Date().toISOString(),
      };

      try {
        await apiRequest("/orders", {
          method: "POST",
          body: JSON.stringify(order),
        });
        this.notify({
          type: "success",
          message: "Pedido criado! Você já pode acompanhar na lista de pedidos.",
        });
        await this.$router.push("/pedidos");
      } catch (error) {
        this.notify({
          type: "danger",
          message: `Não foi possível criar o pedido: ${getApiErrorMessage(error)}`,
        });
      } finally {
        this.saving = false;
      }
    },
  },
};
</script>

<style scoped>
.pizza-preview {
  height: 260px;
  object-fit: cover;
}

.order-total {
  border-top: 1px solid #eadbc6;
  padding-top: 1rem;
}

@media (max-width: 575px) {
  .pizza-preview {
    height: 200px;
  }
}
</style>
