<template>
  <div class="row g-4 text-start">
    <!-- Coluna do formulário -->
    <div class="col-lg-7 order-2 order-lg-1">
      <div class="painel">
        <loading-component v-if="carregando" texto="Carregando opções..." />

        <alerta-component
          v-else-if="erroCarregar"
          tipo="erro"
          titulo="Erro ao carregar opções"
          :mensagem="erroCarregar"
        >
          <button
            class="btn btn-sm btn-outline-danger mt-2"
            @click="carregarOpcoes"
          >
            <i class="bi bi-arrow-clockwise"></i> Tentar novamente
          </button>
        </alerta-component>

        <form v-else novalidate @submit.prevent="criarPedido">
          <!-- 2.3: informa quais campos são obrigatórios -->
          <alerta-component
            tipo="info"
            mensagem="Campos marcados com * são obrigatórios: Nome do cliente e Tamanho."
            class="mb-3"
          />

          <alerta-component
            v-if="camposFaltando.length"
            tipo="alerta"
            titulo="Preencha os campos obrigatórios:"
            :itens="camposFaltando"
            fechavel
            class="mb-3"
            @fechar="camposFaltando = []"
          />

          <!-- 1. Nome -->
          <div class="etapa">
            <div class="etapa-titulo">
              <span class="etapa-numero">1</span>
              <label for="nome" class="mb-0">
                Seu nome <span class="text-danger">*</span>
              </label>
            </div>
            <input
              id="nome"
              v-model.trim="nomeCliente"
              type="text"
              class="form-control form-control-lg"
              :class="{ 'is-invalid': tentouEnviar && !nomeCliente }"
              placeholder="Como podemos te chamar?"
            />
          </div>

          <!-- 2. Tamanho -->
          <div class="etapa">
            <div class="etapa-titulo">
              <span class="etapa-numero">2</span>
              <span>Tamanho <span class="text-danger">*</span></span>
            </div>
            <div
              class="row g-2 grupo-tamanho"
              :class="{ invalido: tentouEnviar && !tamanhoSelecionado }"
            >
              <div v-for="t in listaTamanhos" :key="t.id" class="col-6 col-md-3">
                <button
                  type="button"
                  class="opcao-tamanho w-100"
                  :class="{
                    ativo: tamanhoSelecionado && tamanhoSelecionado.id === t.id,
                  }"
                  @click="tamanhoSelecionado = t"
                >
                  <i class="bi bi-cup-straw" :style="{ fontSize: 1 + t.id * 0.25 + 'rem' }"></i>
                  <strong class="d-block">{{ t.descricao }}</strong>
                  <small>{{
                    t.acrescimo ? "+ " + formatarPreco(t.acrescimo) : "Incluso"
                  }}</small>
                </button>
              </div>
            </div>
          </div>

          <!-- 3. Complementos -->
          <div class="etapa">
            <div class="etapa-titulo">
              <span class="etapa-numero">3</span>
              <span>Complementos</span>
              <small class="text-muted ms-auto">opcional</small>
            </div>
            <div class="row g-2">
              <div
                v-for="c in listaComplementos"
                :key="'c' + c.id"
                class="col-6 col-md-4"
              >
                <button
                  type="button"
                  class="opcao-item w-100"
                  :class="{ ativo: estaSelecionado(complementosSelecionados, c) }"
                  @click="alternar(complementosSelecionados, c)"
                >
                  <img :src="c.foto" alt="" width="34" height="34" />
                  <span class="flex-grow-1">
                    <span class="d-block nome">{{ c.nome }}</span>
                    <small>+ {{ formatarPreco(c.valor) }}</small>
                  </span>
                  <i class="bi check" :class="estaSelecionado(complementosSelecionados, c) ? 'bi-check-circle-fill' : 'bi-plus-circle'"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- 4. Coberturas -->
          <div class="etapa mb-0">
            <div class="etapa-titulo">
              <span class="etapa-numero">4</span>
              <span>Coberturas</span>
              <small class="text-muted ms-auto">opcional</small>
            </div>
            <div class="row g-2">
              <div
                v-for="c in listaCoberturas"
                :key="'cb' + c.id"
                class="col-6 col-md-4"
              >
                <button
                  type="button"
                  class="opcao-item w-100"
                  :class="{ ativo: estaSelecionado(coberturasSelecionadas, c) }"
                  @click="alternar(coberturasSelecionadas, c)"
                >
                  <img :src="c.foto" alt="" width="34" height="34" />
                  <span class="flex-grow-1">
                    <span class="d-block nome">{{ c.nome }}</span>
                    <small>+ {{ formatarPreco(c.valor) }}</small>
                  </span>
                  <i class="bi check" :class="estaSelecionado(coberturasSelecionadas, c) ? 'bi-check-circle-fill' : 'bi-plus-circle'"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- botão para telas pequenas (no desktop fica no resumo) -->
          <button
            type="submit"
            class="btn btn-acai btn-lg w-100 mt-4 d-lg-none"
            :disabled="enviando"
          >
            <span v-if="enviando" class="spinner-border spinner-border-sm me-2"></span>
            {{ enviando ? "Enviando..." : "Finalizar · " + formatarPreco(valorTotal) }}
          </button>
        </form>
      </div>
    </div>

    <!-- Coluna do resumo (fixa ao rolar no desktop) -->
    <div class="col-lg-5 order-1 order-lg-2">
      <aside class="resumo" :class="{ 'resumo-limitado': acai.limitado }">
        <div class="resumo-foto">
          <img :src="acai.foto" :alt="acai.nome" />
          <span v-if="acai.limitado" class="chip-limitado">
            <i class="bi bi-fire"></i> Edição limitada
          </span>
        </div>
        <div class="p-4">
          <h2 class="h3 mb-3">{{ acai.nome }}</h2>

          <ul class="list-unstyled linhas mb-3">
            <li>
              <span>{{ acai.nome }}</span>
              <span>{{ formatarPreco(acai.valor) }}</span>
            </li>
            <li v-if="tamanhoSelecionado">
              <span>{{ tamanhoSelecionado.descricao }}</span>
              <span>{{
                tamanhoSelecionado.acrescimo
                  ? "+ " + formatarPreco(tamanhoSelecionado.acrescimo)
                  : "incluso"
              }}</span>
            </li>
            <li v-else class="text-muted fst-italic">
              <span>Escolha o tamanho</span><span></span>
            </li>
            <li
              v-for="i in [...complementosSelecionados, ...coberturasSelecionadas]"
              :key="i.nome"
            >
              <span>{{ i.nome }}</span>
              <span>+ {{ formatarPreco(i.valor) }}</span>
            </li>
          </ul>

          <div class="total d-flex justify-content-between align-items-center">
            <span>Total</span>
            <span class="valor">{{ formatarPreco(valorTotal) }}</span>
          </div>

          <button
            type="button"
            class="btn btn-acai btn-lg w-100 mt-3 d-none d-lg-block"
            :disabled="enviando || carregando"
            @click="criarPedido"
          >
            <span v-if="enviando" class="spinner-border spinner-border-sm me-2"></span>
            {{ enviando ? "Enviando pedido..." : "Finalizar pedido" }}
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script>
import api from "@/services/api";
import { notificar } from "@/store/notificacoes";
import { formatarPreco } from "@/utils/formatar";
import AlertaComponent from "./AlertaComponent.vue";
import LoadingComponent from "./LoadingComponent.vue";

// só guardamos no pedido os dados necessários de cada item
const resumo = ({ id, nome, valor }) => ({ id, nome, valor });

export default {
  name: "PedidoComponent",
  components: { AlertaComponent, LoadingComponent },
  props: {
    acai: { type: Object, required: true },
  },
  data() {
    return {
      listaTamanhos: [],
      listaComplementos: [],
      listaCoberturas: [],
      nomeCliente: "",
      tamanhoSelecionado: null,
      complementosSelecionados: [],
      coberturasSelecionadas: [],
      carregando: false,
      erroCarregar: "",
      enviando: false,
      tentouEnviar: false,
      camposFaltando: [],
    };
  },
  computed: {
    valorTotal() {
      const soma = (lista) => lista.reduce((t, i) => t + i.valor, 0);
      return (
        this.acai.valor +
        (this.tamanhoSelecionado ? this.tamanhoSelecionado.acrescimo : 0) +
        soma(this.complementosSelecionados) +
        soma(this.coberturasSelecionadas)
      );
    },
  },
  methods: {
    formatarPreco,
    estaSelecionado(lista, item) {
      return lista.some((i) => i.id === item.id);
    },
    alternar(lista, item) {
      const i = lista.findIndex((x) => x.id === item.id);
      if (i === -1) lista.push(item);
      else lista.splice(i, 1);
    },
    async carregarOpcoes() {
      this.carregando = true;
      this.erroCarregar = "";
      try {
        const [tamanhos, opcionais] = await Promise.all([
          api.get("/tamanhos"),
          api.get("/opcionais"),
        ]);
        this.listaTamanhos = tamanhos;
        this.listaComplementos = opcionais.complementos;
        this.listaCoberturas = opcionais.coberturas;
      } catch (e) {
        this.erroCarregar = e.message;
      } finally {
        this.carregando = false;
      }
    },
    validar() {
      const faltando = [];
      if (!this.nomeCliente) faltando.push("Nome do cliente");
      if (!this.tamanhoSelecionado) faltando.push("Tamanho");
      this.camposFaltando = faltando;
      return faltando.length === 0;
    },
    async criarPedido() {
      this.tentouEnviar = true;
      if (!this.validar()) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      this.enviando = true;
      try {
        const pedido = await api.post("/pedidos", {
          nome: this.nomeCliente,
          acai: {
            id: this.acai.id,
            nome: this.acai.nome,
            foto: this.acai.foto,
            valor: this.acai.valor,
            limitado: !!this.acai.limitado,
          },
          tamanho: this.tamanhoSelecionado,
          complementos: this.complementosSelecionados.map(resumo),
          coberturas: this.coberturasSelecionadas.map(resumo),
          valorTotal: this.valorTotal,
          statusId: 1,
        });
        notificar(
          "sucesso",
          "Pedido criado!",
          `Pedido #${pedido.id} de ${pedido.nome} foi enviado para o preparo.`
        );
        // 2.5: redireciona para a lista de pedidos
        this.$router.push("/pedidos");
      } catch (e) {
        notificar("erro", "Erro ao criar pedido", e.message, 6000);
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
.painel {
  background: #fff;
  border-radius: var(--raio);
  padding: 28px;
  box-shadow: var(--sombra-roxa);
}

/* ---------- etapas ---------- */
.etapa {
  margin-bottom: 28px;
}
.etapa-titulo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: "Fredoka", sans-serif;
  font-weight: 600;
  font-size: 1.15rem;
  color: var(--acai-roxo);
  margin-bottom: 12px;
}
.etapa-numero {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--gradiente-acai);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 0.95rem;
}

/* ---------- tamanhos ---------- */
.opcao-tamanho {
  background: #fff;
  border: 2px solid #eadcf0;
  border-radius: 18px;
  padding: 14px 8px;
  color: #4b3653;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 2px;
  transition: all 0.2s ease;
}
.opcao-tamanho .bi {
  color: var(--acai-roxo-vivo);
}
.opcao-tamanho:hover {
  border-color: var(--acai-roxo-vivo);
}
.opcao-tamanho.ativo {
  background: var(--gradiente-acai);
  border-color: transparent;
  color: #fff;
  transform: translateY(-3px);
  box-shadow: var(--sombra-roxa);
}
.opcao-tamanho.ativo .bi {
  color: var(--acai-verde);
}
.grupo-tamanho.invalido .opcao-tamanho {
  border-color: #dc3545;
}

/* ---------- complementos e coberturas ---------- */
.opcao-item {
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  background: #fff;
  border: 2px solid #eadcf0;
  border-radius: 16px;
  padding: 8px 10px;
  height: 100%;
  color: #4b3653;
  transition: all 0.2s ease;
}
.opcao-item .nome {
  font-weight: 700;
  font-size: 0.92rem;
  line-height: 1.15;
}
.opcao-item small {
  color: #8a7393;
}
.opcao-item .check {
  color: #c9b3d3;
  font-size: 1.2rem;
}
.opcao-item:hover {
  border-color: var(--acai-roxo-vivo);
}
.opcao-item.ativo {
  border-color: var(--acai-roxo-vivo);
  background: var(--acai-roxo-claro);
}
.opcao-item.ativo .check {
  color: var(--acai-verde-escuro);
}

/* ---------- resumo ---------- */
.resumo {
  background: #fff;
  border-radius: var(--raio);
  overflow: hidden;
  box-shadow: var(--sombra-roxa);
  position: sticky;
  top: 90px;
}
.resumo-limitado {
  border: 3px solid var(--acai-verde);
}
.resumo-foto {
  position: relative;
}
.resumo-foto img {
  width: 100%;
  height: 240px;
  object-fit: cover;
}
.chip-limitado {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--acai-rosa);
  color: #fff;
  font-weight: 800;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
}
.linhas li {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px dashed #eadcf0;
  font-size: 0.95rem;
}
.total {
  background: var(--acai-roxo-claro);
  border-radius: 16px;
  padding: 12px 16px;
  font-weight: 800;
  color: var(--acai-roxo);
}
.total .valor {
  font-family: "Fredoka", sans-serif;
  font-size: 1.7rem;
}

@media (max-width: 991px) {
  .resumo {
    position: static;
  }
  .resumo-foto img {
    height: 200px;
  }
}
@media (max-width: 576px) {
  .painel {
    padding: 18px;
  }
}
</style>
