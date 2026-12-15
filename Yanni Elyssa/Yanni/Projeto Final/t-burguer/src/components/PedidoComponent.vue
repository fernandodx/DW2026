<template>
  <div class="mx-auto" style="max-width: 700px">
    <div class="card">
      <img
        :src="gloss.foto"
        :alt="gloss.nome"
        class="card-img-top"
        style="height: 200px; object-fit: cover"
      />
      <div class="card-body">
        <h2 class="card-title h4">{{ gloss.nome }}</h2>
        <p class="text-muted small">Campos com <span class="obrigatorio">*</span> são obrigatórios.</p>

        <alerta-component
          v-if="camposFaltando.length"
          class="mb-3"
          tipo="alerta"
          titulo="Preencha os campos obrigatórios"
          :itens="camposFaltando"
          fechavel
          @fechar="camposFaltando = []"
        />

        <form @submit.prevent="salvar" novalidate>
          <div class="mb-3">
            <label class="form-label fw-bold" for="nome"
              >Nome do cliente <span class="obrigatorio">*</span></label
            >
            <input
              id="nome"
              v-model="nomeCliente"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': invalidos.nome }"
              placeholder="Seu nome"
            />
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold" for="acabamento"
              >Acabamento <span class="obrigatorio">*</span></label
            >
            <select
              id="acabamento"
              v-model="acabamentoSelecionado"
              class="form-select"
              :class="{ 'is-invalid': invalidos.acabamento }"
            >
              <option value="">Selecione</option>
              <option
                v-for="acabamento in listaAcabamentos"
                :key="acabamento.id"
                :value="acabamento"
              >
                {{ acabamento.descricao }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Aromas (opcional)</label>
            <div v-for="aroma in listaAromas" :key="aroma.id" class="form-check">
              <input
                :id="'aroma' + aroma.id"
                v-model="aromasSelecionados"
                class="form-check-input"
                type="checkbox"
                :value="aroma.id"
              />
              <label class="form-check-label" :for="'aroma' + aroma.id">
                {{ aroma.nome }} (+ {{ formatarMoeda(aroma.valor) }})
              </label>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Extras (opcional)</label>
            <div v-for="extra in listaExtras" :key="extra.id" class="form-check">
              <input
                :id="'extra' + extra.id"
                v-model="extrasSelecionados"
                class="form-check-input"
                type="checkbox"
                :value="extra.id"
              />
              <label class="form-check-label" :for="'extra' + extra.id">
                {{ extra.nome }} (+ {{ formatarMoeda(extra.valor) }})
              </label>
            </div>
          </div>

          <div class="d-flex justify-content-between align-items-center mt-4">
            <span class="fw-bold fs-5">Total: {{ formatarMoeda(total) }}</span>
            <div class="d-flex gap-2">
              <router-link to="/pedidos" v-if="pedidoEdicao" class="btn btn-outline-secondary"
                >Cancelar</router-link
              >
              <button type="submit" class="btn btn-gloss" :disabled="enviando">
                {{ pedidoEdicao ? "Salvar alterações" : "Finalizar pedido" }}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import AlertaComponent from "./AlertaComponent.vue";
import { api } from "@/services/api";
import { notificarSucesso } from "@/store/feedback";
import { formatarMoeda } from "@/utils/formatar";

export default {
  name: "PedidoComponent",
  components: { AlertaComponent },
  props: {
    gloss: { type: Object, required: true },
    pedidoEdicao: { type: Object, default: null },
  },
  data() {
    return {
      listaAcabamentos: [],
      listaAromas: [],
      listaExtras: [],
      acabamentoSelecionado: "",
      nomeCliente: "",
      aromasSelecionados: [],
      extrasSelecionados: [],
      camposFaltando: [],
      invalidos: { nome: false, acabamento: false },
      enviando: false,
    };
  },
  computed: {
    total() {
      const aromas = this.listaAromas
        .filter((a) => this.aromasSelecionados.includes(a.id))
        .reduce((soma, a) => soma + a.valor, 0);
      const extras = this.listaExtras
        .filter((e) => this.extrasSelecionados.includes(e.id))
        .reduce((soma, e) => soma + e.valor, 0);
      return this.gloss.valor + aromas + extras;
    },
  },
  methods: {
    formatarMoeda,
    async carregarOpcoes() {
      try {
        const [acabamentos, opcionais] = await Promise.all([
          api.get("/acabamentos"),
          api.get("/opcionais"),
        ]);
        this.listaAcabamentos = acabamentos;
        this.listaAromas = opcionais.aromas;
        this.listaExtras = opcionais.extras;
        this.preencherEdicao();
      } catch (e) {
        // erro já notificado pelo serviço de API
      }
    },
    preencherEdicao() {
      const p = this.pedidoEdicao;
      if (!p) return;
      this.nomeCliente = p.nome;
      this.acabamentoSelecionado =
        this.listaAcabamentos.find((a) => a.id === p.acabamento.id) || "";
      this.aromasSelecionados = p.aromas.map((a) => a.id);
      this.extrasSelecionados = p.extras.map((e) => e.id);
    },
    validar() {
      this.camposFaltando = [];
      this.invalidos = { nome: false, acabamento: false };
      if (!this.nomeCliente.trim()) {
        this.camposFaltando.push("Nome do cliente");
        this.invalidos.nome = true;
      }
      if (!this.acabamentoSelecionado) {
        this.camposFaltando.push("Acabamento");
        this.invalidos.acabamento = true;
      }
      return this.camposFaltando.length === 0;
    },
    async salvar() {
      if (!this.validar()) return;
      this.enviando = true;
      const pedido = {
        nome: this.nomeCliente.trim(),
        acabamento: this.acabamentoSelecionado,
        aromas: this.listaAromas.filter((a) => this.aromasSelecionados.includes(a.id)),
        extras: this.listaExtras.filter((e) => this.extrasSelecionados.includes(e.id)),
        gloss: this.gloss,
        total: this.total,
        statusId: this.pedidoEdicao ? this.pedidoEdicao.statusId : 1,
      };
      try {
        if (this.pedidoEdicao) {
          await api.put(`/pedidos/${this.pedidoEdicao.id}`, {
            ...pedido,
            id: this.pedidoEdicao.id,
          });
          notificarSucesso(`Pedido de ${pedido.nome} atualizado.`, {
            titulo: "Pedido modificado",
          });
        } else {
          await api.post("/pedidos", pedido);
          notificarSucesso(`Pedido de ${pedido.nome} criado com sucesso.`, {
            titulo: "Pedido criado",
          });
        }
        this.$router.push("/pedidos");
      } catch (e) {
        // erro já notificado pelo serviço de API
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
  color: #d63b81;
  font-weight: 800;
}
</style>
