<template>
  <div class="mx-auto text-start" style="max-width: 700px">
    <div class="card">
      <img
        :src="drink.foto"
        :alt="drink.nome"
        class="card-img-top"
        style="height: 220px; object-fit: cover"
      />
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-start mb-3 gap-2">
          <div>
            <h2 class="card-title h4 mb-0">{{ drink.nome }}</h2>
            <small class="text-body-secondary">{{ drink.copo }}</small>
          </div>
          <span class="badge preco fs-6">R$ {{ drink.valor }}</span>
        </div>

        <loading-component
          v-if="carregando"
          mensagem="Buscando as opções do bar..."
        />

        <alert-component
          v-else-if="erroCarregamento"
          tipo="erro"
          titulo="Não foi possível carregar as opções"
          :mensagem="erroCarregamento"
        />

        <form v-else @submit.prevent="criarPedido" novalidate>
          <!-- 2.3: avisa logo de início quais campos são obrigatórios -->
          <alert-component
            tipo="info"
            titulo="Campos obrigatórios"
            mensagem="Os campos marcados com * precisam ser preenchidos: Nome, Mesa e Intensidade."
            class="mb-3"
          />

          <!-- aparece só quando o usuário tenta enviar com campo vazio -->
          <alert-component
            v-if="camposFaltando.length"
            tipo="alerta"
            titulo="Preencha os campos obrigatórios:"
            :itens="camposFaltando"
            class="mb-3"
          />

          <div class="row g-3 mb-3">
            <div class="col-sm-8">
              <label for="nome" class="form-label fw-bold">
                Nome do cliente <span class="obrigatorio">*</span>
              </label>
              <input
                id="nome"
                v-model.trim="nomeCliente"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': campoInvalido('Nome do cliente') }"
                placeholder="Seu nome"
                maxlength="60"
              />
            </div>
            <div class="col-sm-4">
              <label for="mesa" class="form-label fw-bold">
                Mesa <span class="obrigatorio">*</span>
              </label>
              <input
                id="mesa"
                v-model.number="mesa"
                type="number"
                min="1"
                max="99"
                class="form-control"
                :class="{ 'is-invalid': campoInvalido('Mesa (de 1 a 99)') }"
                placeholder="Nº"
              />
            </div>
          </div>

          <div class="mb-3">
            <label for="intensidade" class="form-label fw-bold">
              Intensidade <span class="obrigatorio">*</span>
            </label>
            <select
              id="intensidade"
              v-model="intensidadeSelecionada"
              class="form-select"
              :class="{ 'is-invalid': campoInvalido('Intensidade') }"
            >
              <option :value="null">Selecione</option>
              <option
                v-for="intensidade in listaIntensidades"
                :key="intensidade.id"
                :value="intensidade"
              >
                {{ intensidade.descricao }}
              </option>
            </select>
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <span class="form-label fw-bold d-block mb-2">Adicionais</span>
              <div class="border rounded p-2">
                <div
                  v-for="adicional in listaAdicionais"
                  :key="adicional.id"
                  class="form-check"
                >
                  <input
                    :id="`adicional-${adicional.id}`"
                    :value="adicional"
                    v-model="adicionaisSelecionados"
                    type="checkbox"
                    class="form-check-input"
                  />
                  <label
                    class="form-check-label d-flex justify-content-between"
                    :for="`adicional-${adicional.id}`"
                  >
                    {{ adicional.nome }}
                    <small class="text-body-secondary">+ R$ {{ adicional.valor }}</small>
                  </label>
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <span class="form-label fw-bold d-block mb-2">Petiscos</span>
              <div class="border rounded p-2">
                <div
                  v-for="petisco in listaPetiscos"
                  :key="petisco.id"
                  class="form-check"
                >
                  <input
                    :id="`petisco-${petisco.id}`"
                    :value="petisco"
                    v-model="petiscosSelecionados"
                    type="checkbox"
                    class="form-check-input"
                  />
                  <label
                    class="form-check-label d-flex justify-content-between"
                    :for="`petisco-${petisco.id}`"
                  >
                    {{ petisco.nome }}
                    <small class="text-body-secondary">+ R$ {{ petisco.valor }}</small>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="mb-3">
            <label for="observacao" class="form-label fw-bold">
              Observação <small class="text-body-secondary fw-normal">(opcional)</small>
            </label>
            <textarea
              id="observacao"
              v-model.trim="observacao"
              class="form-control"
              rows="2"
              maxlength="200"
              placeholder="Ex.: pouco gelo, sem canudo..."
            ></textarea>
          </div>

          <div class="d-flex justify-content-between align-items-center mb-3 total">
            <span>Total do pedido</span>
            <strong class="fs-4">R$ {{ valorTotal }}</strong>
          </div>

          <button type="submit" class="btn btn-bar w-100 py-2" :disabled="enviando">
            <span v-if="enviando" class="spinner-border spinner-border-sm me-2"></span>
            {{ enviando ? "Enviando pedido..." : "Confirmar pedido" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import api from "@/services/api.js";
import { notificar } from "@/services/notificacoes.js";
import AlertComponent from "./AlertComponent.vue";
import LoadingComponent from "./LoadingComponent.vue";

export default {
  name: "PedidoComponent",
  components: { AlertComponent, LoadingComponent },
  props: {
    drink: { type: Object, required: true },
  },
  data() {
    return {
      listaIntensidades: [],
      listaAdicionais: [],
      listaPetiscos: [],
      nomeCliente: "",
      mesa: null,
      intensidadeSelecionada: null,
      adicionaisSelecionados: [],
      petiscosSelecionados: [],
      observacao: "",
      camposFaltando: [],
      carregando: false,
      erroCarregamento: "",
      enviando: false,
    };
  },
  computed: {
    valorTotal() {
      const somar = (lista) => lista.reduce((total, item) => total + item.valor, 0);
      return (
        this.drink.valor +
        somar(this.adicionaisSelecionados) +
        somar(this.petiscosSelecionados)
      );
    },
  },
  methods: {
    async carregarOpcoes() {
      this.carregando = true;
      this.erroCarregamento = "";
      try {
        // as duas buscas são independentes, então rodam ao mesmo tempo
        const [intensidades, opcionais] = await Promise.all([
          api.buscarIntensidades(),
          api.buscarOpcionais(),
        ]);
        this.listaIntensidades = intensidades;
        this.listaAdicionais = opcionais.adicionais;
        this.listaPetiscos = opcionais.petiscos;
      } catch (e) {
        this.erroCarregamento = e.message;
      } finally {
        this.carregando = false;
      }
    },
    validar() {
      const faltando = [];
      if (!this.nomeCliente) faltando.push("Nome do cliente");
      if (!Number.isInteger(this.mesa) || this.mesa < 1 || this.mesa > 99) {
        faltando.push("Mesa (de 1 a 99)");
      }
      if (!this.intensidadeSelecionada) faltando.push("Intensidade");
      this.camposFaltando = faltando;
      return faltando.length === 0;
    },
    campoInvalido(nomeCampo) {
      return this.camposFaltando.includes(nomeCampo);
    },
    async criarPedido() {
      if (!this.validar()) {
        notificar("alerta", "Faltam campos obrigatórios no pedido.");
        return;
      }

      this.enviando = true;
      try {
        const pedidoCriado = await api.criarPedido({
          nome: this.nomeCliente,
          mesa: this.mesa,
          drink: this.drink,
          intensidade: this.intensidadeSelecionada,
          adicionais: this.adicionaisSelecionados,
          petiscos: this.petiscosSelecionados,
          observacao: this.observacao,
          valorTotal: this.valorTotal,
          statusId: 1,
        });
        notificar(
          "sucesso",
          `${pedidoCriado.drink.nome} para ${pedidoCriado.nome} (mesa ${pedidoCriado.mesa}).`,
          `Pedido #${pedidoCriado.id} criado!`
        );
        // 2.5: depois de criar, vai direto para a lista de pedidos
        this.$router.push("/pedidos");
      } catch (e) {
        notificar("erro", e.message, "Não foi possível criar o pedido");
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

<style scoped>
.obrigatorio {
  color: var(--bar-ambar);
}
.total {
  border-top: 1px dashed rgba(255, 255, 255, 0.2);
  padding-top: 12px;
}
.total strong {
  color: var(--bar-menta);
}
</style>
