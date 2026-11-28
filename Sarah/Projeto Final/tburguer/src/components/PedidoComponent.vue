<template>
  <div class="mx-auto" style="max-width: 700px">
    <div class="card">
      <img
        :src="burguer ? burguer.foto : '/img/banner.jpeg'"
        class="card-img-top"
        style="height: 200px; object-fit: cover"
      />
      <div class="card-body">
        <h2 class="card-title h4">
          {{ burguer ? burguer.nome : "---" }}
        </h2>
        <form>
          <div class="mb-3">
            <label class="form-label fw-bold">Nome Cliente</label>
            <input
              v-model="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Seu Nome"
            />
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Ponto da Carne</label>
            <select v-model="pontoCarneSelecionado" class="form-select">
              <option value="" selected>Selecione</option>
              <option
                v-for="ponto in listaPontosCarne"
                :key="ponto.id"
                :value="ponto"
              >
                {{ ponto.descricao }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Opcionais</label>
            <input type="text" class="form-control" placeholder="Seu Nome" />
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PedidoComponent",
  props: {
    burguer: { type: Object, default: null },
  },
  data() {
    return {
      listaPontosCarne: [],
      listaComplementos: [],
      listaBebidas: [],
      pontoCarneSelecionado: "",
      nomeCliente: "",
      listaComplementosSelecionados: [],
      listaBebidasSelecionadas: [],
    };
  },
  methods: {
    async getTiposPontos() {
      const response = await fetch("http://localhost:3000/tipos_pontos");
      this.listaPontosCarne = await response.json();
    },
    async getOpcionais() {
      const response = await fetch("http://localhost:3000/opcionais");
      const opcionais = await response.json();
      this.listaBebidas = opcionais.bebidas;
      this.listaComplementos = opcionais.complemento;
    },
  },
  mounted() {
    this.getTiposPontos();
    this.getOpcionais();
  },
};
</script>
