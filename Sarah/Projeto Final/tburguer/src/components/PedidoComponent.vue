<template>
  <div class="mx-auto" style="max-width: 740px">
    <div v-if="!pizza" class="mb-4">
      <alerta-component
        tipo="erro"
        titulo="Nenhuma pizza selecionada"
        mensagem="Para montar um pedido, escolha primeiro um sabor no cardápio da Monteiro Pizzaria."
        :fechavel="false"
      />
      <div class="text-center mt-3">
        <router-link to="/" class="btn btn-pizza">
          <i class="bi bi-book me-1"></i>Ir para o Cardápio
        </router-link>
      </div>
    </div>

    <div v-else class="card card-pedido shadow-sm border-0 overflow-hidden">
      <div class="position-relative">
        <img
          :src="pizza.foto || '/img/banner-pizzaria.jpg'"
          :alt="pizza.nome"
          class="card-img-top"
          style="height: 230px; object-fit: cover"
        />
        <span v-if="pizza.eh_limitado" class="badge-topo-limitado">
          <i class="bi bi-stars me-1"></i>Edição Limitada
        </span>
      </div>

      <div class="card-body p-4 text-start">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
          <div>
            <h3 class="card-title font-serif-pizza h4 fw-bold mb-1">
              {{ pizza.nome }}
            </h3>
            <p class="text-muted small mb-0">{{ pizza.descricao }}</p>
          </div>
          <span class="badge bg-success fs-6 flex-shrink-0">
            Base: {{ formatarMoeda(pizza.valor) }}
          </span>
        </div>

        <hr class="my-3" />

        <loading-component
          v-if="carregandoOpcoes"
          mensagem="Carregando massas, tamanhos e opcionais..."
        />

        <alerta-component
          v-else-if="erroCarregamento"
          tipo="erro"
          titulo="Erro ao carregar opções"
          :mensagem="erroCarregamento"
          :fechavel="false"
          class="mb-3"
        />

        <template v-else>
          <!-- Alerta informativo sobre campos obrigatórios -->
          <alerta-component
            tipo="info"
            titulo="Campos obrigatórios"
            mensagem="Preencha os campos marcados com (*) antes de confirmar seu pedido: Nome do Cliente, Tamanho da Pizza e Tipo da Massa."
            :fechavel="false"
            class="mb-3"
          />

          <!-- Alerta dinâmico de validação ou erro ao enviar -->
          <div ref="alertaFormularioRef" class="mb-3">
            <alerta-component
              v-if="alertaFormulario.visivel"
              :visivel="alertaFormulario.visivel"
              :tipo="alertaFormulario.tipo"
              :titulo="alertaFormulario.titulo"
              :mensagem="alertaFormulario.mensagem"
              :itens="alertaFormulario.itens"
              @fechar="alertaFormulario.visivel = false"
            />
          </div>

          <form @submit.prevent="criarPedido" novalidate>
            <div class="mb-3">
              <label for="nomeCliente" class="form-label fw-bold">
                Nome do Cliente <span class="text-danger">*</span>
              </label>
              <input
                id="nomeCliente"
                v-model="nomeCliente"
                type="text"
                :class="['form-control', { 'is-invalid': errosCampo.nome }]"
                placeholder="Digite seu nome completo"
              />
            </div>

            <div class="row g-3 mb-3">
              <div class="col-md-6">
                <label for="tamanhoPizza" class="form-label fw-bold">
                  Tamanho da Pizza <span class="text-danger">*</span>
                </label>
                <select
                  id="tamanhoPizza"
                  v-model="tamanhoSelecionado"
                  :class="['form-select', { 'is-invalid': errosCampo.tamanho }]"
                >
                  <option value="">Selecione o tamanho</option>
                  <option
                    v-for="tamanho in listaTamanhos"
                    :key="tamanho.id"
                    :value="tamanho"
                  >
                    {{ tamanho.descricao }} —
                    {{ formatarMoeda(pizza.valor * tamanho.multiplicador) }}
                  </option>
                </select>
              </div>

              <div class="col-md-6">
                <label for="tipoMassa" class="form-label fw-bold">
                  Tipo da Massa <span class="text-danger">*</span>
                </label>
                <select
                  id="tipoMassa"
                  v-model="massaSelecionada"
                  :class="['form-select', { 'is-invalid': errosCampo.massa }]"
                >
                  <option value="">Selecione a massa</option>
                  <option
                    v-for="massa in listaMassas"
                    :key="massa.id"
                    :value="massa"
                  >
                    {{ massa.descricao }}
                    <template v-if="massa.acrescimo > 0">
                      (+ {{ formatarMoeda(massa.acrescimo) }})
                    </template>
                  </option>
                </select>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold">
                Bordas Recheadas &amp; Finalizações
              </label>
              <div class="border rounded p-3 bg-light-subtle">
                <div
                  v-for="borda in listaBordas"
                  :key="borda.id"
                  class="form-check mb-1"
                >
                  <input
                    :id="`borda-${borda.id}`"
                    :value="borda"
                    v-model="listaBordasSelecionadas"
                    type="checkbox"
                    class="form-check-input"
                  />
                  <label
                    :for="`borda-${borda.id}`"
                    class="form-check-label d-flex justify-content-between gap-2 w-100"
                  >
                    <span>{{ borda.nome }}</span>
                    <span class="text-muted fw-semibold">
                      + {{ formatarMoeda(borda.valor) }}
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold">Bebidas</label>
              <div class="border rounded p-3 bg-light-subtle">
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
                  />
                  <label
                    :for="`bebida-${bebida.id}`"
                    class="form-check-label d-flex justify-content-between gap-2 w-100"
                  >
                    <span>{{ bebida.nome }}</span>
                    <span class="text-muted fw-semibold">
                      + {{ formatarMoeda(bebida.valor) }}
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div class="mb-4">
              <label for="observacoes" class="form-label fw-bold">
                Observações do Pedido (opcional)
              </label>
              <textarea
                id="observacoes"
                v-model="observacoes"
                rows="2"
                class="form-control"
                placeholder="Ex.: Sem cebola, cortar à francesa, bem assada..."
              ></textarea>
            </div>

            <div class="resumo-total d-flex justify-content-between align-items-center p-3 mb-3 rounded">
              <div>
                <span class="d-block small text-muted">Total estimado</span>
                <strong class="fs-4 text-success">
                  {{ formatarMoeda(valorTotalEstimado) }}
                </strong>
              </div>
              <button
                type="submit"
                class="btn btn-pizza btn-lg px-4"
                :disabled="enviando"
              >
                <span
                  v-if="enviando"
                  class="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                {{ enviando ? "Enviando..." : "Confirmar Pedido" }}
              </button>
            </div>
          </form>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import { mostrarNotificacao } from "@/utils/notificacao";

export default {
  name: "PedidoComponent",
  components: {
    AlertaComponent,
    LoadingComponent,
  },
  props: {
    pizza: { type: Object, default: null },
  },
  data() {
    return {
      listaMassas: [],
      listaTamanhos: [],
      listaBordas: [],
      listaBebidas: [],
      nomeCliente: "",
      massaSelecionada: "",
      tamanhoSelecionado: "",
      listaBordasSelecionadas: [],
      listaBebidasSelecionadas: [],
      observacoes: "",
      carregandoOpcoes: false,
      erroCarregamento: "",
      enviando: false,
      tentouEnviar: false,
      alertaFormulario: {
        visivel: false,
        tipo: "alerta",
        titulo: "",
        mensagem: "",
        itens: [],
      },
    };
  },
  computed: {
    errosCampo() {
      if (!this.tentouEnviar) {
        return { nome: false, tamanho: false, massa: false };
      }
      return {
        nome: !this.nomeCliente.trim(),
        tamanho: !this.tamanhoSelecionado,
        massa: !this.massaSelecionada,
      };
    },
    valorTotalEstimado() {
      if (!this.pizza) return 0;
      const multiplicador = Number(this.tamanhoSelecionado?.multiplicador) || 1;
      const basePizza = Number(this.pizza.valor || 0) * multiplicador;
      const acrescimoMassa = Number(this.massaSelecionada?.acrescimo || 0);
      const totalBordas = this.listaBordasSelecionadas.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      const totalBebidas = this.listaBebidasSelecionadas.reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      return basePizza + acrescimoMassa + totalBordas + totalBebidas;
    },
  },
  methods: {
    formatarMoeda(valor) {
      return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
    async carregarOpcoes() {
      this.carregandoOpcoes = true;
      this.erroCarregamento = "";
      try {
        const [resMassas, resTamanhos, resOpcionais] = await Promise.all([
          fetch(`${this.$apiUrl}/tipos_massas`),
          fetch(`${this.$apiUrl}/tamanhos`),
          fetch(`${this.$apiUrl}/opcionais`),
        ]);

        if (!resMassas.ok || !resTamanhos.ok || !resOpcionais.ok) {
          throw new Error("Não foi possível consultar todas as opções do pedido.");
        }

        this.listaMassas = await resMassas.json();
        this.listaTamanhos = await resTamanhos.json();
        const opcionais = await resOpcionais.json();
        this.listaBordas = Array.isArray(opcionais.bordas) ? opcionais.bordas : [];
        this.listaBebidas = Array.isArray(opcionais.bebidas) ? opcionais.bebidas : [];
      } catch (erro) {
        this.erroCarregamento =
          erro.message || "Falha ao conectar com a API da pizzaria.";
      } finally {
        this.carregandoOpcoes = false;
      }
    },
    validarFormulario() {
      const camposFaltantes = [];
      if (!this.nomeCliente.trim()) camposFaltantes.push("Nome do Cliente");
      if (!this.tamanhoSelecionado) camposFaltantes.push("Tamanho da Pizza");
      if (!this.massaSelecionada) camposFaltantes.push("Tipo da Massa");
      if (!this.pizza) camposFaltantes.push("Sabor da Pizza");
      return camposFaltantes;
    },
    async criarPedido() {
      this.tentouEnviar = true;
      const camposFaltantes = this.validarFormulario();

      if (camposFaltantes.length > 0) {
        this.alertaFormulario = {
          visivel: true,
          tipo: "alerta",
          titulo: "Campos obrigatórios pendentes",
          mensagem: "Para finalizar seu pedido, informe os seguintes campos:",
          itens: camposFaltantes,
        };
        this.$nextTick(() => {
          this.$refs.alertaFormularioRef?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        });
        return;
      }

      this.alertaFormulario.visivel = false;
      this.enviando = true;

      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente.trim(),
            pizza: this.pizza,
            massa: this.massaSelecionada,
            tamanho: this.tamanhoSelecionado,
            bordas: Array.from(this.listaBordasSelecionadas),
            bebidas: Array.from(this.listaBebidasSelecionadas),
            observacoes: this.observacoes.trim(),
            valorTotal: Number(this.valorTotalEstimado.toFixed(2)),
            statusId: 1,
          }),
        });

        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(
            payload.error || `Erro ao registrar pedido (HTTP ${response.status}).`
          );
        }

        mostrarNotificacao({
          tipo: "sucesso",
          titulo: "Pedido confirmado!",
          mensagem: `O pedido de ${this.nomeCliente.trim()} (${this.pizza.nome}) foi enviado para a cozinha.`,
        });

        this.$router.push("/pedidos");
      } catch (erro) {
        this.alertaFormulario = {
          visivel: true,
          tipo: "erro",
          titulo: "Não foi possível concluir o pedido",
          mensagem:
            erro.message || "Erro de comunicação com o servidor. Tente novamente.",
          itens: [],
        };
      } finally {
        this.enviando = false;
      }
    },
  },
  watch: {
    pizza: {
      immediate: true,
      handler(novaPizza) {
        if (novaPizza && this.listaMassas.length === 0 && !this.carregandoOpcoes) {
          this.carregarOpcoes();
        }
      },
    },
  },
};
</script>

<style scoped>
.card-pedido {
  border-radius: 1rem;
  border: 1px solid #eadfd4 !important;
}

.badge-topo-limitado {
  position: absolute;
  top: 14px;
  left: 14px;
  background: linear-gradient(90deg, #b91c1c, #d97706);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
}

.resumo-total {
  background-color: #fdf6ec;
  border: 1px solid #f5d0a9;
}
</style>
