<template>
  <div class="mx-auto" style="max-width: 720px">
    <div v-if="carregando" class="text-center py-5">
      <div class="spinner-border text-danger" role="status"></div>
      <p class="text-muted mt-2">Carregando opções...</p>
    </div>

    <div v-else class="card shadow-sm">
      <img
        :src="pizza ? pizza.foto : '/img/banner.jpeg'"
        :alt="pizza ? pizza.nome : 'Pizza'"
        class="card-img-top"
        style="height: 210px; object-fit: cover"
      />
      <div class="card-body p-4">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h2 class="card-title h4 fw-bold mb-0">
            {{ pizza ? pizza.nome : "---" }}
          </h2>
          <span v-if="pizza" class="badge bg-success fs-6">
            Base: R$ {{ formatarPreco(pizza.valor) }}
          </span>
        </div>
        <p v-if="pizza" class="text-muted small mb-4">
          {{ pizza.descricao }}
        </p>

        <!-- Alerta Dinâmico -->
        <div
          v-if="mensagemAlerta"
          :class="`alert alert-${tipoAlerta} alert-dismissible fade show`"
          role="alert"
        >
          {{ mensagemAlerta }}
          <button
            type="button"
            class="btn-close"
            @click="mensagemAlerta = ''"
          ></button>
        </div>

        <form @submit.prevent="criarPedido">
          <div class="mb-3">
            <label class="form-label fw-bold">Nome do Cliente *</label>
            <input
              v-model.trim="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Digite seu nome"
            />
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Tipo de Massa / Tamanho *</label>
            <select v-model="massaSelecionada" class="form-select">
              <option value="" disabled>Selecione a massa e o tamanho</option>
              <option
                v-for="massa in listaMassas"
                :key="massa.id"
                :value="massa"
              >
                {{ massa.descricao }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Bordas Recheadas & Entradas</label>
            <div class="border rounded p-3 bg-light">
              <div
                v-for="opcional in listaComplementos"
                :key="opcional.id"
                class="form-check mb-2"
              >
                <input
                  :id="`comp-${opcional.id}`"
                  :value="opcional"
                  v-model="listaComplementosSelecionados"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="`comp-${opcional.id}`"
                  class="form-check-label d-flex justify-content-between w-100"
                >
                  <span>{{ opcional.nome }}</span>
                  <span class="text-success fw-semibold">
                    + R$ {{ formatarPreco(opcional.valor) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label fw-bold">Bebidas</label>
            <div class="border rounded p-3 bg-light">
              <div
                v-for="bebida in listaBebidas"
                :key="bebida.id"
                class="form-check mb-2"
              >
                <input
                  :id="`beb-${bebida.id}`"
                  :value="bebida"
                  v-model="listaBebidasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="`beb-${bebida.id}`"
                  class="form-check-label d-flex justify-content-between w-100"
                >
                  <span>{{ bebida.nome }}</span>
                  <span class="text-success fw-semibold">
                    + R$ {{ formatarPreco(bebida.valor) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <!-- Resumo do Valor Total -->
          <div class="alert alert-secondary d-flex justify-content-between align-items-center mb-4">
            <span class="fw-bold">Total do Pedido:</span>
            <span class="fs-5 fw-bold text-success">
              R$ {{ formatarPreco(valorTotal) }}
            </span>
          </div>

          <button
            type="submit"
            class="btn btn-danger fw-bold w-100 py-2"
            :disabled="enviando"
          >
            <span
              v-if="enviando"
              class="spinner-border spinner-border-sm me-2"
            ></span>
            <i v-else class="bi bi-check-circle me-1"></i>
            {{ enviando ? "Enviando pedido..." : "Confirmar Pedido" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PedidoComponent",
  props: {
    pizza: { type: Object, default: null },
  },
  data() {
    return {
      listaMassas: [],
      listaComplementos: [],
      listaBebidas: [],
      massaSelecionada: "",
      nomeCliente: "",
      listaComplementosSelecionados: [],
      listaBebidasSelecionadas: [],
      carregando: true,
      enviando: false,
      mensagemAlerta: "",
      tipoAlerta: "success",
    };
  },
  computed: {
    valorTotal() {
      const valorPizza = this.pizza ? Number(this.pizza.valor) : 0;
      const valorComplementos = this.listaComplementosSelecionados.reduce(
        (total, item) => total + Number(item.valor || 0),
        0
      );
      const valorBebidas = this.listaBebidasSelecionadas.reduce(
        (total, item) => total + Number(item.valor || 0),
        0
      );
      return valorPizza + valorComplementos + valorBebidas;
    },
  },
  methods: {
    formatarPreco(valor) {
      return Number(valor).toFixed(2).replace(".", ",");
    },
    exibirAlerta(mensagem, tipo = "success") {
      this.mensagemAlerta = mensagem;
      this.tipoAlerta = tipo;
    },
    async getTiposMassas() {
      const response = await fetch(`${this.$apiUrl}/tipos_massas`);
      this.listaMassas = await response.json();
    },
    async getOpcionais() {
      const response = await fetch(`${this.$apiUrl}/opcionais`);
      const opcionais = await response.json();
      this.listaBebidas = opcionais.bebidas || [];
      this.listaComplementos = opcionais.complemento || [];
    },
    async criarPedido() {
      if (!this.nomeCliente || !this.massaSelecionada) {
        this.exibirAlerta(
          "Por favor, preencha o nome do cliente e selecione o tipo de massa/tamanho.",
          "warning"
        );
        return;
      }

      this.enviando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente,
            massa: this.massaSelecionada,
            bebidas: Array.from(this.listaBebidasSelecionadas),
            complemento: Array.from(this.listaComplementosSelecionados),
            pizza: this.pizza,
            valorTotal: this.valorTotal,
            statusId: 1,
          }),
        });

        if (response.ok) {
          this.exibirAlerta(
            "Pedido realizado com sucesso! Redirecionando para a lista de pedidos...",
            "success"
          );
          setTimeout(() => {
            this.$router.push("/pedidos");
          }, 1500);
        } else {
          this.exibirAlerta("Erro ao registrar o pedido. Tente novamente.", "danger");
        }
      } catch (error) {
        this.exibirAlerta("Falha de conexão com o servidor.", "danger");
      } finally {
        this.enviando = false;
      }
    },
  },
  async mounted() {
    try {
      await Promise.all([this.getTiposMassas(), this.getOpcionais()]);
    } finally {
      this.carregando = false;
    }
  },
};
</script>