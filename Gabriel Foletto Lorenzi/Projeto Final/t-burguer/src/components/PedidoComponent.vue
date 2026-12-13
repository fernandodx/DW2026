<template>
  <div class="mx-auto" style="max-width: 700px">
    <div class="card">
      <img
        v-if="pizza"
        :src="pizza.foto"
        class="card-img-top"
        style="aspect-ratio: 16 / 9; object-fit: cover"
      />
      <div class="card-body">
        <h2 class="card-title h4">
          {{ pizza ? pizza.nome : "---" }}
        </h2>
        <form @submit.prevent="adicionarAoPedido">
          <div class="mb-3">
            <label class="form-label fw-bold">Tamanho</label>
            <select v-model="tamanhoSelecionado" class="form-select">
              <option
                v-for="tamanho in listaTamanhos"
                :key="tamanho.id"
                :value="tamanho"
              >
                {{ tamanho.descricao }} ({{ tamanho.detalhe }}) · R$
                {{ formatar(precoDoTamanho(tamanho)) }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Borda</label>
            <select v-model="bordaSelecionada" class="form-select">
              <option value="" selected>Selecione</option>
              <option
                v-for="borda in listaBordas"
                :key="borda.id"
                :value="borda"
              >
                {{ borda.descricao
                }}<template v-if="borda.valor"> (+ R$ {{ formatar(borda.valor) }})</template>
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Adicionais</label>
            <div class="border rounded p-2">
              <div
                v-for="adicional in listaAdicionais"
                :key="adicional.id"
                class="form-check"
              >
                <input
                  :id="'adicional-' + adicional.id"
                  :value="adicional"
                  v-model="listaAdicionaisSelecionados"
                  type="checkbox"
                  class="form-check-input"
                />
                <label
                  class="form-check-label"
                  :for="'adicional-' + adicional.id"
                  >{{ adicional.nome }} (+ R$ {{ adicional.valor }})</label
                >
              </div>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Bebidas</label>
            <div class="border rounded p-2">
              <div
                v-for="bebida in listaBebidas"
                :key="bebida.id"
                class="form-check"
              >
                <input
                  :id="'bebida-' + bebida.id"
                  :value="bebida"
                  v-model="listaBebidasSelecionadas"
                  type="checkbox"
                  class="form-check-input"
                />
                <label class="form-check-label" :for="'bebida-' + bebida.id"
                  >{{ bebida.nome }} (+ R$ {{ bebida.valor }})</label
                >
              </div>
            </div>
          </div>
          <div class="d-flex justify-content-between fw-bold mb-3">
            <span>Subtotal desta pizza</span>
            <span class="text-fornly">R$ {{ formatar(subtotal) }}</span>
          </div>
          <div v-if="erro" class="alert alert-danger py-2">{{ erro }}</div>
          <button type="submit" class="btn btn-fornly fw-bold w-100">
            Adicionar ao pedido
          </button>
        </form>
      </div>
    </div>

    <!-- Depois de adicionar: continuar pedindo ou finalizar -->
    <div v-if="adicionado">
      <div class="modal-backdrop fade show"></div>
      <div class="modal fade show d-block" tabindex="-1" role="dialog">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Pizza adicionada ao pedido</h5>
            </div>
            <div class="modal-body">
              <p class="mb-0">
                {{ pizza.nome }} foi adicionada. Você tem
                {{ quantidadeNoPedido }}
                {{ quantidadeNoPedido === 1 ? "item" : "itens" }} no pedido.
              </p>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-outline-fornly"
                @click="$router.push('/')"
              >
                Adicionar mais pizzas
              </button>
              <button
                type="button"
                class="btn btn-fornly fw-bold"
                @click="$router.push('/pedidos')"
              >
                Finalizar na aba Pedidos
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  adicionarItem,
  calcularSubtotal,
  carrinho,
  formatarPreco,
  precoPizza,
} from "@/carrinho";

export default {
  name: "PedidoComponent",
  props: {
    pizza: { type: Object, default: null },
  },
  data() {
    return {
      listaTamanhos: [],
      tamanhoSelecionado: "",
      listaBordas: [],
      listaAdicionais: [],
      listaBebidas: [],
      bordaSelecionada: "",
      listaAdicionaisSelecionados: [],
      listaBebidasSelecionadas: [],
      adicionado: false,
      erro: "",
    };
  },
  computed: {
    subtotal() {
      if (!this.pizza) return 0;
      return calcularSubtotal(
        this.pizza,
        this.tamanhoSelecionado,
        this.bordaSelecionada,
        this.listaAdicionaisSelecionados,
        this.listaBebidasSelecionadas
      );
    },
    quantidadeNoPedido() {
      return carrinho.itens.length;
    },
  },
  methods: {
    formatar(valor) {
      return formatarPreco(valor);
    },
    precoDoTamanho(tamanho) {
      return precoPizza(this.pizza, tamanho);
    },
    async getTamanhos() {
      const response = await fetch(`${this.$apiUrl}/tamanhos`);
      this.listaTamanhos = await response.json();
      // começa no tamanho médio
      this.tamanhoSelecionado =
        this.listaTamanhos.find((t) => t.id === 2) || this.listaTamanhos[0] || "";
    },
    async getTiposBordas() {
      const response = await fetch(`${this.$apiUrl}/tipos_bordas`);
      this.listaBordas = await response.json();
    },
    async getOpcionais() {
      const response = await fetch(`${this.$apiUrl}/opcionais`);
      const opcionais = await response.json();
      this.listaBebidas = opcionais.bebidas;
      this.listaAdicionais = opcionais.adicionais;
    },
    adicionarAoPedido() {
      this.erro = "";
      if (!this.pizza) {
        this.erro = "Escolha uma pizza no cardápio primeiro.";
        return;
      }
      if (!this.tamanhoSelecionado) {
        this.erro = "Escolha o tamanho.";
        return;
      }
      if (!this.bordaSelecionada) {
        this.erro = "Escolha a borda.";
        return;
      }
      adicionarItem({
        pizza: this.pizza,
        tamanho: this.tamanhoSelecionado,
        borda: this.bordaSelecionada,
        adicionais: Array.from(this.listaAdicionaisSelecionados),
        bebidas: Array.from(this.listaBebidasSelecionadas),
      });
      this.adicionado = true;
    },
  },
  mounted() {
    this.getTamanhos();
    this.getTiposBordas();
    this.getOpcionais();
  },
};
</script>
