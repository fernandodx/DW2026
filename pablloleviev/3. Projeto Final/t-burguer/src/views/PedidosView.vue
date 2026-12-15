<template>
  <div>
    <h1 class="h3 mb-4">Pedidos</h1>
    <p v-if="!pedidos.length" class="text-muted">Nenhum pedido ainda.</p>
    <div class="list-group text-start mx-auto" style="max-width: 800px">
      <div
        v-for="p in pedidos"
        :key="p.id"
        class="list-group-item d-flex gap-3 align-items-center flex-wrap"
      >
        <img :src="p.item.foto" class="mini" alt="" />
        <div class="flex-grow-1">
          <strong>#{{ p.id }} · {{ p.item.nome }}</strong>
          <div class="small text-muted">
            {{ p.nome }} · {{ p.moagem.descricao }} · {{ p.tamanho.nome }}
            <span v-if="p.adicionais.length">
              · + {{ p.adicionais.map((a) => a.nome).join(", ") }}
            </span>
          </div>
          <div class="fw-bold">R$ {{ p.total }}</div>
        </div>
        <select
          class="form-select form-select-sm w-auto"
          :value="p.statusId"
          @change="alterarStatus(p, Number($event.target.value))"
        >
          <option v-for="s in status" :key="s.id" :value="s.id">
            {{ s.descricao }}
          </option>
        </select>
        <button class="btn btn-sm btn-outline-danger" @click="remover(p)">
          <i class="bi bi-trash"></i> Excluir
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { api, alertar } from "@/services/ui";

export default {
  name: "PedidosView",
  data() {
    return { pedidos: [], status: [] };
  },
  methods: {
    async carregar() {
      this.status = await api("/status_pedido");
      this.pedidos = await api("/pedidos");
    },
    async alterarStatus(p, statusId) {
      await api("/pedidos/" + p.id, {
        method: "PATCH",
        body: JSON.stringify({ statusId }),
      });
      p.statusId = statusId;
      alertar("info", "Pedido #" + p.id + " atualizado.");
    },
    async remover(p) {
      if (!confirm("Excluir o pedido #" + p.id + "?")) return;
      await api("/pedidos/" + p.id, { method: "DELETE" });
      this.pedidos = this.pedidos.filter((x) => x.id !== p.id);
      alertar("alerta", "Pedido #" + p.id + " foi excluído.");
    },
  },
  mounted() {
    this.carregar().catch(() => {});
  },
};
</script>

<style scoped>
.mini {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 8px;
}
</style>
