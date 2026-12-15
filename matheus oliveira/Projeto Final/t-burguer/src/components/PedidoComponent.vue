<template>
  <div class="pedido">
    <img :src="donut.foto" :alt="`Donut ${donut.nome}`" class="pedido__foto" />
    <div class="pedido__corpo">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
        <h3 class="pedido__nome">{{ donut.nome }}</h3>
        <span class="badge rounded-pill text-bg-light border">{{ formatarMoeda(donut.valor) }} · cada</span>
      </div>
      <p class="text-muted mb-3">{{ donut.descricao }}</p>

      <!-- Aviso permanente: quais campos são obrigatórios -->
      <alert-component
        tipo="info"
        class="mb-3"
        titulo="Campos obrigatórios"
        mensagem="Os campos marcados com * precisam ser preenchidos para confirmar o pedido:"
        :itens="CAMPOS_OBRIGATORIOS"
      />

      <!-- Aparece quando tenta enviar com campos faltando -->
      <alert-component
        v-if="mensagensErro.length"
        ref="alertaCampos"
        tipo="alerta"
        class="mb-3"
        titulo="Faltam algumas informações"
        :itens="mensagensErro"
        fechavel
        @fechar="mensagensErro = []"
      />

      <alert-component v-if="erroEnvio" tipo="erro" class="mb-3" titulo="Não foi possível enviar o pedido" :mensagem="erroEnvio" />

      <form novalidate @submit.prevent="criarPedido">
        <div class="mb-4">
          <label for="nome-cliente" class="form-label fw-bold">Nome do cliente <span class="obrigatorio">*</span></label>
          <input
            id="nome-cliente"
            v-model.trim="nomeCliente"
            type="text"
            class="form-control form-control-lg"
            :class="{ 'is-invalid': erros.nome }"
            placeholder="Como podemos te chamar?"
            maxlength="60"
            autocomplete="name"
            @input="erros.nome = false"
          />
          <div class="invalid-feedback">Informe seu nome (mínimo 2 letras).</div>
        </div>

        <fieldset class="mb-4">
          <legend class="form-label fw-bold fs-6">Embalagem <span class="obrigatorio">*</span></legend>
          <div class="row g-2" :class="{ 'grupo-invalido': erros.embalagem }">
            <div v-for="t in embalagens" :key="t.id" class="col-6 col-sm-3">
              <input
                :id="`embalagem-${t.id}`"
                v-model="embalagemSelecionada"
                :value="t"
                type="radio"
                name="embalagem"
                class="btn-check"
                @change="erros.embalagem = false"
              />
              <label :for="`embalagem-${t.id}`" class="opcao-embalagem">
                <strong>{{ t.descricao }}</strong>
                <span>{{ t.quantidade }} {{ t.quantidade === 1 ? "unidade" : "unidades" }}</span>
                <small>{{ t.desconto ? t.desconto + "% de desconto" : "preço unitário" }}</small>
              </label>
            </div>
          </div>
          <div v-if="erros.embalagem" class="text-danger small mt-1">Escolha uma embalagem.</div>
        </fieldset>

        <fieldset class="mb-4">
          <legend class="form-label fw-bold fs-6">Coberturas extras <small class="text-muted fw-normal">(opcional · valor único por pedido)</small></legend>
          <div class="row g-2">
            <div v-for="a in adicionais" :key="a.id" class="col-12 col-sm-6">
              <input
                :id="`adicional-${a.id}`"
                v-model="adicionaisSelecionados"
                :value="a"
                type="checkbox"
                class="btn-check"
              />
              <label :for="`adicional-${a.id}`" class="opcao-item">
                <img :src="a.foto" alt="" width="46" height="46" />
                <span class="opcao-item__texto">
                  <strong>{{ a.nome }} <em v-if="a.eh_novidade" class="selo-novo">novo</em></strong>
                  <small>{{ a.descricao }}</small>
                </span>
                <span class="opcao-item__preco">+ {{ formatarMoeda(a.valor) }}</span>
              </label>
            </div>
          </div>
        </fieldset>

        <fieldset class="mb-4">
          <legend class="form-label fw-bold fs-6">Bebidas <small class="text-muted fw-normal">(opcional)</small></legend>
          <div class="row g-2">
            <div v-for="b in bebidas" :key="b.id" class="col-12 col-sm-6">
              <input
                :id="`bebida-${b.id}`"
                v-model="bebidasSelecionadas"
                :value="b"
                type="checkbox"
                class="btn-check"
              />
              <label :for="`bebida-${b.id}`" class="opcao-item">
                <img :src="b.foto" alt="" width="46" height="46" />
                <span class="opcao-item__texto">
                  <strong>{{ b.nome }} <em v-if="b.eh_novidade" class="selo-novo">novo</em></strong>
                  <small>{{ b.descricao }}</small>
                </span>
                <span class="opcao-item__preco">+ {{ formatarMoeda(b.valor) }}</span>
              </label>
            </div>
          </div>
        </fieldset>

        <div class="mb-4">
          <label for="observacao" class="form-label fw-bold">Observações <small class="text-muted fw-normal">(opcional)</small></label>
          <textarea
            id="observacao"
            v-model="observacao"
            class="form-control"
            rows="2"
            maxlength="200"
            placeholder="Ex.: sem granulado, caixa de presente, entregar na portaria…"
          ></textarea>
        </div>

        <div class="resumo">
          <div class="resumo__linha">
            <span>{{ quantidade }}× {{ donut.nome }}</span><span>{{ formatarMoeda(subtotalDonuts) }}</span>
          </div>
          <div v-if="valorDesconto" class="resumo__linha resumo__desconto">
            <span>Desconto da embalagem ({{ embalagemSelecionada.desconto }}%)</span>
            <span>− {{ formatarMoeda(valorDesconto) }}</span>
          </div>
          <div v-for="a in adicionaisSelecionados" :key="'ra' + a.id" class="resumo__linha">
            <span>{{ a.nome }}</span><span>{{ formatarMoeda(a.valor) }}</span>
          </div>
          <div v-for="b in bebidasSelecionadas" :key="'rb' + b.id" class="resumo__linha">
            <span>{{ b.nome }}</span><span>{{ formatarMoeda(b.valor) }}</span>
          </div>
          <div class="resumo__total"><span>Total</span><span>{{ formatarMoeda(total) }}</span></div>
        </div>

        <button type="submit" class="btn btn-donut btn-lg w-100 mt-3" :disabled="enviando">
          <span v-if="enviando"><span class="spinner-border spinner-border-sm me-2"></span>Enviando pedido…</span>
          <span v-else><i class="bi bi-bag-check me-2"></i>Confirmar pedido</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import AlertComponent from "./AlertComponent.vue";
import { api } from "@/services/api";
import { notify } from "@/services/notificacao";
import { formatarMoeda } from "@/utils/formatar";

export default {
  name: "PedidoComponent",
  components: { AlertComponent },
  props: {
    donut: { type: Object, required: true },
    embalagens: { type: Array, default: () => [] },
    adicionais: { type: Array, default: () => [] },
    bebidas: { type: Array, default: () => [] },
  },
  data() {
    return {
      CAMPOS_OBRIGATORIOS: ["Nome do cliente", "Embalagem"],
      nomeCliente: "",
      embalagemSelecionada: null,
      adicionaisSelecionados: [],
      bebidasSelecionadas: [],
      observacao: "",
      erros: { nome: false, embalagem: false },
      mensagensErro: [],
      erroEnvio: "",
      enviando: false,
    };
  },
  computed: {
    quantidade() {
      return this.embalagemSelecionada ? Number(this.embalagemSelecionada.quantidade) : 1;
    },
    subtotalDonuts() {
      return Number(this.donut.valor) * this.quantidade;
    },
    valorDesconto() {
      if (!this.embalagemSelecionada) return 0;
      return Math.round(this.subtotalDonuts * Number(this.embalagemSelecionada.desconto || 0)) / 100;
    },
    total() {
      const soma = (lista) => lista.reduce((acc, i) => acc + Number(i.valor), 0);
      const t = this.subtotalDonuts - this.valorDesconto + soma(this.adicionaisSelecionados) + soma(this.bebidasSelecionadas);
      return Math.round(t * 100) / 100;
    },
  },
  methods: {
    formatarMoeda,
    validar() {
      this.erros.nome = this.nomeCliente.length < 2;
      this.erros.embalagem = !this.embalagemSelecionada;
      const mensagens = [];
      if (this.erros.nome) mensagens.push("Nome do cliente");
      if (this.erros.embalagem) mensagens.push("Embalagem");
      this.mensagensErro = mensagens;
      return mensagens.length === 0;
    },
    async criarPedido() {
      this.erroEnvio = "";
      if (!this.validar()) {
        await this.$nextTick();
        const alvo = this.$refs.alertaCampos && this.$refs.alertaCampos.$el;
        if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "center" });
        if (this.erros.nome) document.getElementById("nome-cliente").focus({ preventScroll: true });
        return;
      }
      this.enviando = true;
      try {
        const pedido = await api.post("/pedidos", {
          nome: this.nomeCliente,
          embalagem: this.embalagemSelecionada,
          adicionais: [...this.adicionaisSelecionados],
          bebidas: [...this.bebidasSelecionadas],
          observacao: this.observacao.trim(),
          donut: this.donut,
          total: this.total,
          statusId: 1,
          criadoEm: new Date().toISOString(),
        });
        notify.sucesso("Pedido criado!", `Pedido #${pedido.id} de ${pedido.nome} enviado para a cozinha.`);
        this.$router.push("/pedidos");
      } catch (e) {
        this.erroEnvio = e.message;
        notify.erro("Erro ao criar o pedido", e.message);
      } finally {
        this.enviando = false;
      }
    },
  },
};
</script>

<style scoped>
.pedido {
  background: #fff;
  border-radius: var(--raio-grande);
  overflow: hidden;
  box-shadow: 0 4px 22px rgba(59, 29, 18, 0.1);
  text-align: left;
}
.pedido__foto {
  width: 100%;
  height: 300px;
  object-position: center 45%;
  object-fit: cover;
  display: block;
  background: var(--tema-50);
}
.pedido__corpo {
  padding: 1.25rem 1.25rem 1.5rem;
}
.pedido__nome {
  font-family: var(--fonte-titulo);
  font-weight: 500;
  color: var(--tema-900);
  margin: 0;
}
.obrigatorio {
  color: #d6204f;
}
fieldset {
  border: 0;
  padding: 0;
  margin: 0;
}
legend {
  float: none;
  width: auto;
  padding: 0;
}

/* embalagem */
.opcao-embalagem {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  height: 100%;
  padding: 0.7rem 0.4rem;
  border: 2px solid var(--tema-100);
  border-radius: 0.9rem;
  cursor: pointer;
  background: #fff;
  line-height: 1.25;
  transition: border-color 0.15s, background 0.15s, transform 0.1s;
}
.opcao-embalagem span {
  color: #7a5a48;
  font-size: 0.85rem;
}
.opcao-embalagem small {
  color: var(--tema-600);
  font-weight: 700;
}
.opcao-embalagem:hover {
  border-color: var(--tema-300);
}
.btn-check:checked + .opcao-embalagem {
  border-color: var(--tema-600);
  background: var(--tema-50);
  box-shadow: 0 0 0 3px rgba(214, 51, 108, 0.18);
}
.btn-check:focus-visible + .opcao-embalagem,
.btn-check:focus-visible + .opcao-item {
  outline: 3px solid #f7c948;
  outline-offset: 2px;
}
.grupo-invalido .opcao-embalagem {
  border-color: #e0446b;
}

/* adicionais e bebidas */
.opcao-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  height: 100%;
  padding: 0.5rem 0.65rem;
  border: 2px solid var(--tema-100);
  border-radius: 0.9rem;
  cursor: pointer;
  background: #fff;
  transition: border-color 0.15s, background 0.15s;
}
.opcao-item:hover {
  border-color: var(--tema-300);
}
.opcao-item img {
  flex: none;
  border-radius: 0.6rem;
  object-fit: cover;
}
.opcao-item__texto {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.opcao-item__texto small {
  color: #8a6a58;
  font-size: 0.78rem;
}
.opcao-item__preco {
  flex: none;
  font-weight: 800;
  font-size: 0.85rem;
  color: var(--tema-700);
}
.btn-check:checked + .opcao-item {
  border-color: var(--tema-600);
  background: var(--tema-50);
}
.selo-novo {
  font-style: normal;
  font-size: 0.65rem;
  background: var(--apoio);
  color: #fff;
  padding: 0.05rem 0.4rem;
  border-radius: 999px;
  vertical-align: middle;
  text-transform: uppercase;
}

/* resumo */
.resumo {
  background: var(--tema-50);
  border: 2px dashed var(--tema-300);
  border-radius: 1rem;
  padding: 0.9rem 1rem;
}
.resumo__linha,
.resumo__total {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.93rem;
  padding: 0.1rem 0;
}
.resumo__desconto {
  color: var(--apoio);
  font-weight: 700;
}
.resumo__total {
  margin-top: 0.5rem;
  padding-top: 0.6rem;
  border-top: 2px solid var(--tema-200);
  font-family: var(--fonte-titulo);
  font-size: 1.35rem;
  color: var(--tema-900);
}
</style>
