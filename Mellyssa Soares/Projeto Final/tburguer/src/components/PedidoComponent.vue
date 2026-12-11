<template>
  <div class="card mx-auto" style="max-width: 700px">
    <img
      :src="cookie.foto"
      :alt="cookie.nome"
      class="card-img-top"
      style="height: 220px; object-fit: cover"
    />
    <div class="card-body">
      <h2 class="card-title h4">{{ cookie.nome }}</h2>
      <alerta-component
        tipo="informacao"
        mensagem="Preencha os campos obrigatórios: nome, tamanho e quantidade."
      />
      <alerta-component v-bind="alerta" />
      <form novalidate @submit.prevent="criarPedido">
        <fieldset :disabled="enviando">
          <div class="mb-3">
            <label for="nome-cliente" class="form-label fw-bold">Nome do cliente *</label>
            <input id="nome-cliente" v-model.trim="nomeCliente" type="text" required class="form-control" />
          </div>
          <div class="mb-3">
            <label for="tamanho-cookie" class="form-label fw-bold">Tamanho *</label>
            <select id="tamanho-cookie" v-model="tamanhoId" required class="form-select">
              <option value="" disabled>Selecione</option>
              <option v-for="tamanho in listaTamanhos" :key="tamanho.id" :value="tamanho.id">
                {{ tamanho.descricao }} — {{ formatarValor(tamanho.valorCentavos) }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label for="quantidade" class="form-label fw-bold">Quantidade *</label>
            <input id="quantidade" v-model.number="quantidade" type="number" min="1" step="1" required class="form-control" />
          </div>
          <p v-if="tamanhoSelecionado && quantidadeValida" class="fw-bold">
            Total: {{ formatarValor(totalCentavos) }}
          </p>
          <button type="submit" class="btn btn-vinho fw-bold w-100">
            <span v-if="enviando" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            {{ enviando ? "Criando pedido..." : "Confirmar pedido" }}
          </button>
        </fieldset>
      </form>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";
import formatarValor from "@/formatarValor";

export default {
  name: "PedidoComponent",
  components: { AlertaComponent },
  props: {
    cookie: { type: Object, required: true },
    listaTamanhos: { type: Array, required: true },
    tamanhoInicial: { type: [Number, String], default: "" },
    statusInicial: { type: Number, required: true },
  },
  data() {
    return {
      nomeCliente: "",
      tamanhoId: this.tamanhoInicial,
      quantidade: 1,
      enviando: false,
      alerta: {},
    };
  },
  computed: {
    tamanhoSelecionado() {
      return this.listaTamanhos.find((tamanho) => tamanho.id === this.tamanhoId);
    },
    quantidadeValida() {
      return Number.isSafeInteger(this.quantidade) && this.quantidade > 0 &&
        Number.isSafeInteger(this.totalCentavos);
    },
    totalCentavos() {
      return (this.tamanhoSelecionado?.valorCentavos || 0) * this.quantidade;
    },
  },
  methods: {
    formatarValor,
    async criarPedido() {
      if (this.enviando) return;

      const camposInvalidos = [];
      if (!this.nomeCliente) camposInvalidos.push("nome do cliente");
      if (!this.tamanhoSelecionado) camposInvalidos.push("tamanho");
      if (!this.quantidadeValida) camposInvalidos.push("quantidade (número inteiro positivo)");

      if (camposInvalidos.length) {
        this.alerta = {
          tipo: "aviso",
          mensagem: `Preencha: ${camposInvalidos.join(", ")}.`,
        };
        return;
      }

      this.enviando = true;
      this.alerta = {};

      try {
        const resposta = await fetch(`${this.$apiUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente,
            cookie: this.cookie,
            tamanho: this.tamanhoSelecionado,
            quantidade: this.quantidade,
            totalCentavos: this.totalCentavos,
            statusId: this.statusInicial,
          }),
        });
        if (!resposta.ok) throw new Error("Falha ao criar o pedido.");
      } catch {
        this.alerta = { tipo: "erro", mensagem: "Não foi possível criar o pedido." };
        return;
      } finally {
        this.enviando = false;
      }

      await this.$router.push({
        name: "pedidosview",
        state: { pedidoCriado: true },
      });
    },
  },
};
</script>
