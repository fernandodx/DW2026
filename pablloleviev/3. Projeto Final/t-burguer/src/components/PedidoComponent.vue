<template>
  <div class="mx-auto" style="max-width: 700px">
    <div class="card">
      <img :src="item ? item.foto : ''" class="card-img-top topo" alt="" />
      <div class="card-body text-start">
        <h2 class="card-title h4">{{ item ? item.nome : "---" }}</h2>
        <form @submit.prevent="enviar" novalidate>
          <div class="mb-3">
            <label class="form-label fw-bold">Nome do cliente *</label>
            <input
              v-model="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Seu nome"
            />
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Moagem *</label>
            <select v-model="moagem" class="form-select">
              <option value="">Selecione</option>
              <option v-for="m in moagens" :key="m.id" :value="m">
                {{ m.descricao }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Tamanho *</label>
            <select v-model="tamanho" class="form-select">
              <option value="">Selecione</option>
              <option v-for="t in tamanhos" :key="t.id" :value="t">
                {{ t.nome }} {{ t.extra ? "(+ R$ " + t.extra + ")" : "" }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Adicionais</label>
            <div v-for="a in adicionais" :key="a.id" class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                :id="'ad' + a.id"
                :value="a"
                v-model="adicionaisSel"
              />
              <label class="form-check-label" :for="'ad' + a.id">
                {{ a.nome }} (+ R$ {{ a.valor }})
              </label>
            </div>
          </div>
          <p class="fw-bold fs-5">Total: R$ {{ total }}</p>
          <button type="submit" class="btn btn-ouro w-100">
            Confirmar pedido
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { api, alertar } from "@/services/ui";

export default {
  name: "PedidoComponent",
  props: { item: { type: Object, default: null } },
  data() {
    return {
      moagens: [],
      tamanhos: [],
      adicionais: [],
      nomeCliente: "",
      moagem: "",
      tamanho: "",
      adicionaisSel: [],
    };
  },
  computed: {
    total() {
      if (!this.item) return 0;
      return (
        this.item.valor +
        (this.tamanho ? this.tamanho.extra : 0) +
        this.adicionaisSel.reduce((s, a) => s + a.valor, 0)
      );
    },
  },
  methods: {
    async carregar() {
      this.moagens = await api("/tipos_moagem");
      const op = await api("/opcionais");
      this.tamanhos = op.tamanhos;
      this.adicionais = op.adicionais;
    },
    validar() {
      const faltando = [];
      if (!this.nomeCliente.trim()) faltando.push("Nome do cliente");
      if (!this.moagem) faltando.push("Moagem");
      if (!this.tamanho) faltando.push("Tamanho");
      if (faltando.length) {
        alertar(
          "alerta",
          "Campos obrigatórios não preenchidos: " + faltando.join(", ") + "."
        );
        return false;
      }
      return true;
    },
    async enviar() {
      if (!this.item) {
        alertar("erro", "Escolha um item no cardápio antes de pedir.");
        return;
      }
      if (!this.validar()) return;
      try {
        await api("/pedidos", {
          method: "POST",
          body: JSON.stringify({
            nome: this.nomeCliente.trim(),
            item: this.item,
            moagem: this.moagem,
            tamanho: this.tamanho,
            adicionais: this.adicionaisSel,
            total: this.total,
            statusId: 1,
          }),
        });
        alertar("sucesso", "Pedido criado com sucesso!");
        this.$router.push("/pedidos");
      } catch (e) {
        /* alerta de erro já exibido pelo serviço */
      }
    },
  },
  mounted() {
    this.carregar().catch(() => {});
  },
};
</script>

<style scoped>
.topo {
  height: 200px;
  object-fit: cover;
}
</style>
