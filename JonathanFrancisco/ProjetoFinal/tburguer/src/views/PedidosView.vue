<template>
  <div>
    <div
      class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2"
    >
      <div>
        <h1 class="titulo-pagina h2 mb-1">Gerenciar Pedidos</h1>
        <p class="text-muted mb-0">
          Acompanhe o preparo, atualize o status ou cancele pedidos da
          sorveteria
        </p>
      </div>
      <div class="d-flex gap-2">
        <button
          type="button"
          class="btn btn-outline-secondary btn-sm fw-bold"
          :disabled="carregando"
          @click="consultarPedidos"
        >
          <i class="bi bi-arrow-clockwise me-1"></i>
          Atualizar
        </button>
        <router-link to="/" class="btn btn-sorvete btn-sm fw-bold">
          <i class="bi bi-plus-circle me-1"></i>
          Novo Pedido
        </router-link>
      </div>
    </div>

    <loading-component
      v-if="carregando"
      mensagem="Carregando pedidos da sorveteria..."
      tamanho="lg"
    />

    <div v-else-if="erroCarregamento">
      <alerta-component
        tipo="erro"
        titulo="Não foi possível listar os pedidos"
        :mensagem="erroCarregamento"
        :dispensavel="false"
      />
      <button
        type="button"
        class="btn btn-sorvete fw-bold"
        @click="consultarPedidos"
      >
        <i class="bi bi-arrow-clockwise me-1"></i>
        Tentar novamente
      </button>
    </div>

    <alerta-component
      v-else-if="listaPedidosRealizados.length === 0"
      tipo="info"
      titulo="Nenhum pedido encontrado"
      mensagem="Ainda não há pedidos registrados. Acesse o cardápio para montar um sorvete!"
      :dispensavel="false"
    />

    <div v-else class="card card-tabela shadow-sm">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="cabecalho-tabela">
            <tr>
              <th>#</th>
              <th>Cliente</th>
              <th>Sorvete</th>
              <th>Recipiente</th>
              <th>Coberturas &amp; Bebidas</th>
              <th>Total</th>
              <th>Status</th>
              <th class="text-center">Ação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="pedido in listaPedidosRealizados" :key="pedido.id">
              <td class="fw-bold text-vinho">#{{ pedido.id }}</td>
              <td class="fw-semibold">{{ pedido.nome }}</td>
              <td>
                <div class="d-flex align-items-center gap-2">
                  <img
                    v-if="pedido.sorvete && pedido.sorvete.foto"
                    :src="pedido.sorvete.foto"
                    :alt="pedido.sorvete.nome"
                    class="miniatura-sorvete"
                  />
                  <div>
                    <div class="fw-bold text-vinho">
                      {{ pedido.sorvete ? pedido.sorvete.nome : "---" }}
                    </div>
                    <span
                      v-if="pedido.sorvete && pedido.sorvete.eh_limitado"
                      class="badge bg-warning text-dark"
                    >
                      Limitado
                    </span>
                  </div>
                </div>
              </td>
              <td>
                <span class="badge badge-recipiente">
                  {{ pedido.recipiente ? pedido.recipiente.descricao : "---" }}
                </span>
              </td>
              <td>
                <div
                  v-if="
                    (pedido.coberturas && pedido.coberturas.length) ||
                    (pedido.bebidas && pedido.bebidas.length)
                  "
                  class="d-flex flex-wrap gap-1"
                >
                  <span
                    v-for="cob in pedido.coberturas || []"
                    :key="`p-${pedido.id}-cob-${cob.id}`"
                    class="badge badge-cobertura"
                  >
                    {{ cob.nome }}
                  </span>
                  <span
                    v-for="beb in pedido.bebidas || []"
                    :key="`p-${pedido.id}-beb-${beb.id}`"
                    class="badge badge-bebida"
                  >
                    {{ beb.nome }}
                  </span>
                </div>
                <span v-else class="text-muted small">Sem adicionais</span>
              </td>
              <td class="fw-bold text-success">
                R$ {{ formatarValor(calcularTotalPedido(pedido)) }}
              </td>
              <td style="min-width: 195px">
                <div class="d-flex align-items-center gap-2">
                  <select
                    class="form-select form-select-sm"
                    :value="pedido.statusId"
                    :disabled="
                      atualizandoId === pedido.id || deletandoId === pedido.id
                    "
                    @change="atualizarStatusPedido(pedido, $event)"
                  >
                    <option
                      v-for="status in listaStatus"
                      :key="status.id"
                      :value="status.id"
                    >
                      {{ status.descricao }}
                    </option>
                  </select>
                  <loading-component
                    v-if="atualizandoId === pedido.id"
                    inline
                    tamanho="sm"
                    mensagem=""
                  />
                </div>
              </td>
              <td class="text-center">
                <button
                  type="button"
                  class="btn btn-outline-danger btn-sm"
                  title="Excluir pedido"
                  :disabled="
                    deletandoId === pedido.id || atualizandoId === pedido.id
                  "
                  @click="deletarPedido(pedido)"
                >
                  <loading-component
                    v-if="deletandoId === pedido.id"
                    inline
                    tamanho="sm"
                    mensagem=""
                  />
                  <i v-else class="bi bi-trash3-fill"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";
import { notificar } from "@/utils/alertStore";

export default {
  name: "PedidosView",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  data() {
    return {
      listaPedidosRealizados: [],
      listaStatus: [],
      carregando: false,
      erroCarregamento: "",
      atualizandoId: null,
      deletandoId: null,
    };
  },
  methods: {
    async consultarPedidos() {
      this.carregando = true;
      this.erroCarregamento = "";
      try {
        const [resPedidos, resStatus] = await Promise.all([
          fetch("http://localhost:3000/pedidos"),
          fetch("http://localhost:3000/status_pedido"),
        ]);

        if (!resPedidos.ok || !resStatus.ok) {
          throw new Error("Erro ao consultar dados de pedidos.");
        }

        this.listaPedidosRealizados = await resPedidos.json();
        this.listaStatus = await resStatus.json();
      } catch (error) {
        this.erroCarregamento =
          "Verifique se o servidor json-server (npm run bancojson) está em execução.";
      } finally {
        this.carregando = false;
      }
    },
    async atualizarStatusPedido(pedido, event) {
      const novoStatusId = Number(event.target.value);
      const statusAnterior = pedido.statusId;
      this.atualizandoId = pedido.id;

      try {
        const response = await fetch(
          `http://localhost:3000/pedidos/${pedido.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ statusId: novoStatusId }),
          }
        );

        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }

        pedido.statusId = novoStatusId;
        const statusObj = this.listaStatus.find((s) => s.id === novoStatusId);
        const descricaoStatus = statusObj ? statusObj.descricao : novoStatusId;

        notificar({
          tipo: "info",
          titulo: "Pedido atualizado",
          mensagem: `O status do pedido #${pedido.id} (${pedido.nome}) foi alterado para "${descricaoStatus}".`,
        });
      } catch (error) {
        pedido.statusId = statusAnterior;
        event.target.value = statusAnterior;
        notificar({
          tipo: "erro",
          titulo: "Erro ao modificar pedido",
          mensagem: `Não foi possível atualizar o status do pedido #${pedido.id}.`,
        });
      } finally {
        this.atualizandoId = null;
      }
    },
    async deletarPedido(pedido) {
      this.deletandoId = pedido.id;
      try {
        const response = await fetch(
          `http://localhost:3000/pedidos/${pedido.id}`,
          {
            method: "DELETE",
          }
        );

        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }

        this.listaPedidosRealizados = this.listaPedidosRealizados.filter(
          (item) => item.id !== pedido.id
        );

        notificar({
          tipo: "sucesso",
          titulo: "Pedido excluído",
          mensagem: `O pedido #${pedido.id} de ${pedido.nome} foi removido com sucesso.`,
        });
      } catch (error) {
        notificar({
          tipo: "erro",
          titulo: "Erro ao deletar pedido",
          mensagem: `Não foi possível remover o pedido #${pedido.id}.`,
        });
      } finally {
        this.deletandoId = null;
      }
    },
    calcularTotalPedido(pedido) {
      const base = Number(pedido.sorvete?.valor || 0);
      const coberturas = (pedido.coberturas || []).reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      const bebidas = (pedido.bebidas || []).reduce(
        (acc, item) => acc + Number(item.valor || 0),
        0
      );
      return base + coberturas + bebidas;
    },
    formatarValor(valor) {
      return Number(valor || 0)
        .toFixed(2)
        .replace(".", ",");
    },
  },
  mounted() {
    this.consultarPedidos();
  },
};
</script>

<style scoped>
.text-vinho {
  color: #592236;
}

.card-tabela {
  border: 1px solid #f5d0dc;
  border-radius: 16px;
  overflow: hidden;
}

.cabecalho-tabela th {
  background-color: #592236;
  color: #fff5f8;
  font-weight: 700;
  border-bottom: 3px solid #f7c59f;
  padding: 0.85rem 0.75rem;
}

.miniatura-sorvete {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid #f5d0dc;
}

.badge-recipiente {
  background-color: #fff0f5;
  color: #8a2c4f;
  border: 1px solid #f3b8cc;
  font-weight: 700;
}

.badge-cobertura {
  background-color: #fef3c7;
  color: #92400e;
  font-weight: 600;
}

.badge-bebida {
  background-color: #e0f2fe;
  color: #075985;
  font-weight: 600;
}

.btn-sorvete {
  background-color: #d6336c;
  color: #ffffff;
  border: none;
  border-radius: 8px;
}

.btn-sorvete:hover {
  background-color: #b82559;
  color: #ffffff;
}
</style>
