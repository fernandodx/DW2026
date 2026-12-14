<template>
  <div>
    <!-- Avisos (sucesso, erro, validação) -->
    <alerta-component
      v-if="aviso"
      :tipo="aviso.tipo"
      :mensagem="aviso.mensagem"
      :duracao="aviso.tipo === 'sucesso' || aviso.tipo === 'info' ? 6000 : 0"
      @fechar="aviso = null"
    />

    <!-- Pedido em andamento (carrinho) -->
    <section class="mb-5">
      <h1 class="h3 mb-3">Seu pedido</h1>

      <div v-if="!carrinho.itens.length" class="alert alert-secondary">
        Nenhuma pizza no pedido.
        <router-link to="/" class="alert-link">Ver cardápio</router-link>
      </div>

      <div v-else>
        <ul class="list-group mb-3">
          <li
            v-for="(item, indice) in carrinho.itens"
            :key="indice"
            class="list-group-item d-flex justify-content-between align-items-start gap-3"
          >
            <div>
              <div class="fw-bold">
                {{ item.pizza.nome }}
                <span v-if="item.tamanho" class="fw-normal text-muted"
                  >· {{ item.tamanho.descricao }}</span
                >
              </div>
              <div class="small text-muted">{{ detalhes(item) }}</div>
            </div>
            <div class="text-end text-nowrap">
              <div>R$ {{ formatar(item.subtotal) }}</div>
              <button
                class="btn btn-link btn-sm text-danger p-0"
                @click="remover(indice)"
              >
                Remover
              </button>
            </div>
          </li>
        </ul>

        <div class="d-flex justify-content-between fs-5 fw-bold mb-3">
          <span>Total</span>
          <span class="text-fornly">R$ {{ formatar(total) }}</span>
        </div>

        <div class="row g-2 align-items-end">
          <div class="col-md-6">
            <label class="form-label fw-bold">Nome do cliente</label>
            <input
              v-model="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Seu nome"
            />
          </div>
          <div class="col-md-6 d-flex gap-2">
            <router-link to="/" class="btn btn-outline-fornly">
              Adicionar mais pizzas
            </router-link>
            <button
              class="btn btn-fornly fw-bold flex-grow-1"
              @click="abrirResumo"
            >
              Finalizar pedido
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Acompanhamento dos pedidos -->
    <section>
      <h2 class="h3 mb-3">Acompanhe seus pedidos</h2>
      <loading-component
        v-if="carregandoPedidos"
        texto="Carregando pedidos... na primeira vez pode levar até 1 minuto."
      />
      <div
        v-else-if="!listaPedidosRealizados.length"
        class="text-muted"
      >
        Nenhum pedido realizado.
      </div>
      <div
        v-for="pedido in listaPedidosRealizados"
        :key="pedido.id"
        class="card mb-3"
      >
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div>
              <div class="fw-bold">Pedido #{{ pedido.id }} · {{ pedido.nome }}</div>
              <div class="small text-muted">Total: R$ {{ formatar(pedido.total) }}</div>
            </div>
            <span
              class="status-pill"
              :class="indiceStatus(pedido) === ultimaEtapa ? 'status-ok' : 'status-andamento'"
              >{{ etapaAtual(pedido).descricao }}</span
            >
          </div>

          <ol class="etapas mb-3">
            <li
              v-for="(etapa, i) in listaStatusPedido"
              :key="etapa.id"
              :class="{
                feita: i < indiceStatus(pedido),
                atual: i === indiceStatus(pedido),
              }"
            >
              <span class="bolinha"
                ><i class="bi" :class="icone(i)"></i
              ></span>
              <span class="rotulo">{{ etapa.descricao }}</span>
            </li>
          </ol>

          <div class="small mb-2">
            <div v-for="(item, indice) in pedido.itens" :key="indice">
              <strong>{{ item.pizza.nome }}</strong>
              <span class="text-muted">
                ({{ item.tamanho ? item.tamanho.descricao + ", " : ""
                }}{{ detalhes(item) }})
              </span>
            </div>
          </div>

          <div class="d-flex gap-2 align-items-center">
          <select
            class="form-select form-select-sm w-auto"
            :disabled="processando"
            @change="atualizarStatus($event, pedido.id)"
          >
            <option
              v-for="status in listaStatusPedido"
              :key="status.id"
              :value="status.id"
              :selected="status.id == pedido.statusId"
            >
              {{ status.descricao }}
            </option>
          </select>
          <button
            @click="deletar(pedido)"
            :disabled="processando"
            class="btn btn-outline-danger btn-sm"
          >
            {{ indiceStatus(pedido) === ultimaEtapa ? "Remover" : "Cancelar pedido" }}
          </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal com o valor total -->
    <div v-if="mostrarResumo">
      <div class="modal-backdrop fade show"></div>
      <div class="modal fade show d-block" tabindex="-1" role="dialog">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Confirmar pedido</h5>
              <button
                type="button"
                class="btn-close"
                aria-label="Fechar"
                :disabled="enviando"
                @click="mostrarResumo = false"
              ></button>
            </div>
            <div class="modal-body">
              <p class="mb-2"><strong>Cliente:</strong> {{ nomeCliente }}</p>
              <ul class="list-group mb-3">
                <li
                  v-for="(item, indice) in carrinho.itens"
                  :key="indice"
                  class="list-group-item d-flex justify-content-between"
                >
                  <span
                    >{{ item.pizza.nome
                    }}<template v-if="item.tamanho">
                      ({{ item.tamanho.descricao }})</template
                    ></span
                  >
                  <span>R$ {{ formatar(item.subtotal) }}</span>
                </li>
              </ul>
              <div class="d-flex justify-content-between fs-5 fw-bold">
                <span>Total</span>
                <span class="text-fornly">R$ {{ formatar(total) }}</span>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-outline-secondary"
                :disabled="enviando"
                @click="mostrarResumo = false"
              >
                Voltar
              </button>
              <button
                type="button"
                class="btn btn-fornly fw-bold"
                :disabled="enviando"
                @click="confirmarPedido"
              >
                {{
                  enviando
                    ? "Enviando..."
                    : "Confirmar valor de R$ " + formatar(total)
                }}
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
  carrinho,
  formatarPreco,
  limparCarrinho,
  removerItem,
  totalCarrinho,
} from "@/carrinho";
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidosView",
  components: { AlertaComponent, LoadingComponent },
  data() {
    return {
      carrinho,
      listaPedidosRealizados: [],
      listaStatusPedido: [],
      nomeCliente: "",
      mostrarResumo: false,
      enviando: false,
      carregandoPedidos: true,
      processando: false,
      aviso: null,
    };
  },
  computed: {
    ultimaEtapa() {
      return this.listaStatusPedido.length - 1;
    },
    total() {
      return totalCarrinho();
    },
  },
  methods: {
    formatar(valor) {
      return formatarPreco(valor);
    },
    nomes(lista) {
      return lista.map((i) => i.nome).join(", ");
    },
    detalhes(item) {
      const partes = [];
      if (item.borda) partes.push("Borda: " + item.borda.descricao);
      if (item.adicionais && item.adicionais.length)
        partes.push("Adicionais: " + this.nomes(item.adicionais));
      if (item.bebidas && item.bebidas.length)
        partes.push("Bebidas: " + this.nomes(item.bebidas));
      return partes.join(" · ");
    },
    remover(indice) {
      removerItem(indice);
    },
    mostrarAviso(tipo, mensagem) {
      this.aviso = { tipo, mensagem };
      // sobe a tela para o aviso ficar visível
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    abrirResumo() {
      this.aviso = null;
      if (!this.nomeCliente.trim()) {
        this.mostrarAviso("aviso", "Informe o nome do cliente para finalizar o pedido.");
        return;
      }
      this.mostrarResumo = true;
    },
    async confirmarPedido() {
      this.enviando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: this.nomeCliente.trim(),
            // só os ids: o servidor busca os preços e calcula o total
            itens: carrinho.itens.map((item) => ({
              pizzaId: item.pizza.id,
              tamanhoId: item.tamanho.id,
              bordaId: item.borda.id,
              adicionaisIds: item.adicionais.map((a) => a.id),
              bebidasIds: item.bebidas.map((b) => b.id),
            })),
          }),
        });
        this.mostrarResumo = false;
        if (response.ok) {
          const criado = await response.json().catch(() => ({}));
          limparCarrinho();
          this.nomeCliente = "";
          await this.consultarPedidos();
          this.mostrarAviso(
            "sucesso",
            `Pedido${criado.id ? " #" + criado.id : ""} criado com sucesso! Acompanhe o andamento abaixo.`
          );
        } else {
          const corpo = await response.json().catch(() => ({}));
          this.mostrarAviso(
            "erro",
            corpo.erro || "Não foi possível enviar o pedido. Tente novamente."
          );
        }
      } catch (e) {
        this.mostrarResumo = false;
        this.mostrarAviso("erro", "Sem conexão com o servidor. Tente novamente.");
      } finally {
        this.enviando = false;
      }
    },
    async consultarPedidos() {
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos`);
        if (!response.ok) throw new Error("status " + response.status);
        this.listaPedidosRealizados = await response.json();
      } catch (e) {
        this.mostrarAviso("erro", "Não foi possível carregar os pedidos.");
      } finally {
        this.carregandoPedidos = false;
      }
    },
    async consultarStatus() {
      try {
        const response = await fetch(`${this.$apiUrl}/status_pedido`);
        if (!response.ok) throw new Error("status " + response.status);
        this.listaStatusPedido = await response.json();
      } catch (e) {
        this.mostrarAviso("erro", "Não foi possível carregar os status dos pedidos.");
      }
    },
    async deletar(pedido) {
      const concluido = this.indiceStatus(pedido) === this.ultimaEtapa;
      this.processando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${pedido.id}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("status " + response.status);
        await this.consultarPedidos();
        this.mostrarAviso(
          "info",
          `Pedido #${pedido.id} ${concluido ? "removido" : "cancelado"}.`
        );
      } catch (e) {
        this.mostrarAviso("erro", `Não foi possível cancelar o pedido #${pedido.id}.`);
      } finally {
        this.processando = false;
      }
    },
    async atualizarStatus(event, id) {
      this.processando = true;
      try {
        const response = await fetch(`${this.$apiUrl}/pedidos/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ statusId: Number(event.target.value) }),
        });
        if (!response.ok) throw new Error("status " + response.status);
        const atualizado = await response.json();
        await this.consultarPedidos();
        const novo = this.listaStatusPedido.find((s) => s.id === atualizado.statusId);
        this.mostrarAviso(
          "sucesso",
          `Pedido #${id} atualizado${novo ? ": " + novo.descricao : ""}.`
        );
      } catch (e) {
        await this.consultarPedidos();
        this.mostrarAviso("erro", `Não foi possível atualizar o pedido #${id}.`);
      } finally {
        this.processando = false;
      }
    },
    indiceStatus(pedido) {
      const i = this.listaStatusPedido.findIndex((s) => s.id === pedido.statusId);
      return i < 0 ? 0 : i;
    },
    etapaAtual(pedido) {
      return this.listaStatusPedido[this.indiceStatus(pedido)] || {};
    },
    icone(i) {
      return ["bi-receipt", "bi-fire", "bi-bicycle", "bi-check-circle-fill"][i];
    },
  },
  mounted() {
    this.consultarPedidos();
    this.consultarStatus();
  },
};
</script>

<style scoped>
.etapas {
  list-style: none;
  display: flex;
  padding: 0;
  margin: 0;
}
.etapas li {
  flex: 1;
  text-align: center;
  position: relative;
  color: #9e9e9e;
  font-size: 0.8rem;
}
.etapas li + li::before {
  content: "";
  position: absolute;
  top: 17px;
  left: -50%;
  width: 100%;
  height: 3px;
  background: #d9d9d9;
  z-index: 0;
}
.etapas li.feita + li::before,
.etapas li.atual::before {
  background: var(--fornly-apoio);
}
.bolinha {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e0e0e0;
  color: #fff;
  font-size: 1.1rem;
}
.etapas li.feita .bolinha {
  background: var(--fornly-apoio);
}
.etapas li.feita,
.etapas li.atual {
  color: var(--fornly-texto);
}
.etapas li.atual .bolinha {
  background: var(--fornly-principal);
  animation: pulsar 1.4s infinite;
}
.etapas li.atual:last-child .bolinha {
  background: var(--fornly-apoio);
  animation: none;
}
.rotulo {
  display: block;
  margin-top: 4px;
}
@keyframes pulsar {
  0% {
    box-shadow: 0 0 0 0 rgba(79, 93, 47, 0.45);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(79, 93, 47, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(79, 93, 47, 0);
  }
}
</style>
