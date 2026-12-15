<template>
  <div class="mx-auto" style="max-width: 760px">
    <alert-component
      message="Campos obrigatórios: nome, tamanho da pizza e borda. Os acompanhamentos são opcionais."
      type="info"
      :dismissible="false"
    />
    <alert-component
      :message="erro"
      type="error"
      @dismiss="erro = ''"
    />
    <loading-component v-if="carregando" message="Preparando as opções do pedido..." />

    <div v-else class="card order-card">
      <div class="row g-0">
        <div class="col-md-4">
          <img :src="pizza.foto" :alt="pizza.nome" class="order-image" />
        </div>
        <div class="col-md-8">
          <div class="card-body p-4">
            <div class="d-flex justify-content-between align-items-start gap-3 mb-4">
              <div>
                <p class="eyebrow mb-1">Sua escolha</p>
                <h2 class="h4 fw-bold mb-0">{{ pizza.nome }}</h2>
              </div>
              <span v-if="pizza.eh_novidade" class="badge limited-badge">Edição limitada</span>
            </div>

            <form @submit.prevent="criarPedido">
              <div class="mb-3">
                <label for="nome-cliente" class="form-label fw-bold">Seu nome <span class="text-danger">*</span></label>
                <input
                  id="nome-cliente"
                  v-model.trim="nomeCliente"
                  type="text"
                  class="form-control"
                  placeholder="Como podemos chamar você?"
                  maxlength="80"
                  autocomplete="name"
                  required
                />
              </div>

              <div class="row g-3 mb-3">
                <div class="col-sm-6">
                  <label for="tamanho-pizza" class="form-label fw-bold">Tamanho <span class="text-danger">*</span></label>
                  <select id="tamanho-pizza" v-model="tamanhoSelecionado" class="form-select" required>
                    <option value="" disabled>Selecione o tamanho</option>
                    <option v-for="tamanho in tamanhos" :key="tamanho.id" :value="tamanho.id">
                      {{ tamanho.nome }} · {{ tamanho.descricao }}
                      <template v-if="tamanho.acrescimo"> (+{{ moeda(tamanho.acrescimo) }})</template>
                    </option>
                  </select>
                </div>
                <div class="col-sm-6">
                  <label for="borda-pizza" class="form-label fw-bold">Borda recheada <span class="text-danger">*</span></label>
                  <select id="borda-pizza" v-model="bordaSelecionada" class="form-select" required>
                    <option value="" disabled>Selecione a borda</option>
                    <option v-for="borda in bordas" :key="borda.id" :value="borda.id">
                      {{ borda.nome }}<template v-if="borda.valor"> (+{{ moeda(borda.valor) }})</template>
                    </option>
                  </select>
                </div>
              </div>

              <fieldset class="mb-3">
                <legend class="form-label fw-bold">Acompanhamentos <span class="text-secondary fw-normal">(opcional)</span></legend>
                <label
                  v-for="item in complementos"
                  :key="item.id"
                  class="option-row"
                >
                  <input v-model="complementosSelecionados" type="checkbox" :value="item.id" class="form-check-input" />
                  <span>{{ item.nome }}</span>
                  <span class="ms-auto text-secondary">{{ moeda(item.valor) }}</span>
                </label>
              </fieldset>

              <fieldset class="mb-4">
                <legend class="form-label fw-bold">Bebidas <span class="text-secondary fw-normal">(opcional)</span></legend>
                <label
                  v-for="item in bebidas"
                  :key="item.id"
                  class="option-row"
                >
                  <input v-model="bebidasSelecionadas" type="checkbox" :value="item.id" class="form-check-input" />
                  <span>{{ item.nome }}</span>
                  <span class="ms-auto text-secondary">{{ moeda(item.valor) }}</span>
                </label>
              </fieldset>

              <div class="d-flex justify-content-between align-items-center border-top pt-3 mb-3">
                <span class="fw-bold">Total estimado</span>
                <span class="h5 fw-bold text-brand mb-0">{{ moeda(totalEstimado) }}</span>
              </div>
              <button type="submit" class="btn btn-brand fw-bold w-100" :disabled="salvando">
                <span v-if="salvando" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                {{ salvando ? "Enviando pedido..." : "Confirmar pedido" }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidoComponent",
  components: { AlertComponent, LoadingComponent },
  props: {
    pizza: { type: Object, required: true },
  },
  data() {
    return {
      tamanhos: [],
      bordas: [],
      complementos: [],
      bebidas: [],
      tamanhoSelecionado: "",
      bordaSelecionada: "",
      nomeCliente: "",
      complementosSelecionados: [],
      bebidasSelecionadas: [],
      carregando: true,
      salvando: false,
      erro: "",
    };
  },
  computed: {
    totalEstimado() {
      const tamanho = this.tamanhos.find((item) => item.id === this.tamanhoSelecionado);
      const borda = this.bordas.find((item) => item.id === this.bordaSelecionada);
      const itensSelecionados = [
        ...this.complementos.filter((item) =>
          this.complementosSelecionados.includes(item.id),
        ),
        ...this.bebidas.filter((item) => this.bebidasSelecionadas.includes(item.id)),
      ];
      const opcionais = itensSelecionados
        .reduce((total, item) => total + Number(item.valor), 0);

      return (
        Number(this.pizza.valor) +
        Number(tamanho ? tamanho.acrescimo : 0) +
        Number(borda ? borda.valor : 0) +
        opcionais
      );
    },
  },
  methods: {
    async consultarOpcoes() {
      try {
        const [tamanhosResponse, bordasResponse, opcionaisResponse] = await Promise.all([
          fetch(`${this.$apiUrl}/tamanhos`),
          fetch(`${this.$apiUrl}/bordas`),
          fetch(`${this.$apiUrl}/opcionais`),
        ]);
        if (!tamanhosResponse.ok || !bordasResponse.ok || !opcionaisResponse.ok) {
          throw new Error("Não foi possível carregar as opções do pedido.");
        }
        const [tamanhos, bordas, opcionais] = await Promise.all([
          tamanhosResponse.json(),
          bordasResponse.json(),
          opcionaisResponse.json(),
        ]);
        this.tamanhos = tamanhos;
        this.bordas = bordas;
        this.complementos = opcionais.complemento;
        this.bebidas = opcionais.bebidas;
        this.bordaSelecionada = bordas.length ? bordas[0].id : "";
      } catch (error) {
        this.erro = error.message;
      } finally {
        this.carregando = false;
      }
    },
    async criarPedido() {
      this.erro = "";
      this.salvando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente,
            pizzaId: this.pizza.id,
            tamanhoId: this.tamanhoSelecionado,
            bordaId: this.bordaSelecionada,
            complementoIds: this.complementosSelecionados,
            bebidasIds: this.bebidasSelecionadas,
          }),
        });
        const resultado = await response.json();
        if (!response.ok) {
          throw new Error(resultado.message || "Não foi possível criar o pedido.");
        }
        sessionStorage.setItem("pedidoCriado", "Pedido criado com sucesso!");
        await this.$router.push("/pedidos");
      } catch (error) {
        this.erro = error.message;
      } finally {
        this.salvando = false;
      }
    },
    moeda(valor) {
      return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
  },
  mounted() {
    this.consultarOpcoes();
  },
};
</script>

<style scoped>
.order-card {
  overflow: hidden;
  border: 0;
  border-radius: 1rem;
  box-shadow: 0 0.4rem 1.4rem rgb(42 33 29 / 8%);
}

.order-image {
  width: 100%;
  height: 100%;
  min-height: 100%;
  object-fit: cover;
}

.eyebrow {
  color: #b94720;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.limited-badge {
  background: #9c3d1c;
  color: white;
}

.option-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.6rem 0;
  border-bottom: 1px solid #eee5db;
  cursor: pointer;
}

.form-check-input:checked {
  border-color: #b94720;
  background-color: #b94720;
}

.text-brand {
  color: #9c3d1c;
}

@media (max-width: 767.98px) {
  .order-image {
    height: 190px;
    min-height: 190px;
  }
}
</style>
