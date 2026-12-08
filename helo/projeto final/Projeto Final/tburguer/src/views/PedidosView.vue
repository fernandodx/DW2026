<template>
  <div>
    <header class="cabecalho-pagina">
      <div class="container d-flex justify-content-between align-items-center gap-3 text-start">
        <div>
          <h1 class="h2">Pedidos</h1>
          <p>Acompanhe e atualize o status de cada pedido.</p>
        </div>
        <button
          class="btn btn-claro btn-sm px-3 flex-shrink-0"
          :disabled="carregando"
          @click="carregar"
        >
          <i class="bi bi-arrow-clockwise"></i> Atualizar
        </button>
      </div>
    </header>

    <div class="container conteudo-sobreposto">
      <!-- contadores por status -->
      <div v-if="!carregando && !erro" class="contadores mb-4">
        <div class="contador">
          <span class="numero">{{ listaPedidos.length }}</span>
          <span class="rotulo">Total</span>
        </div>
        <div
          v-for="s in listaStatus"
          :key="s.id"
          class="contador"
          :class="'status-' + s.id"
        >
          <span class="numero">{{ contarStatus(s.id) }}</span>
          <span class="rotulo">{{ s.descricao }}</span>
        </div>
      </div>

      <div v-if="carregando" class="painel">
        <loading-component texto="Buscando pedidos..." />
      </div>

      <alerta-component
        v-else-if="erro"
        tipo="erro"
        titulo="Não foi possível carregar os pedidos"
        :mensagem="erro"
        class="bg-white"
      >
        <button class="btn btn-sm btn-outline-danger mt-2" @click="carregar">
          <i class="bi bi-arrow-clockwise"></i> Tentar novamente
        </button>
      </alerta-component>

      <div v-else-if="!listaPedidos.length" class="painel text-center py-5">
        <i class="bi bi-cup-straw vazio-icone"></i>
        <h2 class="h4 mt-3">Nenhum pedido por aqui... ainda!</h2>
        <alerta-component
          tipo="info"
          mensagem="Que tal escolher um açaí no cardápio?"
          class="d-inline-flex mt-2"
        />
        <div>
          <router-link to="/" class="btn btn-acai mt-3">Ver cardápio</router-link>
        </div>
      </div>

      <transition-group
        v-else
        name="lista"
        tag="div"
        class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4"
      >
        <div v-for="pedido in listaPedidos" :key="pedido.id" class="col">
          <article class="pedido h-100" :class="'borda-status-' + pedido.statusId">
            <div class="d-flex gap-3 p-3">
              <img :src="pedido.acai.foto" alt="" class="pedido-foto" />
              <div class="flex-grow-1 text-start min-w-0">
                <div class="d-flex justify-content-between align-items-start">
                  <span class="pedido-id">#{{ pedido.id }}</span>
                  <span class="pedido-total">
                    {{ formatarPreco(pedido.valorTotal) }}
                  </span>
                </div>
                <h3 class="h5 mb-0 text-truncate">{{ pedido.nome }}</h3>
                <div class="small text-muted">
                  {{ pedido.acai.nome }}
                  <span v-if="pedido.acai.limitado" class="badge badge-preco ms-1"
                    >Limitado</span
                  >
                </div>
              </div>
            </div>

            <div class="px-3 pb-2 text-start small detalhes">
              <div>
                <i class="bi bi-cup"></i>
                {{ pedido.tamanho ? pedido.tamanho.descricao : "-" }}
              </div>
              <div v-if="pedido.complementos && pedido.complementos.length">
                <i class="bi bi-plus-circle"></i>
                {{ nomes(pedido.complementos) }}
              </div>
              <div v-if="pedido.coberturas && pedido.coberturas.length">
                <i class="bi bi-droplet-half"></i>
                {{ nomes(pedido.coberturas) }}
              </div>
              <div v-if="!temAdicionais(pedido)" class="text-muted">
                <i class="bi bi-dash-circle"></i> Sem adicionais
              </div>
            </div>

            <div class="rodape-pedido d-flex gap-2 p-3">
              <select
                class="form-select form-select-sm select-status"
                :class="'status-' + pedido.statusId"
                :value="pedido.statusId"
                :disabled="processandoId === pedido.id"
                aria-label="Status do pedido"
                @change="atualizarStatus(pedido, $event.target.value)"
              >
                <option v-for="s in listaStatus" :key="s.id" :value="s.id">
                  {{ s.descricao }}
                </option>
              </select>
              <button
                class="btn btn-sm btn-excluir"
                title="Excluir pedido"
                :disabled="processandoId === pedido.id"
                @click="deletarPedido(pedido)"
              >
                <span
                  v-if="processandoId === pedido.id"
                  class="spinner-border spinner-border-sm"
                ></span>
                <i v-else class="bi bi-trash3"></i>
              </button>
            </div>
          </article>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script>
import api from "@/services/api";
import { notificar } from "@/store/notificacoes";
import { formatarPreco } from "@/utils/formatar";
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";

export default {
  name: "PedidosView",
  components: { AlertaComponent, LoadingComponent },
  data() {
    return {
      listaPedidos: [],
      listaStatus: [],
      carregando: false,
      erro: "",
      processandoId: null,
    };
  },
  methods: {
    formatarPreco,
    nomes(lista) {
      return lista.map((i) => i.nome).join(", ");
    },
    temAdicionais(p) {
      return (
        (p.complementos && p.complementos.length) ||
        (p.coberturas && p.coberturas.length)
      );
    },
    contarStatus(id) {
      return this.listaPedidos.filter((p) => p.statusId === id).length;
    },
    nomeStatus(id) {
      const s = this.listaStatus.find((s) => s.id === id);
      return s ? s.descricao : "";
    },
    async carregar() {
      this.carregando = true;
      this.erro = "";
      try {
        const [pedidos, status] = await Promise.all([
          api.get("/pedidos"),
          api.get("/status_pedido"),
        ]);
        // mais recentes primeiro
        this.listaPedidos = pedidos.sort((a, b) => b.id - a.id);
        this.listaStatus = status;
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    async atualizarStatus(pedido, novoStatus) {
      const statusId = Number(novoStatus);
      const anterior = pedido.statusId;
      this.processandoId = pedido.id;
      try {
        await api.patch(`/pedidos/${pedido.id}`, { statusId });
        pedido.statusId = statusId;
        notificar(
          "info",
          "Pedido atualizado",
          `Pedido #${pedido.id} agora está "${this.nomeStatus(statusId)}".`
        );
      } catch (e) {
        pedido.statusId = anterior;
        notificar("erro", "Erro ao atualizar pedido", e.message, 6000);
      } finally {
        this.processandoId = null;
      }
    },
    async deletarPedido(pedido) {
      if (!confirm(`Excluir o pedido #${pedido.id} de ${pedido.nome}?`)) return;
      this.processandoId = pedido.id;
      try {
        await api.delete(`/pedidos/${pedido.id}`);
        this.listaPedidos = this.listaPedidos.filter((p) => p.id !== pedido.id);
        notificar(
          "alerta",
          "Pedido excluído",
          `O pedido #${pedido.id} de ${pedido.nome} foi removido.`
        );
      } catch (e) {
        notificar("erro", "Erro ao excluir pedido", e.message, 6000);
      } finally {
        this.processandoId = null;
      }
    },
  },
  mounted() {
    this.carregar();
  },
};
</script>

<style scoped>
/* cores de cada status (ids do banco) */
.status-1 { --cor: #e0a800; --fundo: #fff6d6; } /* em espera */
.status-2 { --cor: #8e2bb0; --fundo: #f3e6f8; } /* em preparo */
.status-3 { --cor: #0d6efd; --fundo: #e3eeff; } /* saiu p/ entrega */
.status-4 { --cor: #3f8f1a; --fundo: #e6f7d9; } /* entregue */
.status-5 { --cor: #6c757d; --fundo: #eceef0; } /* cancelado */

.painel {
  background: #fff;
  border-radius: var(--raio);
  padding: 24px;
  box-shadow: var(--sombra-roxa);
}
.vazio-icone {
  font-size: 3.5rem;
  color: var(--acai-roxo-vivo);
}

/* ---------- contadores ---------- */
.contadores {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.contador {
  background: #fff;
  border-radius: 18px;
  padding: 12px 18px;
  min-width: 120px;
  box-shadow: var(--sombra-roxa);
  display: flex;
  flex-direction: column;
  text-align: left;
  border-top: 5px solid var(--cor, var(--acai-roxo));
}
.contador .numero {
  font-family: "Fredoka", sans-serif;
  font-weight: 700;
  font-size: 1.6rem;
  line-height: 1;
  color: var(--cor, var(--acai-roxo));
}
.contador .rotulo {
  font-size: 0.8rem;
  font-weight: 700;
  color: #6b5873;
  white-space: nowrap;
}

/* ---------- card do pedido ---------- */
.pedido {
  background: #fff;
  border-radius: var(--raio);
  box-shadow: 0 4px 14px rgba(91, 31, 107, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-left: 6px solid var(--acai-roxo);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.pedido:hover {
  transform: translateY(-3px);
  box-shadow: var(--sombra-roxa);
}
.borda-status-1 { border-left-color: #e0a800; }
.borda-status-2 { border-left-color: #8e2bb0; }
.borda-status-3 { border-left-color: #0d6efd; }
.borda-status-4 { border-left-color: #3f8f1a; }
.borda-status-5 { border-left-color: #6c757d; opacity: 0.75; }

.min-w-0 {
  min-width: 0;
}
.pedido-foto {
  width: 76px;
  height: 76px;
  border-radius: 18px;
  object-fit: cover;
  flex-shrink: 0;
}
.pedido-id {
  font-weight: 800;
  font-size: 0.8rem;
  color: #8a7393;
}
.pedido-total {
  font-family: "Fredoka", sans-serif;
  font-weight: 700;
  color: var(--acai-roxo);
  font-size: 1.15rem;
}
.detalhes {
  flex-grow: 1;
  color: #4b3653;
}
.detalhes .bi {
  color: var(--acai-roxo-vivo);
  margin-right: 4px;
}
.rodape-pedido {
  border-top: 1px dashed #eadcf0;
}
.select-status {
  background-color: var(--fundo);
  color: var(--cor);
  border-color: var(--cor);
  font-weight: 800;
  border-radius: 999px;
}
.btn-excluir {
  border-radius: 50%;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  color: #dc3545;
  background: #fdecee;
  border: 0;
}
.btn-excluir:hover {
  background: #dc3545;
  color: #fff;
}

/* animação ao excluir */
.lista-leave-active {
  transition: all 0.35s ease;
}
.lista-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
