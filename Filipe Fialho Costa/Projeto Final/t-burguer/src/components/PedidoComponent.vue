<template>
  <div class="mx-auto" style="max-width: 700px">
    <alert-component
      :tipo="alerta.tipo"
      :mensagem="alerta.mensagem"
      @fechar="alerta.mensagem = ''"
    />

    <loading-component
      v-if="isLoading"
      mensagem="Carregando opções de configuração..."
    />

    <div v-else class="card shadow-sm border-0 overflow-hidden">
      <img
        :src="produto ? produto.foto : '/img/banner.jpg'"
        :alt="produto ? produto.nome : 'Produto T-Tech'"
        class="card-img-top"
        style="height: 220px; object-fit: cover"
      />
      <div class="card-body p-4">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h2 class="card-title h4 fw-bold mb-0">
            {{ produto ? produto.nome : "Nenhum produto selecionado" }}
          </h2>
          <span v-if="produto" class="badge bg-dark text-info fs-6">
            R$ {{ produto.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) }}
          </span>
        </div>

        <p v-if="produto && produto.descricao" class="text-muted small mb-4">
          {{ produto.descricao }}
        </p>

        <form @submit.prevent="criarPedido">
          <div class="mb-3">
            <label for="nome-cliente" class="form-label fw-bold">
              Nome do Cliente <span class="text-danger">*</span>
            </label>
            <input
              id="nome-cliente"
              v-model="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Digite seu nome"
            />
          </div>

          <div class="mb-3">
            <label for="tipo-garantia" class="form-label fw-bold">
              Plano de Garantia <span class="text-danger">*</span>
            </label>
            <select
              id="tipo-garantia"
              v-model="garantiaSelecionada"
              class="form-select"
            >
              <option value="">Selecione a garantia</option>
              <option
                v-for="garantia in listaGarantias"
                :key="garantia.id"
                :value="garantia"
              >
                {{ garantia.descricao }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Acessórios (Opcional)</label>
            <div class="border rounded p-3 bg-light">
              <div
                v-for="acessorio in listaAcessorios"
                :key="acessorio.id"
                class="form-check mb-1"
              >
                <input
                  :id="'acessorio-' + acessorio.id"
                  :value="acessorio"
                  v-model="listaAcessoriosSelecionados"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="'acessorio-' + acessorio.id"
                  class="form-check-label d-flex justify-content-between w-100"
                >
                  <span>{{ acessorio.nome }}</span>
                  <span class="text-muted small">
                    + R$ {{ acessorio.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label fw-bold">Periféricos (Opcional)</label>
            <div class="border rounded p-3 bg-light">
              <div
                v-for="periferico in listaPerifericos"
                :key="periferico.id"
                class="form-check mb-1"
              >
                <input
                  :id="'periferico-' + periferico.id"
                  :value="periferico"
                  v-model="listaPerifericosSelecionados"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="'periferico-' + periferico.id"
                  class="form-check-label d-flex justify-content-between w-100"
                >
                  <span>{{ periferico.nome }}</span>
                  <span class="text-muted small">
                    + R$ {{ periferico.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            class="btn btn-tech fw-bold w-100 py-2"
            :disabled="isSubmitting"
          >
            <span
              v-if="isSubmitting"
              class="spinner-border spinner-border-sm me-2"
              role="status"
            ></span>
            <i v-else class="bi bi-check2-circle me-1"></i>
            {{ isSubmitting ? "Registrando pedido..." : "Confirmar Pedido" }}
          </button>
        </form>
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
    produto: { type: Object, default: null },
  },
  data() {
    return {
      isLoading: false,
      isSubmitting: false,
      listaGarantias: [],
      listaAcessorios: [],
      listaPerifericos: [],
      garantiaSelecionada: "",
      nomeCliente: "",
      listaAcessoriosSelecionados: [],
      listaPerifericosSelecionados: [],
      alerta: { tipo: "alerta", mensagem: "" },
    };
  },
  computed: {
    baseUrl() {
      return (
        this.$apiUrl || process.env.VUE_APP_API_URL || "http://localhost:3000"
      );
    },
  },
  methods: {
    async carregarDadosIniciais() {
      this.isLoading = true;
      try {
        const [resGarantias, resOpcionais] = await Promise.all([
          fetch(`${this.baseUrl}/tipos_garantia`),
          fetch(`${this.baseUrl}/opcionais`),
        ]);
        if (!resGarantias.ok || !resOpcionais.ok) {
          throw new Error("Falha ao carregar opções");
        }
        this.listaGarantias = await resGarantias.json();
        const opcionais = await resOpcionais.json();
        this.listaPerifericos = opcionais.perifericos || [];
        this.listaAcessorios = opcionais.acessorios || [];
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          mensagem: "Erro ao carregar garantias e opcionais da API.",
        };
      } finally {
        this.isLoading = false;
      }
    },
    validarCamposObrigatorios() {
      const camposFaltantes = [];
      if (!this.produto) {
        camposFaltantes.push("Produto (selecione um item no catálogo antes de pedir)");
      }
      if (!this.nomeCliente || !this.nomeCliente.trim()) {
        camposFaltantes.push("Nome do Cliente");
      }
      if (!this.garantiaSelecionada) {
        camposFaltantes.push("Plano de Garantia");
      }
      return camposFaltantes;
    },
    async criarPedido() {
      const camposFaltantes = this.validarCamposObrigatorios();
      if (camposFaltantes.length > 0) {
        this.alerta = {
          tipo: "alerta",
          mensagem: camposFaltantes,
        };
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      this.isSubmitting = true;
      this.alerta.mensagem = "";
      try {
        const response = await fetch(`${this.baseUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente.trim(),
            garantia: this.garantiaSelecionada,
            perifericos: Array.from(this.listaPerifericosSelecionados),
            acessorios: Array.from(this.listaAcessoriosSelecionados),
            produto: this.produto,
            statusId: 5,
          }),
        });

        if (!response.ok) {
          throw new Error("Erro ao criar pedido");
        }

        this.$router.push({
          path: "/pedidos",
          query: { status: "criado" },
        });
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          mensagem: "Não foi possível finalizar o pedido. Tente novamente.",
        };
      } finally {
        this.isSubmitting = false;
      }
    },
  },
  mounted() {
    this.carregarDadosIniciais();
  },
};
</script>

<style scoped>
.btn-tech {
  background-color: var(--tech-primary, #0284c7);
  border-color: var(--tech-primary, #0284c7);
  color: #ffffff;
  transition: background-color 0.2s ease;
}

.btn-tech:hover {
  background-color: #0369a1;
  border-color: #0369a1;
  color: #ffffff;
}
</style>