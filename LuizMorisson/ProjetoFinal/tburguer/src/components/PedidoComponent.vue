<template>
  <div class="mx-auto" style="max-width: 720px">
    <alerta-component
      v-if="alerta.mensagem"
      :tipo="alerta.tipo"
      :titulo="alerta.titulo"
      :mensagem="alerta.mensagem"
      :itens="alerta.itens"
      @fechar="limparAlerta"
    />

    <alerta-component
      v-if="!pizza"
      tipo="alerta"
      titulo="Nenhuma pizza selecionada"
      mensagem="Escolha uma pizza no cardápio antes de montar seu pedido."
      :fechavel="false"
    />

    <alerta-component
      tipo="info"
      titulo="Campos obrigatórios"
      mensagem="Preencha os campos indicados com *"
      :itens="['Nome do Cliente', 'Tipo de Massa']"
      :fechavel="false"
    />

    <loading-component
      v-if="loadingDados"
      mensagem="Carregando opções de massas, bordas e bebidas..."
    />

    <div v-else class="card shadow-sm border-0 overflow-hidden">
      <img
        :src="pizza ? pizza.foto : '/img/banner-pizza.jpg'"
        :alt="pizza ? pizza.nome : 'Pizza'"
        class="card-img-top"
        style="height: 220px; object-fit: cover"
      />
      <div class="card-body p-4">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h2 class="card-title h4 fw-bold text-danger mb-0">
            {{ pizza ? pizza.nome : "---" }}
          </h2>
          <span v-if="pizza" class="badge bg-success fs-6">
            R$ {{ pizza.valor }}
          </span>
        </div>
        <p v-if="pizza && pizza.descricao" class="text-muted small mb-4">
          {{ pizza.descricao }}
        </p>

        <form @submit.prevent="criarPedido" novalidate>
          <div class="mb-3">
            <label for="nomeCliente" class="form-label fw-bold">
              Nome do Cliente <span class="text-danger">*</span>
            </label>
            <input
              id="nomeCliente"
              v-model="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Digite seu nome"
              :disabled="enviandoPedido"
            />
          </div>

          <div class="mb-3">
            <label for="tipoMassa" class="form-label fw-bold">
              Tipo de Massa <span class="text-danger">*</span>
            </label>
            <select
              id="tipoMassa"
              v-model="tipoMassaSelecionado"
              class="form-select"
              :disabled="enviandoPedido"
            >
              <option value="" disabled>Selecione o tipo de massa</option>
              <option
                v-for="massa in listaTiposMassas"
                :key="massa.id"
                :value="massa"
              >
                {{ massa.descricao }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Bordas e Acompanhamentos</label>
            <div class="border rounded p-3 bg-light">
              <div
                v-for="item in listaAcompanhamentos"
                :key="item.id"
                class="form-check mb-1"
              >
                <input
                  :id="`acomp-${item.id}`"
                  :value="item"
                  v-model="listaAcompanhamentosSelecionados"
                  type="checkbox"
                  class="form-check-input"
                  :disabled="enviandoPedido"
                />
                <label :for="`acomp-${item.id}`" class="form-check-label">
                  {{ item.nome }}
                  <span class="text-success fw-semibold ms-1">
                    (+ R$ {{ item.valor }})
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
                class="form-check mb-1"
              >
                <input
                  :id="`bebida-${bebida.id}`"
                  :value="bebida"
                  v-model="listaBebidasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                  :disabled="enviandoPedido"
                />
                <label :for="`bebida-${bebida.id}`" class="form-check-label">
                  {{ bebida.nome }}
                  <span class="text-success fw-semibold ms-1">
                    (+ R$ {{ bebida.valor }})
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div
            class="d-flex justify-content-between align-items-center border-top pt-3 mb-3"
          >
            <span class="fw-bold fs-5">Total do Pedido:</span>
            <span class="fw-bold fs-4 text-success">R$ {{ valorTotal }}</span>
          </div>

          <button
            type="submit"
            class="btn btn-danger fw-bold w-100 py-2"
            :disabled="enviandoPedido"
          >
            <span
              v-if="enviandoPedido"
              class="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
            {{ enviandoPedido ? "Enviando pedido..." : "Finalizar Pedido" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "PedidoComponent",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  props: {
    pizza: { type: Object, default: null },
  },
  data() {
    return {
      listaTiposMassas: [],
      listaAcompanhamentos: [],
      listaBebidas: [],
      tipoMassaSelecionado: "",
      nomeCliente: "",
      listaAcompanhamentosSelecionados: [],
      listaBebidasSelecionadas: [],
      loadingDados: false,
      enviandoPedido: false,
      alerta: {
        tipo: "info",
        titulo: "",
        mensagem: "",
        itens: [],
      },
    };
  },
  computed: {
    valorTotal() {
      const base = this.pizza ? Number(this.pizza.valor) : 0;
      const acomp = this.listaAcompanhamentosSelecionados.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      const bebidas = this.listaBebidasSelecionadas.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      return base + acomp + bebidas;
    },
  },
  methods: {
    limparAlerta() {
      this.alerta = {
        tipo: "info",
        titulo: "",
        mensagem: "",
        itens: [],
      };
    },
    async carregarDadosFormulario() {
      this.loadingDados = true;
      try {
        const apiUrl = this.$apiUrl || "http://localhost:3000";
        const [respMassas, respOpcionais] = await Promise.all([
          fetch(`${apiUrl}/tipos_massas`),
          fetch(`${apiUrl}/opcionais`),
        ]);

        if (!respMassas.ok || !respOpcionais.ok) {
          throw new Error("Erro ao consultar opções da pizzaria");
        }

        this.listaTiposMassas = await respMassas.json();
        const opcionais = await respOpcionais.json();
        this.listaBebidas = opcionais.bebidas || [];
        this.listaAcompanhamentos = opcionais.acompanhamentos || [];
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          titulo: "Erro ao carregar opções",
          mensagem:
            "Não foi possível carregar os tipos de massa, bordas e bebidas.",
          itens: [],
        };
      } finally {
        this.loadingDados = false;
      }
    },
    validarCamposObrigatorios() {
      const faltantes = [];
      if (!this.pizza) {
        faltantes.push("Pizza (selecione uma opção no cardápio)");
      }
      if (!this.nomeCliente.trim()) {
        faltantes.push("Nome do Cliente");
      }
      if (!this.tipoMassaSelecionado) {
        faltantes.push("Tipo de Massa");
      }
      return faltantes;
    },
    async criarPedido() {
      const camposFaltantes = this.validarCamposObrigatorios();
      if (camposFaltantes.length > 0) {
        this.alerta = {
          tipo: "alerta",
          titulo: "Campos obrigatórios não preenchidos",
          mensagem: "Informe os campos obrigatórios abaixo para continuar:",
          itens: camposFaltantes,
        };
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      this.enviandoPedido = true;
      this.limparAlerta();

      const novoPedido = {
        nome: this.nomeCliente.trim(),
        massa: this.tipoMassaSelecionado,
        bebidas: this.listaBebidasSelecionadas,
        acompanhamentos: this.listaAcompanhamentosSelecionados,
        pizza: this.pizza,
        statusId: 1,
      };

      try {
        const apiUrl = this.$apiUrl || "http://localhost:3000";
        const response = await fetch(`${apiUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(novoPedido),
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }

        const pedidoCriado = await response.json();

        this.alerta = {
          tipo: "sucesso",
          titulo: "Pedido realizado!",
          mensagem: `Pedido #${pedidoCriado.id} para ${pedidoCriado.nome} criado com sucesso. Redirecionando...`,
          itens: [],
        };

        setTimeout(() => {
          this.$router.push({
            path: "/pedidos",
            query: {
              criado: "1",
              pedidoId: pedidoCriado.id,
              cliente: pedidoCriado.nome,
            },
          });
        }, 900);
      } catch (error) {
        this.alerta = {
          tipo: "erro",
          titulo: "Erro ao criar pedido",
          mensagem:
            "Não foi possível registrar seu pedido. Tente novamente em instantes.",
          itens: [],
        };
      } finally {
        this.enviandoPedido = false;
      }
    },
  },
  mounted() {
    this.carregarDadosFormulario();
  },
};
</script>
