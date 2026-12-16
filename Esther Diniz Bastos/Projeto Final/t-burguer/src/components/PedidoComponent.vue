<template>
  <div>
    <alerta-component
      :visivel="alerta.visivel"
      :tipo="alerta.tipo"
      :titulo="alerta.titulo"
      :mensagem="alerta.mensagem"
      :listaItens="alerta.camposFaltantes"
      @fechar="alerta.visivel = false"
    />

    <loading-component
      v-if="carregando" mensagem="Carregando opções do pedido..."
    />

    <div v-else class="row g-4">
      <!-- Coluna da Esquerda: Formulário -->
      <div class="col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 p-4">
          <h2 class="h5 fw-bold mb-3 text-primary">1. Dados do Cliente & Entrega</h2>

          <form @submit.prevent="criarPedido">
            <div class="mb-3">
              <label class="form-label fw-semibold">Nome do Cliente *</label>
              <input
                v-model="nomeCliente" type="text" class="form-control form-control-lg bg-light" placeholder="Ex: Maria Silva"
              />
            </div>

            <div class="mb-4">
              <label class="form-label fw-semibold">Forma de Entrega / Retirada *</label>
              <select v-model="entregaSelecionada" class="form-select form-select-lg bg-light">
                <option value="" disabled>Selecione uma opção</option>
                <option
                  v-for="entrega in listaTiposEntrega"
                  :key="entrega.id"
                  :value="entrega"
                >
                  {{ entrega.descricao }}
                </option>
              </select>
            </div>

            <h2 class="h5 fw-bold mb-3 text-primary border-top pt-3">
              2. Acessórios Opcionais
            </h2>
            <div class="row g-2 mb-4">
              <div
                v-for="acessorio in listaAcessorios"
                :key="acessorio.id" class="col-12 col-md-6"
              >
                <label
                  class="border rounded-3 p-3 d-flex align-items-center justify-content-between gap-2 w-100"
                  :class="acessoriosSelecionados.includes(acessorio) ? 'border-primary bg-primary-subtle' : 'bg-light'" style="cursor: pointer"
                >
                  <div class="d-flex align-items-center gap-2">
                    <input
                      class="form-check-input mt-0" type="checkbox"
                      :value="acessorio" v-model="acessoriosSelecionados"
                    />
                    <span class="small fw-semibold">{{ acessorio.nome }}</span>
                  </div>
                  <span class="badge bg-success">
                    +R$ {{ Number(acessorio.valor).toFixed(2).replace(".", ",") }}
                  </span>
                </label>
              </div>
            </div>

            <h2 class="h5 fw-bold mb-3 text-primary border-top pt-3">
              3. Cabos & Energia
            </h2>
            <div class="row g-2 mb-4">
              <div
                v-for="cabo in listaCabosEnergia"
                :key="cabo.id" class="col-12 col-md-6"
              >
                <label
                  class="border rounded-3 p-3 d-flex align-items-center justify-content-between gap-2 w-100"
                  :class="cabosSelecionados.includes(cabo) ? 'border-primary bg-primary-subtle' : 'bg-light'" style="cursor: pointer"
                >
                  <div class="d-flex align-items-center gap-2">
                    <input
                      class="form-check-input mt-0" type="checkbox"
                      :value="cabo" v-model="cabosSelecionados"
                    />
                    <span class="small fw-semibold">{{ cabo.nome }}</span>
                  </div>
                  <span class="badge bg-success">
                    +R$ {{ Number(cabo.valor).toFixed(2).replace(".", ",") }}
                  </span>
                </label>
              </div>
            </div>

            <button
              type="submit" class="btn btn-primary btn-lg fw-bold w-100 rounded-3 py-3 shadow-sm"
              :disabled="enviando"
            >
              {{ enviando ? "Registrando pedido..." : " Confirmar e Finalizar Pedido" }}
            </button>
          </form>
        </div>
      </div>

      <!-- Coluna da Direita: Resumo do Produto estilo E-commerce -->
      <div class="col-lg-5">
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden sticky-top" style="top: 85px">
          <img
            :src=" produto
                ? produto.foto
                : 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80'
            " class="card-img-top" style="height: 210px; object-fit: cover" alt="Produto selecionado"
            @error="fotoQuebrada"
          />
          <div class="card-body p-4">
            <span class="badge bg-primary-subtle text-primary mb-2">RESUMO DO PEDIDO</span>
            <h3 class="h5 fw-bold mb-1">
              {{ produto ? produto.nome : "Nenhum produto selecionado" }}
            </h3>
            <p v-if="produto" class="text-muted small mb-3">
              {{ produto.descricao }}
            </p>

            <ul class="list-group list-group-flush small mb-3">
              <li class="list-group-item d-flex justify-content-between px-0">
                <span>Produto base</span>
                <span class="fw-bold">
R$ {{ Number(produto?.valor || 0).toFixed(2).replace(".", ",") }}
                </span>
              </li>
              <li
                v-for="ac in acessoriosSelecionados"
                :key="'res-ac-' + ac.id" class="list-group-item d-flex justify-content-between px-0 text-secondary"
              >
                <span>+ {{ ac.nome }}</span>
                <span>R$ {{ Number(ac.valor).toFixed(2).replace(".", ",") }}</span>
              </li>
              <li
                v-for="cb in cabosSelecionados"
                :key="'res-cb-' + cb.id" class="list-group-item d-flex justify-content-between px-0 text-secondary"
              >
                <span>+ {{ cb.nome }}</span>
                <span>R$ {{ Number(cb.valor).toFixed(2).replace(".", ",") }}</span>
              </li>
            </ul>

            <div class="bg-light rounded-3 p-3 border d-flex justify-content-between align-items-center">
              <div>
                <span class="small text-muted d-block">Total à vista</span>
                <small class="text-success fw-semibold">ou até 6x sem juros</small>
              </div>
              <span class="h3 fw-bold text-primary mb-0">R$ {{ valorTotal }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";
import { IMG_FALLBACK, API_URL } from "@/config";

export default {
  name: "PedidoComponent",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  props: {
    produto: { type: Object, default: null },
  },
  data() {
    return {
      listaTiposEntrega: [],
      listaAcessorios: [],
      listaCabosEnergia: [],
      entregaSelecionada: "",
      nomeCliente: "",
      acessoriosSelecionados: [],
      cabosSelecionados: [],
      carregando: false,
      enviando: false,
      alerta: {
        visivel: false,
        tipo: "alerta",
        titulo: "",
        mensagem: "",
        camposFaltantes: [],
      },
    };
  },
  computed: {
    valorTotal() {
      const base = this.produto ? Number(this.produto.valor) : 0;
      const totalAcessorios = this.acessoriosSelecionados.reduce(
        (acc, item) => acc + Number(item.valor),
        0
      );
      const totalCabos = this.cabosSelecionados.reduce(
        (acc, item) => acc + Number(item.valor),
        0
      );
      return (base + totalAcessorios + totalCabos).toFixed(2).replace(".", ",");
    },
  },
  methods: {
    fotoQuebrada(event) {
      event.target.onerror = null;
      event.target.src = IMG_FALLBACK;
    },
    async carregarOpcoes() {
      this.carregando = true;
      try {
        const [resEntrega, resOpcionais] = await Promise.all([
          fetch(`${API_URL}/tipos_entrega`),
          fetch(`${API_URL}/opcionais`),
        ]);
        if (!resEntrega.ok || !resOpcionais.ok) {
          throw new Error("Erro ao buscar opções.");
        }
        this.listaTiposEntrega = await resEntrega.json();
        const opcionais = await resOpcionais.json();
        this.listaCabosEnergia = opcionais.cabos_energia || [];
        this.listaAcessorios = opcionais.acessorios || [];
      } catch (error) {
        this.alerta = {
          visivel: true,
          tipo: "erro",
          titulo: "Erro de comunicação",
          mensagem: "Não foi possível carregar as opções de entrega e acessórios.",
          camposFaltantes: [],
        };
      } finally {
        this.carregando = false;
      }
    },
    validarCamposObrigatorios() {
      const faltantes = [];
      if (!this.produto) {
        faltantes.push("Produto (volte ao catálogo e selecione um item)");
      }
      if (!this.nomeCliente || !this.nomeCliente.trim()) {
        faltantes.push("Nome do Cliente");
      }
      if (!this.entregaSelecionada) {
        faltantes.push("Forma de Entrega / Retirada");
      }

      if (faltantes.length > 0) {
        this.alerta = {
          visivel: true,
          tipo: "alerta",
          titulo: "Campos obrigatórios não preenchidos",
          mensagem: "Por favor, preencha os seguintes campos antes de finalizar o pedido:",
          camposFaltantes: faltantes,
        };
        window.scrollTo({ top: 0, behavior: "smooth" });
        return false;
      }
      return true;
    },
    async criarPedido() {
      this.alerta.visivel = false;
      if (!this.validarCamposObrigatorios()) return;

      this.enviando = true;
      const novoPedido = {
        nome: this.nomeCliente.trim(),
        entrega: this.entregaSelecionada,
        acessorios: this.acessoriosSelecionados,
        cabos_energia: this.cabosSelecionados,
        produto: this.produto,
        statusId: 6,
      };

      try {
        const response = await fetch(`${API_URL}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(novoPedido),
        });

        if (!response.ok) throw new Error("Erro ao salvar pedido.");

        this.$router.push({
          path: "/pedidos",
          query: { notificacao: "criado", cliente: novoPedido.nome },
        });
      } catch (error) {
        this.alerta = {
          visivel: true,
          tipo: "erro",
          titulo: "Falha ao registrar pedido",
          mensagem: "Ocorreu um erro ao enviar seu pedido. Tente novamente.",
          camposFaltantes: [],
        };
      } finally {
        this.enviando = false;
      }
    },
  },
  mounted() {
    this.carregarOpcoes();
  },
};
</script>
