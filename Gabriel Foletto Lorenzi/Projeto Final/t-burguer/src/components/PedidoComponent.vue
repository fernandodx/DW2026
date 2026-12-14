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
        <loading-component
          v-if="carregando"
          texto="Carregando opções... na primeira vez pode levar até 1 minuto."
        />
        <form v-else @submit.prevent="adicionarAoPedido">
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
          <alerta-component
            v-if="aviso"
            :tipo="aviso.tipo"
            :mensagem="aviso.mensagem"
            @fechar="aviso = null"
          />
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
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidoComponent",
  components: { AlertaComponent, LoadingComponent },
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
      carregando: true,
      aviso: null,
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
    async buscar(rota) {
      const response = await fetch(`${this.$apiUrl}${rota}`);
      if (!response.ok) throw new Error("status " + response.status);
      return response.json();
    },
    async carregarOpcoes() {
      this.carregando = true;
      try {
        const [tamanhos, bordas, opcionais] = await Promise.all([
          this.buscar("/tamanhos"),
          this.buscar("/tipos_bordas"),
          this.buscar("/opcionais"),
        ]);
        this.listaTamanhos = tamanhos;
        // começa no tamanho médio
        this.tamanhoSelecionado =
          tamanhos.find((t) => t.id === 2) || tamanhos[0] || "";
        this.listaBordas = bordas;
        this.listaBebidas = opcionais.bebidas;
        this.listaAdicionais = opcionais.adicionais;
      } catch (e) {
        this.aviso = {
          tipo: "erro",
          mensagem:
            "Não foi possível carregar as opções da pizza. Volte ao cardápio e tente de novo.",
        };
      } finally {
        this.carregando = false;
      }
    },
    mostrarAviso(tipo, mensagem) {
      this.aviso = { tipo, mensagem };
      // garante que o aviso apareça mesmo com o formulário longo
      this.$nextTick(() => {
        const el = this.$el.querySelector(".alert");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    },
    adicionarAoPedido() {
      this.aviso = null;
      if (!this.pizza) {
        this.mostrarAviso("erro", "Escolha uma pizza no cardápio primeiro.");
        return;
      }
      if (!this.tamanhoSelecionado) {
        this.mostrarAviso("aviso", "Escolha o tamanho da pizza.");
        return;
      }
      if (!this.bordaSelecionada) {
        this.mostrarAviso("aviso", "Escolha o tipo de borda.");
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
    this.carregarOpcoes();
  },
};
</script>
