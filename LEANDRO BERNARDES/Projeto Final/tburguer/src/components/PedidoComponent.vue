<template>
  <div class="mx-auto" style="max-width: 700px">
    <alerta-component
      :mensagem="alerta.mensagem"
      :tipo="alerta.tipo"
      @fechar="limparAlerta"
    />

    <div v-if="carregandoOpcoes" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Carregando opções...</span>
      </div>
      <p class="text-muted mt-2 mb-0">Carregando recipientes e adicionais...</p>
    </div>

    <div v-else class="card border-info-subtle shadow-sm">
      <img
        :src="
          burguer
            ? burguer.foto
            : 'https://images.unsplash.com/photo-1501443762994-82bd47bb820b?auto=format&fit=crop&w=1000&q=80'
        "
        :alt="burguer ? burguer.nome : 'Gelato artesanal'"
        class="card-img-top"
        style="height: 200px; object-fit: cover"
      />
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h2 class="card-title h4 mb-0">
            {{ burguer ? burguer.nome : "Selecione um gelato no menu" }}
          </h2>
          <span v-if="burguer" class="badge bg-success fs-6">
            R$ {{ burguer.valor }}
          </span>
        </div>
        <p v-if="burguer?.descricao" class="text-muted small">
          {{ burguer.descricao }}
        </p>

        <form @submit.prevent="criarPedido" novalidate>
          <div class="mb-3">
            <label class="form-label fw-bold">
              Nome do Cliente <span class="text-danger">*</span>
            </label>
            <input
              v-model.trim="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Seu Nome"
              :disabled="enviandoPedido"
            />
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">
              Recipiente / Formato <span class="text-danger">*</span>
            </label>
            <select
              v-model="pontoCarneSelecionado"
              class="form-select"
              :disabled="enviandoPedido"
            >
              <option value="">Selecione</option>
              <option
                v-for="ponto in listaPontosCarne"
                :key="ponto.id"
                :value="ponto"
              >
                {{ ponto.descricao }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Coberturas e Toppings</label>
            <div class="border rounded p-2">
              <div
                v-for="opcional in listaComplementos"
                :key="opcional.id"
                class="form-check"
              >
                <input
                  :id="`comp-${opcional.id}`"
                  :value="opcional"
                  v-model="listaComplementosSelecionados"
                  type="checkbox"
                  class="form-check-input"
                  :disabled="enviandoPedido"
                />
                <label :for="`comp-${opcional.id}`" class="form-check-label">
                  {{ opcional.nome }} (+R$ {{ opcional.valor }})
                </label>
              </div>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Milkshakes e Bebidas Geladas</label>
            <div class="border rounded p-2">
              <div
                v-for="bebida in listaBebidas"
                :key="bebida.id"
                class="form-check"
              >
                <input
                  :id="`beb-${bebida.id}`"
                  :value="bebida"
                  v-model="listaBebidasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                  :disabled="enviandoPedido"
                />
                <label :for="`beb-${bebida.id}`" class="form-check-label">
                  {{ bebida.nome }} (+R$ {{ bebida.valor }})
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            class="btn btn-primary fw-bold w-100"
            :disabled="enviandoPedido"
          >
            <span
              v-if="enviandoPedido"
              class="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
            {{ enviandoPedido ? "Enviando pedido..." : "Confirmar pedido" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "PedidoComponent",
  components: {
    AlertaComponent,
  },
  props: {
    burguer: { type: Object, default: null },
  },
  data() {
    return {
      listaPontosCarne: [],
      listaComplementos: [],
      listaBebidas: [],
      pontoCarneSelecionado: "",
      nomeCliente: "",
      listaComplementosSelecionados: [],
      listaBebidasSelecionadas: [],
      carregandoOpcoes: false,
      enviandoPedido: false,
      alerta: {
        mensagem: "",
        tipo: "info",
      },
    };
  },
  methods: {
    mostrarAlerta(mensagem, tipo = "info") {
      this.alerta = { mensagem, tipo };
    },
    limparAlerta() {
      this.alerta = { mensagem: "", tipo: "info" };
    },
    async getTiposPontos() {
      const response = await fetch("http://localhost:3000/tipos_pontos");
      if (!response.ok) {
        throw new Error("Falha ao buscar recipientes.");
      }
      this.listaPontosCarne = await response.json();
    },
    async getOpcionais() {
      const response = await fetch("http://localhost:3000/opcionais");
      if (!response.ok) {
        throw new Error("Falha ao buscar opcionais.");
      }
      const opcionais = await response.json();
      this.listaBebidas = opcionais.bebidas || [];
      this.listaComplementos = opcionais.complemento || [];
    },
    async carregarDadosIniciais() {
      this.carregandoOpcoes = true;
      this.limparAlerta();
      try {
        await Promise.all([this.getTiposPontos(), this.getOpcionais()]);
      } catch (error) {
        this.mostrarAlerta(
          "Não foi possível carregar as opções do pedido. Verifique se o servidor está rodando.",
          "danger"
        );
      } finally {
        this.carregandoOpcoes = false;
      }
    },
    validarFormulario() {
      if (!this.burguer) {
        this.mostrarAlerta(
          "Nenhum gelato selecionado. Volte ao cardápio e escolha um sabor.",
          "warning"
        );
        return false;
      }
      if (!this.nomeCliente) {
        this.mostrarAlerta(
          "Preencha o campo obrigatório: Nome do Cliente.",
          "warning"
        );
        return false;
      }
      if (!this.pontoCarneSelecionado) {
        this.mostrarAlerta(
          "Selecione o campo obrigatório: Recipiente / Formato.",
          "warning"
        );
        return false;
      }
      return true;
    },
    async criarPedido() {
      this.limparAlerta();
      if (!this.validarFormulario()) {
        return;
      }

      this.enviandoPedido = true;
      try {
        const response = await fetch("http://localhost:3000/pedidos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente,
            ponto: this.pontoCarneSelecionado,
            bebidas: Array.from(this.listaBebidasSelecionadas),
            complemento: Array.from(this.listaComplementosSelecionados),
            burguer: this.burguer,
            statusId: 5,
          }),
        });

        if (!response.ok) {
          throw new Error("Erro ao salvar pedido.");
        }

        this.mostrarAlerta(
          "Pedido criado com sucesso! Redirecionando para a lista de pedidos...",
          "success"
        );
        setTimeout(() => {
          this.$router.push("/pedidos");
        }, 900);
      } catch (error) {
        this.mostrarAlerta(
          "Não foi possível registrar o pedido. Tente novamente.",
          "danger"
        );
        this.enviandoPedido = false;
      }
    },
  },
  mounted() {
    this.carregarDadosIniciais();
  },
};
</script>