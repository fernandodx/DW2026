<template>
  <div class="mx-auto" style="max-width: 740px">
    <div class="card card-pedido shadow-sm">
      <div class="position-relative">
        <img
          :src="
            sorveteAtivo ? sorveteAtivo.foto : '/img/banner_sorveteria.svg'
          "
          :alt="sorveteAtivo ? sorveteAtivo.nome : 'Sorveteria'"
          class="card-img-top pedido-foto"
        />
        <span
          v-if="sorveteAtivo && sorveteAtivo.eh_limitado"
          class="badge-pedido-limitado"
        >
          <i class="bi bi-stars me-1"></i>
          Edição Limitada
        </span>
      </div>

      <div class="card-body p-4">
        <div
          class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3"
        >
          <div>
            <h2 class="card-title h4 fw-bold text-vinho mb-1">
              {{ sorveteAtivo ? sorveteAtivo.nome : "Selecione um sabor" }}
            </h2>
            <p v-if="sorveteAtivo" class="text-muted small mb-0">
              {{ sorveteAtivo.descricao }}
            </p>
          </div>
          <span v-if="sorveteAtivo" class="badge preco-total-badge">
            Total: R$ {{ formatarValor(valorTotalPedido) }}
          </span>
        </div>

        <alerta-component
          tipo="info"
          titulo="Preenchimento do pedido"
          mensagem="Os campos marcados com * são obrigatórios. Coberturas e bebidas são opcionais."
          :dispensavel="false"
        />

        <loading-component
          v-if="carregandoOpcoes"
          mensagem="Carregando recipientes, coberturas e bebidas..."
        />

        <div v-else-if="erroCarregamento">
          <alerta-component
            tipo="erro"
            titulo="Erro ao carregar opções"
            :mensagem="erroCarregamento"
            :dispensavel="false"
          />
          <button
            type="button"
            class="btn btn-sorvete fw-bold"
            @click="carregarDadosIniciais"
          >
            <i class="bi bi-arrow-clockwise me-1"></i>
            Tentar novamente
          </button>
        </div>

        <form v-else @submit.prevent="criarPedido" novalidate>
          <div v-if="!sorvete" class="mb-3">
            <label for="sabor-select" class="form-label fw-bold text-vinho">
              Sabor do Sorvete <span class="text-danger">*</span>
            </label>
            <select
              id="sabor-select"
              v-model="sorveteManual"
              :class="[
                'form-select',
                tentouEnviar && !sorveteAtivo ? 'is-invalid' : '',
              ]"
            >
              <option :value="null">Selecione um sabor</option>
              <option
                v-for="item in listaSaboresMenu"
                :key="`sabor-${item.id}`"
                :value="item"
              >
                {{ item.nome }} (R$ {{ formatarValor(item.valor) }})
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label for="nome-cliente" class="form-label fw-bold text-vinho">
              Nome do Cliente <span class="text-danger">*</span>
            </label>
            <input
              id="nome-cliente"
              v-model="nomeCliente"
              type="text"
              :class="[
                'form-control',
                tentouEnviar && !nomeCliente.trim() ? 'is-invalid' : '',
              ]"
              placeholder="Digite seu nome"
            />
          </div>

          <div class="mb-3">
            <label
              for="recipiente-select"
              class="form-label fw-bold text-vinho"
            >
              Recipiente / Modo de Servir <span class="text-danger">*</span>
            </label>
            <select
              id="recipiente-select"
              v-model="recipienteSelecionado"
              :class="[
                'form-select',
                tentouEnviar && !recipienteSelecionado ? 'is-invalid' : '',
              ]"
            >
              <option value="">Selecione</option>
              <option
                v-for="recipiente in listaRecipientes"
                :key="recipiente.id"
                :value="recipiente"
              >
                {{ recipiente.descricao }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold text-vinho">
              Coberturas e Toppings (Opcional)
            </label>
            <div class="opcoes-box rounded p-3">
              <div
                v-for="cobertura in listaCoberturas"
                :key="`cob-${cobertura.id}`"
                class="form-check mb-2"
              >
                <input
                  :id="`cobertura-${cobertura.id}`"
                  :value="cobertura"
                  v-model="listaCoberturasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="`cobertura-${cobertura.id}`"
                  class="form-check-label d-flex justify-content-between w-100"
                >
                  <span>
                    {{ cobertura.nome }}
                    <span
                      v-if="cobertura.eh_novidade"
                      class="badge bg-info text-dark ms-1"
                    >
                      Novo
                    </span>
                  </span>
                  <span class="text-muted fw-semibold">
                    + R$ {{ formatarValor(cobertura.valor) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label fw-bold text-vinho">
              Bebidas Geladas (Opcional)
            </label>
            <div class="opcoes-box rounded p-3">
              <div
                v-for="bebida in listaBebidas"
                :key="`beb-${bebida.id}`"
                class="form-check mb-2"
              >
                <input
                  :id="`bebida-${bebida.id}`"
                  :value="bebida"
                  v-model="listaBebidasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  :for="`bebida-${bebida.id}`"
                  class="form-check-label d-flex justify-content-between w-100"
                >
                  <span>
                    {{ bebida.nome }}
                    <span
                      v-if="bebida.eh_novidade"
                      class="badge bg-info text-dark ms-1"
                    >
                      Novo
                    </span>
                  </span>
                  <span class="text-muted fw-semibold">
                    + R$ {{ formatarValor(bebida.valor) }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <alerta-component
            v-if="errosValidacao.length"
            tipo="alerta"
            titulo="Campos obrigatórios pendentes"
            mensagem="Para confirmar seu pedido, preencha os seguintes campos:"
            :itens="errosValidacao"
            @fechar="errosValidacao = []"
          />

          <alerta-component
            v-if="erroEnvio"
            tipo="erro"
            titulo="Falha ao enviar pedido"
            :mensagem="erroEnvio"
            @fechar="erroEnvio = ''"
          />

          <button
            type="submit"
            class="btn btn-sorvete w-100 fw-bold py-2 fs-6"
            :disabled="enviandoPedido"
          >
            <loading-component
              v-if="enviandoPedido"
              inline
              tamanho="sm"
              mensagem="Registrando pedido..."
            />
            <span v-else>
              <i class="bi bi-check2-circle me-1"></i>
              Finalizar Pedido (R$ {{ formatarValor(valorTotalPedido) }})
            </span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { notificar } from "@/utils/alertStore";

export default {
  name: "PedidoComponent",
  components: {
    AlertaComponent,
    LoadingComponent,
  },
  props: {
    sorvete: { type: Object, default: null },
  },
  data() {
    return {
      sorveteManual: null,
      listaSaboresMenu: [],
      listaRecipientes: [],
      listaCoberturas: [],
      listaBebidas: [],
      recipienteSelecionado: "",
      nomeCliente: "",
      listaCoberturasSelecionadas: [],
      listaBebidasSelecionadas: [],
      carregandoOpcoes: false,
      enviandoPedido: false,
      erroCarregamento: "",
      erroEnvio: "",
      errosValidacao: [],
      tentouEnviar: false,
    };
  },
  computed: {
    sorveteAtivo() {
      return this.sorvete || this.sorveteManual;
    },
    valorTotalPedido() {
      const valorSorvete = Number(this.sorveteAtivo?.valor || 0);
      const valorCoberturas = this.listaCoberturasSelecionadas.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      const valorBebidas = this.listaBebidasSelecionadas.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      return valorSorvete + valorCoberturas + valorBebidas;
    },
  },
  methods: {
    async carregarDadosIniciais() {
      this.carregandoOpcoes = true;
      this.erroCarregamento = "";
      try {
        const requisicoes = [
          fetch("http://localhost:3000/recipientes"),
          fetch("http://localhost:3000/opcionais"),
        ];
        if (!this.sorvete) {
          requisicoes.push(fetch("http://localhost:3000/menu"));
        }

        const respostas = await Promise.all(requisicoes);
        if (respostas.some((res) => !res.ok)) {
          throw new Error("Erro ao consultar dados da sorveteria.");
        }

        const [recipientes, opcionais, menu] = await Promise.all(
          respostas.map((res) => res.json())
        );

        this.listaRecipientes = recipientes;
        this.listaCoberturas = opcionais.coberturas || [];
        this.listaBebidas = opcionais.bebidas || [];

        if (menu) {
          this.listaSaboresMenu = [
            ...(menu.limitado || []),
            ...(menu.sorvetes || []),
          ];
        }
      } catch (error) {
        this.erroCarregamento =
          "Não foi possível carregar as opções do pedido. Verifique o servidor json-server.";
      } finally {
        this.carregandoOpcoes = false;
      }
    },
    validarCamposObrigatorios() {
      const faltantes = [];
      if (!this.sorveteAtivo) {
        faltantes.push("Sabor do Sorvete (obrigatório)");
      }
      if (!this.nomeCliente.trim()) {
        faltantes.push("Nome do Cliente (obrigatório)");
      }
      if (!this.recipienteSelecionado) {
        faltantes.push("Recipiente / Modo de Servir (obrigatório)");
      }
      return faltantes;
    },
    async criarPedido() {
      this.tentouEnviar = true;
      this.erroEnvio = "";
      const faltantes = this.validarCamposObrigatorios();

      if (faltantes.length > 0) {
        this.errosValidacao = faltantes;
        return;
      }

      this.errosValidacao = [];
      this.enviandoPedido = true;

      try {
        const response = await fetch("http://localhost:3000/pedidos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente.trim(),
            recipiente: this.recipienteSelecionado,
            coberturas: Array.from(this.listaCoberturasSelecionadas),
            bebidas: Array.from(this.listaBebidasSelecionadas),
            sorvete: this.sorveteAtivo,
            statusId: 5,
          }),
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }

        const pedidoCriado = await response.json();
        notificar({
          tipo: "sucesso",
          titulo: "Pedido criado com sucesso!",
          mensagem: `O pedido #${pedidoCriado.id} (${this.sorveteAtivo.nome}) para ${this.nomeCliente.trim()} foi registrado.`,
        });

        this.$router.push("/pedidos");
      } catch (error) {
        this.erroEnvio =
          "Não foi possível registrar seu pedido. Verifique se o servidor está ativo e tente novamente.";
      } finally {
        this.enviandoPedido = false;
      }
    },
    formatarValor(valor) {
      return Number(valor || 0)
        .toFixed(2)
        .replace(".", ",");
    },
  },
  mounted() {
    this.carregarDadosIniciais();
  },
};
</script>

<style scoped>
.card-pedido {
  border: 1px solid #f5d0dc;
  border-radius: 18px;
  overflow: hidden;
  background-color: #ffffff;
}

.pedido-foto {
  height: 230px;
  object-fit: cover;
}

.badge-pedido-limitado {
  position: absolute;
  top: 14px;
  left: 14px;
  background: linear-gradient(90deg, #d6336c 0%, #f59e0b 100%);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 800;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
}

.text-vinho {
  color: #592236;
}

.preco-total-badge {
  background-color: #ffe3ec;
  color: #a61e4d;
  border: 1px solid #f7a8c4;
  font-size: 0.95rem;
  padding: 0.5rem 0.85rem;
  border-radius: 12px;
}

.opcoes-box {
  background-color: #fff8fa;
  border: 1px solid #f5d0dc;
}

.btn-sorvete {
  background: linear-gradient(90deg, #b82559 0%, #d6336c 100%);
  color: #ffffff;
  border: none;
  border-radius: 12px;
}

.btn-sorvete:hover:not(:disabled) {
  background: linear-gradient(90deg, #9e1f4b 0%, #b82559 100%);
  color: #ffffff;
}
</style>
