<template>
  <div class="mx-auto" style="max-width: 740px">
    <div class="card tgelato-order-card overflow-hidden">
      <div class="position-relative">
        <img
          :src="gelato ? gelato.foto : '/img/banner_gelateria.jpg'"
          :alt="gelato ? gelato.nome : 'Gelato artesanal'"
          class="card-img-top"
          style="height: 230px; object-fit: cover"
        />
        <span
          v-if="gelato && gelato.limitado"
          class="badge rounded-pill tgelato-badge-limitado position-absolute top-0 start-0 m-3 px-3 py-2"
        >
          <i class="bi bi-stars me-1" aria-hidden="true"></i>
          Edição Limitada
        </span>
      </div>

      <div class="card-body p-4">
        <div
          class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3"
        >
          <div>
            <span
              v-if="gelato && gelato.categoria"
              class="badge tgelato-badge-categoria mb-1"
            >
              {{ gelato.categoria }}
            </span>
            <h3 class="card-title h4 fw-bold mb-0">
              {{ gelato ? gelato.nome : "---" }}
            </h3>
          </div>
          <span v-if="gelato" class="badge bg-success fs-6">
            Base: R$ {{ formatarValor(gelato.valor) }}
          </span>
        </div>

        <p v-if="gelato && gelato.descricao" class="text-muted small mb-4">
          {{ gelato.descricao }}
        </p>

        <loading-component
          v-if="carregandoOpcoes"
          message="Carregando recipientes, coberturas e bebidas..."
          :inline="true"
          class="mb-3"
        />

        <div v-if="erroOpcoes" class="mb-3">
          <alert-message-component
            type="error"
            title="Erro ao carregar opções"
            :message="erroOpcoes"
            :dismissible="false"
          />
          <button
            type="button"
            class="btn btn-outline-secondary btn-sm mt-2"
            @click="carregarOpcoes"
          >
            <i class="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>
            Recarregar opções
          </button>
        </div>

        <div v-if="alertaFormulario.visivel" class="mb-3">
          <alert-message-component
            :type="alertaFormulario.tipo"
            :title="alertaFormulario.titulo"
            :message="alertaFormulario.mensagem"
            :items="alertaFormulario.itens"
            @close="alertaFormulario.visivel = false"
          />
        </div>

        <form v-if="!carregandoOpcoes" @submit.prevent="criarPedido" novalidate>
          <p class="text-muted small mb-3">
            Campos marcados com <span class="text-danger fw-bold">*</span> são
            obrigatórios.
          </p>

          <div class="mb-3">
            <label for="nome-cliente" class="form-label fw-bold">
              Nome do Cliente <span class="text-danger">*</span>
            </label>
            <input
              id="nome-cliente"
              v-model.trim="nomeCliente"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': tentouEnviar && !nomeValido }"
              placeholder="Digite seu nome completo"
              required
            />
            <div class="invalid-feedback">
              Informe o nome do cliente para identificar o pedido.
            </div>
          </div>

          <div class="mb-3">
            <label for="recipiente-select" class="form-label fw-bold">
              Recipiente / Casquinha <span class="text-danger">*</span>
            </label>
            <select
              id="recipiente-select"
              v-model="recipienteSelecionado"
              class="form-select"
              :class="{ 'is-invalid': tentouEnviar && !recipienteValido }"
              required
            >
              <option value="" disabled>
                Selecione como deseja servir o gelato
              </option>
              <option
                v-for="recipiente in listaRecipientes"
                :key="recipiente.id"
                :value="recipiente"
              >
                {{ recipiente.descricao }}
                <template v-if="recipiente.adicional > 0">
                  (+ R$ {{ formatarValor(recipiente.adicional) }})
                </template>
                <template v-else>(Sem custo adicional)</template>
              </option>
            </select>
            <div class="invalid-feedback">
              Selecione o recipiente ou casquinha desejado.
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">
              Coberturas e Toppings
              <span class="text-muted fw-normal small">(Opcional)</span>
            </label>
            <div class="border rounded-3 p-3 bg-light">
              <div
                v-for="cobertura in listaCoberturas"
                :key="cobertura.id"
                class="form-check mb-2"
              >
                <input
                  :id="`cobertura-${cobertura.id}`"
                  :value="cobertura"
                  v-model="coberturasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="`cobertura-${cobertura.id}`"
                  class="form-check-label d-flex justify-content-between align-items-center w-100"
                >
                  <span>{{ cobertura.nome }}</span>
                  <span class="text-muted small fw-semibold">
                    + R$ {{ formatarValor(cobertura.valor) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">
              Bebidas &amp; Cafés
              <span class="text-muted fw-normal small">(Opcional)</span>
            </label>
            <div class="border rounded-3 p-3 bg-light">
              <div
                v-for="bebida in listaBebidas"
                :key="bebida.id"
                class="form-check mb-2"
              >
                <input
                  :id="`bebida-${bebida.id}`"
                  :value="bebida"
                  v-model="bebidasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="`bebida-${bebida.id}`"
                  class="form-check-label d-flex justify-content-between align-items-center w-100"
                >
                  <span>{{ bebida.nome }}</span>
                  <span class="text-muted small fw-semibold">
                    + R$ {{ formatarValor(bebida.valor) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <label for="observacoes-input" class="form-label fw-bold">
              Observações
              <span class="text-muted fw-normal small">(Opcional)</span>
            </label>
            <textarea
              id="observacoes-input"
              v-model.trim="observacoes"
              rows="2"
              class="form-control"
              placeholder="Ex.: Sem castanhas, enviar colher extra..."
            ></textarea>
          </div>

          <div
            class="d-flex justify-content-between align-items-center p-3 rounded-3 mb-4 tgelato-resumo"
          >
            <span class="fw-bold">Total Estimado do Pedido</span>
            <span class="fs-5 fw-bold text-success">
              R$ {{ formatarValor(valorTotal) }}
            </span>
          </div>

          <button
            type="submit"
            class="btn tgelato-btn-submit fw-bold w-100 py-2"
            :disabled="enviandoPedido || Boolean(erroOpcoes)"
          >
            <span
              v-if="enviandoPedido"
              class="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
            {{ enviandoPedido ? "Enviando pedido..." : "Confirmar Pedido" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import AlertMessageComponent from "@/components/AlertMessageComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { showAlert } from "@/services/alertStore";
import { apiService } from "@/services/api";

export default {
  name: "PedidoComponent",
  components: {
    AlertMessageComponent,
    LoadingComponent,
  },
  props: {
    gelato: { type: Object, default: null },
  },
  data() {
    return {
      listaRecipientes: [],
      listaCoberturas: [],
      listaBebidas: [],
      recipienteSelecionado: "",
      nomeCliente: "",
      coberturasSelecionadas: [],
      bebidasSelecionadas: [],
      observacoes: "",
      carregandoOpcoes: false,
      erroOpcoes: "",
      enviandoPedido: false,
      tentouEnviar: false,
      alertaFormulario: {
        visivel: false,
        tipo: "warning",
        titulo: "",
        mensagem: "",
        itens: [],
      },
    };
  },
  computed: {
    nomeValido() {
      return this.nomeCliente.trim().length > 0;
    },
    recipienteValido() {
      return Boolean(
        this.recipienteSelecionado && this.recipienteSelecionado.id
      );
    },
    valorTotal() {
      const base = Number(this.gelato?.valor || 0);
      const adicionalRecipiente = Number(
        this.recipienteSelecionado?.adicional || 0
      );
      const totalCoberturas = this.coberturasSelecionadas.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      const totalBebidas = this.bebidasSelecionadas.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      return base + adicionalRecipiente + totalCoberturas + totalBebidas;
    },
  },
  methods: {
    formatarValor(valor) {
      return Number(valor || 0)
        .toFixed(2)
        .replace(".", ",");
    },
    exibirAlertaFormulario({ tipo, titulo, mensagem, itens = [] }) {
      this.alertaFormulario = {
        visivel: true,
        tipo,
        titulo,
        mensagem,
        itens,
      };
    },
    async carregarOpcoes() {
      this.carregandoOpcoes = true;
      this.erroOpcoes = "";
      try {
        const [recipientes, opcionais] = await Promise.all([
          apiService.getTiposRecipientes(),
          apiService.getOpcionais(),
        ]);
        this.listaRecipientes = Array.isArray(recipientes) ? recipientes : [];
        this.listaCoberturas = Array.isArray(opcionais?.coberturas)
          ? opcionais.coberturas
          : [];
        this.listaBebidas = Array.isArray(opcionais?.bebidas)
          ? opcionais.bebidas
          : [];
      } catch (error) {
        this.erroOpcoes =
          error.message ||
          "Não foi possível carregar as opções de personalização.";
      } finally {
        this.carregandoOpcoes = false;
      }
    },
    validarFormulario() {
      const pendencias = [];
      if (!this.gelato) {
        pendencias.push("Selecione um gelato no cardápio.");
      }
      if (!this.nomeValido) {
        pendencias.push("Preencha o campo obrigatório: Nome do Cliente.");
      }
      if (!this.recipienteValido) {
        pendencias.push(
          "Selecione o campo obrigatório: Recipiente / Casquinha."
        );
      }

      if (pendencias.length > 0) {
        this.exibirAlertaFormulario({
          tipo: "warning",
          titulo: "Campos obrigatórios pendentes",
          mensagem:
            "Para concluir seu pedido, preencha os itens obrigatórios abaixo:",
          itens: pendencias,
        });
        return false;
      }

      this.alertaFormulario.visivel = false;
      return true;
    },
    async criarPedido() {
      this.tentouEnviar = true;
      if (!this.validarFormulario()) {
        return;
      }

      this.enviandoPedido = true;
      try {
        await apiService.criarPedido({
          nome: this.nomeCliente.trim(),
          recipiente: this.recipienteSelecionado,
          coberturas: Array.from(this.coberturasSelecionadas),
          bebidas: Array.from(this.bebidasSelecionadas),
          gelato: this.gelato,
          observacoes: this.observacoes.trim(),
          valorTotal: this.valorTotal,
          statusId: 1,
        });

        showAlert({
          type: "success",
          title: "Pedido criado!",
          message:
            "Pedido criado com sucesso! Você já pode acompanhar o preparo na lista abaixo.",
        });
        this.$router.push("/pedidos");
      } catch (error) {
        this.exibirAlertaFormulario({
          tipo: "error",
          titulo: "Não foi possível criar o pedido",
          mensagem:
            error.message ||
            "Ocorreu uma falha ao registrar o pedido. Tente novamente.",
        });
      } finally {
        this.enviandoPedido = false;
      }
    },
  },
  mounted() {
    this.carregarOpcoes();
  },
};
</script>

<style scoped>
.tgelato-order-card {
  border-radius: 1rem;
  border: 1px solid #eedbe2;
  box-shadow: 0 8px 24px rgba(59, 31, 43, 0.08);
}

.tgelato-badge-limitado {
  background: linear-gradient(135deg, #d97706 0%, #d6336c 100%);
  color: #ffffff;
}

.tgelato-badge-categoria {
  background-color: #fde8ef;
  color: #8c1d46;
}

.tgelato-resumo {
  background-color: #fff3f7;
  border: 1px solid #f4c7d6;
}

.tgelato-btn-submit {
  background-color: #d6336c;
  border-color: #d6336c;
  color: #ffffff;
}

.tgelato-btn-submit:hover:not(:disabled) {
  background-color: #b82559;
  border-color: #b82559;
  color: #ffffff;
}
</style>
