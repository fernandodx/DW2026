<template>
  <div class="pedido mx-auto">
    <div class="cartao overflow-hidden">
      <div class="pedido__topo" :class="{ 'pedido__topo--limitado': prato.limitado }">
        <img :src="prato.foto" :alt="prato.nome" />
        <div class="pedido__resumo">
          <span v-if="prato.limitado" class="badge selo-limitado mb-2">
            <i class="bi bi-stars" aria-hidden="true"></i> Edição limitada
          </span>
          <h3 class="h4 mb-1">{{ prato.nome }}</h3>
          <p class="mb-2 small">{{ prato.descricao }}</p>
          <strong class="pedido__preco">{{ formatarMoeda(prato.valor) }}</strong>
        </div>
      </div>

      <div class="p-3 p-md-4">
        <loading-component v-if="carregandoOpcoes" texto="Carregando opções..." />

        <alerta-component
          v-else-if="erroOpcoes"
          tipo="erro"
          titulo="Não foi possível carregar as opções"
          :mensagem="erroOpcoes"
        >
          <button class="btn btn-sm btn-sakura mt-2" @click="carregarOpcoes">
            Tentar de novo
          </button>
        </alerta-component>

        <form v-else novalidate @submit.prevent="criarPedido">
          <!-- 2.3: o alerta informa quais campos são obrigatórios -->
          <div ref="topoForm" class="mb-3">
            <alerta-component
              v-if="camposFaltando.length"
              tipo="alerta"
              titulo="Preencha os campos obrigatórios"
              mensagem="Para enviar o pedido, falta preencher:"
              :itens="camposFaltando"
              fechavel
              @fechar="camposFaltando = []"
            />
            <alerta-component
              v-else
              tipo="info"
              titulo="Campos obrigatórios"
              mensagem="Os campos marcados com * são obrigatórios: Nome do cliente e Preparo. Acompanhamentos, bebidas e observação são opcionais."
            />
          </div>

          <div class="mb-3">
            <label for="nome" class="form-label fw-bold">
              Nome do cliente<span class="obrigatorio" aria-hidden="true">*</span>
            </label>
            <input
              id="nome"
              v-model.trim="nomeCliente"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': tentouEnviar && !nomeValido }"
              placeholder="Como devemos te chamar?"
              maxlength="60"
              autocomplete="name"
              required
              aria-required="true"
            />
            <div class="invalid-feedback">Informe um nome com pelo menos 2 letras.</div>
          </div>

          <div class="mb-3">
            <label for="preparo" class="form-label fw-bold">
              Preparo<span class="obrigatorio" aria-hidden="true">*</span>
            </label>
            <select
              id="preparo"
              v-model="preparoSelecionado"
              class="form-select"
              :class="{ 'is-invalid': tentouEnviar && !preparoSelecionado }"
              required
              aria-required="true"
            >
              <option :value="null" disabled>Selecione</option>
              <option v-for="tipo in listaPreparos" :key="tipo.id" :value="tipo">
                {{ tipo.descricao }}
              </option>
            </select>
            <div class="invalid-feedback">Escolha como o prato deve ser preparado.</div>
          </div>

          <fieldset class="mb-3">
            <legend class="form-label fw-bold fs-6">
              Acompanhamentos <span class="text-muted fw-normal">(opcional)</span>
            </legend>
            <div class="opcoes">
              <label
                v-for="item in listaAcompanhamentos"
                :key="item.id"
                class="opcao"
                :class="{ 'opcao--marcada': acompanhamentosSelecionados.includes(item) }"
              >
                <input
                  v-model="acompanhamentosSelecionados"
                  :value="item"
                  type="checkbox"
                  class="form-check-input"
                />
                <img :src="item.foto" alt="" />
                <span class="opcao__nome">
                  {{ item.nome }}
                  <span v-if="item.eh_novidade" class="badge selo-novo ms-1">Novo</span>
                </span>
                <span class="opcao__preco">+ {{ formatarMoeda(item.valor) }}</span>
              </label>
            </div>
          </fieldset>

          <fieldset class="mb-3">
            <legend class="form-label fw-bold fs-6">
              Bebidas <span class="text-muted fw-normal">(opcional)</span>
            </legend>
            <div class="opcoes">
              <label
                v-for="item in listaBebidas"
                :key="item.id"
                class="opcao"
                :class="{ 'opcao--marcada': bebidasSelecionadas.includes(item) }"
              >
                <input
                  v-model="bebidasSelecionadas"
                  :value="item"
                  type="checkbox"
                  class="form-check-input"
                />
                <img :src="item.foto" alt="" />
                <span class="opcao__nome">{{ item.nome }}</span>
                <span class="opcao__preco">+ {{ formatarMoeda(item.valor) }}</span>
              </label>
            </div>
          </fieldset>

          <div class="mb-4">
            <label for="obs" class="form-label fw-bold">
              Observação <span class="text-muted fw-normal">(opcional)</span>
            </label>
            <textarea
              id="obs"
              v-model.trim="observacao"
              class="form-control"
              rows="2"
              maxlength="140"
              placeholder="Ex.: sem gergelim, wasabi à parte..."
            ></textarea>
          </div>

          <div class="total">
            <span>Total do pedido</span>
            <strong>{{ formatarMoeda(total) }}</strong>
          </div>

          <button
            type="submit"
            class="btn btn-sakura btn-lg w-100 mt-3"
            :disabled="enviando"
          >
            <span
              v-if="enviando"
              class="spinner-border spinner-border-sm me-2"
              aria-hidden="true"
            ></span>
            {{ enviando ? "Enviando pedido..." : "Confirmar pedido" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from "@/services/api";
import { notificar } from "@/stores/notificacoes";
import { formatarMoeda, calcularTotal } from "@/utils/formatar";
import AlertaComponent from "./AlertaComponent.vue";
import LoadingComponent from "./LoadingComponent.vue";

export default {
  name: "PedidoComponent",
  components: { AlertaComponent, LoadingComponent },
  props: {
    prato: { type: Object, required: true },
  },
  data() {
    return {
      listaPreparos: [],
      listaAcompanhamentos: [],
      listaBebidas: [],
      nomeCliente: "",
      preparoSelecionado: null,
      acompanhamentosSelecionados: [],
      bebidasSelecionadas: [],
      observacao: "",
      carregandoOpcoes: true,
      erroOpcoes: "",
      tentouEnviar: false,
      camposFaltando: [],
      enviando: false,
    };
  },
  computed: {
    nomeValido() {
      return this.nomeCliente.length >= 2;
    },
    total() {
      return calcularTotal(
        this.prato,
        this.acompanhamentosSelecionados,
        this.bebidasSelecionadas
      );
    },
  },
  watch: {
    // assim que o usuário corrige um campo, a lista do alerta é atualizada
    nomeCliente() {
      if (this.tentouEnviar) this.camposFaltando = this.validar();
    },
    preparoSelecionado() {
      if (this.tentouEnviar) this.camposFaltando = this.validar();
    },
  },
  methods: {
    formatarMoeda,
    async carregarOpcoes() {
      this.carregandoOpcoes = true;
      this.erroOpcoes = "";
      try {
        // as duas consultas rodam em paralelo
        const [preparos, opcionais] = await Promise.all([
          api.get("/tipos_preparo"),
          api.get("/opcionais"),
        ]);
        this.listaPreparos = preparos;
        this.listaAcompanhamentos = opcionais.acompanhamentos || [];
        this.listaBebidas = opcionais.bebidas || [];
      } catch (e) {
        this.erroOpcoes = e.message;
      } finally {
        this.carregandoOpcoes = false;
      }
    },
    validar() {
      const faltando = [];
      if (!this.nomeValido) faltando.push("Nome do cliente (mínimo 2 letras)");
      if (!this.preparoSelecionado) faltando.push("Preparo");
      return faltando;
    },
    async criarPedido() {
      this.tentouEnviar = true;
      this.camposFaltando = this.validar();
      if (this.camposFaltando.length) {
        this.$refs.topoForm.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      this.enviando = true;
      try {
        const pedido = await api.post("/pedidos", {
          nome: this.nomeCliente,
          preparo: this.preparoSelecionado,
          prato: { ...this.prato },
          acompanhamentos: [...this.acompanhamentosSelecionados],
          bebidas: [...this.bebidasSelecionadas],
          observacao: this.observacao,
          total: this.total,
          statusId: 5,
        });
        notificar.sucesso(
          `Pedido #${pedido.id} criado!`,
          `${this.prato.nome} para ${this.nomeCliente}. Total: ${formatarMoeda(pedido.total ?? this.total)}.`
        );
        // 2.5: depois de criar, vai para a lista de pedidos
        this.$router.push({ path: "/pedidos", query: { novo: pedido.id } });
      } catch (e) {
        notificar.erro("Não foi possível criar o pedido", e.message);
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
.pedido {
  max-width: 720px;
  text-align: left;
}
.pedido__topo {
  display: flex;
  gap: 1.25rem;
  align-items: center;
  padding: 1.25rem;
  background: var(--sumi);
  color: var(--washi);
}
.pedido__topo img {
  width: 170px;
  height: 128px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}
.pedido__topo--limitado {
  background: linear-gradient(160deg, #2a1a1d, #140e0f);
  border-bottom: 3px solid var(--ouro);
}
.pedido__preco {
  color: var(--sakura-rosa);
  font-size: 1.2rem;
}
.pedido__topo--limitado .pedido__preco {
  color: var(--ouro-claro);
}
@media (max-width: 576px) {
  .pedido__topo {
    flex-direction: column;
    align-items: stretch;
  }
  .pedido__topo img {
    width: 100%;
    height: 170px;
  }
}

.opcoes {
  display: grid;
  gap: 0.5rem;
}
.opcao {
  display: grid;
  grid-template-columns: auto 52px 1fr auto;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--washi-escuro);
  border-radius: 10px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.opcao:hover {
  border-color: var(--sakura-rosa);
}
.opcao--marcada {
  border-color: var(--sakura-vermelho);
  background: #fff3f5;
}
.opcao .form-check-input {
  margin: 0;
}
.opcao img {
  width: 52px;
  height: 40px;
  object-fit: cover;
  border-radius: 6px;
}
.opcao__preco {
  font-weight: 700;
  color: var(--sumi-suave);
  white-space: nowrap;
}
.total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 0.85rem 1rem;
  border-radius: 10px;
  background: var(--washi);
  font-weight: 600;
}
.total strong {
  font-size: 1.4rem;
  color: var(--sakura-vermelho);
}
</style>
