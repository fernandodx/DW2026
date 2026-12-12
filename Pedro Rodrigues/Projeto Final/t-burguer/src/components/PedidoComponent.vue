<template>
  <div class="mx-auto text-start" style="max-width: 700px">
    <div class="card">
      <img
        :src="camisa.foto"
        :alt="camisa.nome"
        class="card-img-top bg-white p-2"
        style="height: 260px; object-fit: contain"
        @error="$event.target.src = '/img/sem-foto.svg'"
      />
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <h2 class="card-title h4">{{ camisa.nome }}</h2>
          <span class="badge bg-success fs-6">
            {{ formatarPreco(camisa.valor) }}
          </span>
        </div>
        <span v-if="camisa.eh_limitada" class="badge bg-warning text-dark mb-2">
          <i class="bi bi-star-fill"></i> Edição limitada
        </span>
        <p class="text-muted small">{{ camisa.descricao }}</p>

        <div ref="areaAlerta">
          <alerta-component
            :mensagem="mensagemAlerta"
            :tipo="tipoAlerta"
            :itens="itensAlerta"
            @fechar="mensagemAlerta = ''"
          />
        </div>

        <div v-if="carregando" class="text-center py-4">
          <div class="spinner-border text-success" role="status"></div>
          <p class="text-muted mt-2 mb-0">
            Carregando opções de personalização...
          </p>
        </div>

        <form v-else @submit.prevent="criarPedido" novalidate>
          <!-- fieldset desabilitado bloqueia todos os campos de uma vez -->
          <fieldset :disabled="enviando || erroCarregamento">
            <p class="small text-muted">
              Campos marcados com <span class="text-danger">*</span> são
              obrigatórios.
            </p>
            <div class="mb-3">
              <label for="nomeCliente" class="form-label fw-bold"
                >Nome do cliente <span class="text-danger">*</span></label
              >
              <input
                id="nomeCliente"
                v-model="nomeCliente"
                type="text"
                class="form-control"
                placeholder="Seu nome"
                maxlength="60"
              />
            </div>
            <div class="mb-3">
              <label for="camisaSelecionada" class="form-label fw-bold"
                >Camisa selecionada</label
              >
              <input
                id="camisaSelecionada"
                :value="camisa.nome"
                type="text"
                class="form-control"
                readonly
              />
            </div>
            <div class="mb-3">
              <label for="tamanho" class="form-label fw-bold"
                >Tamanho <span class="text-danger">*</span></label
              >
              <select
                id="tamanho"
                v-model="tamanhoSelecionado"
                class="form-select"
              >
                <option value="">Selecione</option>
                <option
                  v-for="tamanho in listaTamanhos"
                  :key="tamanho.id"
                  :value="tamanho"
                >
                  {{ tamanho.descricao }}
                </option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Personalização</label>
              <div class="border rounded p-2">
                <div class="form-check">
                  <input
                    id="personalizar"
                    v-model="personalizar"
                    type="checkbox"
                    class="form-check-input"
                  />
                  <label for="personalizar" class="form-check-label">
                    Personalizar com nome e número (+
                    {{ formatarPreco(valorEstampa) }})
                  </label>
                </div>
                <div v-if="personalizar" class="row g-2 mt-1">
                  <div class="col-8">
                    <label for="nomeEstampa" class="form-label small"
                      >Nome para estampa
                      <span class="text-danger">*</span></label
                    >
                    <input
                      id="nomeEstampa"
                      v-model="nomeEstampa"
                      type="text"
                      class="form-control"
                      placeholder="Ex.: RONALDO"
                      maxlength="12"
                    />
                  </div>
                  <div class="col-4">
                    <label for="numeroEstampa" class="form-label small"
                      >Número <span class="text-danger">*</span></label
                    >
                    <input
                      id="numeroEstampa"
                      v-model="numeroEstampa"
                      type="number"
                      class="form-control"
                      placeholder="0 a 99"
                      min="0"
                      max="99"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Adicionais</label>
              <div class="border rounded p-2">
                <div
                  v-for="item in listaPersonalizacoes"
                  :key="item.id"
                  class="form-check"
                >
                  <input
                    :id="'personalizacao-' + item.id"
                    :value="item"
                    v-model="listaPersonalizacoesSelecionadas"
                    type="checkbox"
                    class="form-check-input"
                  />
                  <label
                    :for="'personalizacao-' + item.id"
                    class="form-check-label"
                  >
                    {{ item.nome }} (+ {{ formatarPreco(item.valor) }})
                  </label>
                </div>
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Acessórios</label>
              <div class="border rounded p-2">
                <div
                  v-for="acessorio in listaAcessorios"
                  :key="acessorio.id"
                  class="form-check"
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
                    class="form-check-label"
                  >
                    {{ acessorio.nome }} (+
                    {{ formatarPreco(acessorio.valor) }})
                  </label>
                </div>
              </div>
            </div>
            <div
              class="d-flex justify-content-between align-items-center border-top pt-3 mb-3"
            >
              <span class="fw-bold">Valor total</span>
              <span class="fs-4 fw-bold text-success">
                {{ formatarPreco(valorTotal) }}
              </span>
            </div>
            <button type="submit" class="btn btn-success fw-bold w-100">
              <span v-if="enviando">
                <span
                  class="spinner-border spinner-border-sm me-1"
                  role="status"
                ></span>
                Enviando pedido...
              </span>
              <span v-else>Confirmar pedido</span>
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "@/components/AlertaComponent.vue";

export default {
  name: "PedidoComponent",
  components: { AlertaComponent },
  props: {
    camisa: { type: Object, required: true },
  },
  data() {
    return {
      listaTamanhos: [],
      listaPersonalizacoes: [],
      listaAcessorios: [],
      valorEstampa: 0,
      nomeCliente: "",
      tamanhoSelecionado: "",
      personalizar: false,
      nomeEstampa: "",
      numeroEstampa: "",
      listaPersonalizacoesSelecionadas: [],
      listaAcessoriosSelecionados: [],
      carregando: false,
      erroCarregamento: false,
      enviando: false,
      mensagemAlerta: "",
      tipoAlerta: "info",
      itensAlerta: [],
    };
  },
  computed: {
    valorTotal() {
      let total = this.camisa.valor;
      if (this.personalizar) {
        total += this.valorEstampa;
      }
      this.listaPersonalizacoesSelecionadas.forEach((item) => {
        total += item.valor;
      });
      this.listaAcessoriosSelecionados.forEach((acessorio) => {
        total += acessorio.valor;
      });
      // Arredonda para 2 casas e evita resultados como 189.79999999
      return Math.round(total * 100) / 100;
    },
  },
  methods: {
    mostrarAlerta(tipo, mensagem, itens = []) {
      this.tipoAlerta = tipo;
      this.mensagemAlerta = mensagem;
      this.itensAlerta = itens;
      this.$nextTick(() => {
        this.$refs.areaAlerta.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      });
    },
    erroDeCarregamento() {
      this.erroCarregamento = true;
      this.mostrarAlerta(
        "danger",
        "Não foi possível carregar as opções de personalização. Verifique se o servidor está em execução e recarregue a página."
      );
    },
    async getTamanhos() {
      try {
        const response = await fetch(`${this.$apiUrl}/tamanhos`);
        if (!response.ok) {
          this.erroDeCarregamento();
          return;
        }
        this.listaTamanhos = await response.json();
      } catch (erro) {
        console.error(erro);
        this.erroDeCarregamento();
      }
    },
    async getOpcionais() {
      try {
        const response = await fetch(`${this.$apiUrl}/opcionais`);
        if (!response.ok) {
          this.erroDeCarregamento();
          return;
        }
        const opcionais = await response.json();
        this.valorEstampa = opcionais.estampa.valor;
        this.listaPersonalizacoes = opcionais.personalizacoes;
        this.listaAcessorios = opcionais.acessorios;
      } catch (erro) {
        console.error(erro);
        this.erroDeCarregamento();
      }
    },
    validarFormulario() {
      const erros = [];
      const nome = this.nomeCliente.trim();
      if (nome.length === 0) {
        erros.push("Nome do cliente.");
      } else if (nome.length < 3) {
        erros.push("Nome do cliente: informe pelo menos 3 letras.");
      }
      if (!this.tamanhoSelecionado) {
        erros.push("Tamanho da camisa.");
      }
      if (this.personalizar) {
        const nomeEstampa = this.nomeEstampa.trim();
        if (nomeEstampa.length === 0) {
          erros.push("Nome para estampa.");
        } else if (!/^[A-Za-zÀ-ÿ ]{1,12}$/.test(nomeEstampa)) {
          erros.push("Nome para estampa: use de 1 a 12 letras, sem números.");
        }
        const numero = this.numeroEstampa;
        if (numero === "") {
          erros.push("Número para estampa.");
        } else if (!Number.isInteger(numero) || numero < 0 || numero > 99) {
          erros.push("Número para estampa: use um número inteiro de 0 a 99.");
        }
      }
      return erros;
    },
    async criarPedido() {
      // Impede um segundo envio enquanto o primeiro está em andamento
      if (this.enviando) {
        return;
      }

      const erros = this.validarFormulario();
      if (erros.length > 0) {
        this.mostrarAlerta(
          "warning",
          "Preencha corretamente os campos obrigatórios:",
          erros
        );
        return;
      }

      this.mensagemAlerta = "";
      this.enviando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente.trim(),
            camisa: this.camisa,
            tamanho: this.tamanhoSelecionado,
            estampa: this.personalizar
              ? {
                  nome: this.nomeEstampa.trim().toUpperCase(),
                  numero: this.numeroEstampa,
                  valor: this.valorEstampa,
                }
              : null,
            personalizacoes: this.listaPersonalizacoesSelecionadas,
            acessorios: this.listaAcessoriosSelecionados,
            valorTotal: this.valorTotal,
            statusId: 1,
          }),
        });
        if (response.status === 400) {
          const resposta = await response.json();
          this.mostrarAlerta(
            "warning",
            "O servidor recusou o pedido:",
            resposta.detalhes || []
          );
          return;
        }
        if (!response.ok) {
          this.mostrarAlerta(
            "danger",
            `Não foi possível registrar o pedido (código ${response.status}). Tente novamente.`
          );
          return;
        }
        const pedido = await response.json();
        // A mensagem fica guardada até a página de pedidos exibi-la e apagá-la
        sessionStorage.setItem(
          "mensagemPedido",
          `Pedido nº ${pedido.id} de ${pedido.nome} realizado com sucesso!`
        );
        this.$router.push("/pedidos");
      } catch (erro) {
        console.error(erro);
        this.mostrarAlerta(
          "danger",
          "Erro de comunicação com a API. O pedido não foi registrado."
        );
      } finally {
        this.enviando = false;
      }
    },
    formatarPreco(valor) {
      return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    },
  },
  async mounted() {
    this.carregando = true;
    // As duas consultas rodam ao mesmo tempo; cada uma trata o próprio erro
    await Promise.all([this.getTamanhos(), this.getOpcionais()]);
    this.carregando = false;
  },
};
</script>
