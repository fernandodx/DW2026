<template>
  <div>
    <alerta-component
      :visivel="alerta.visivel"
      :tipo="alerta.tipo"
      :titulo="alerta.titulo"
      :mensagem="alerta.mensagem"
      @fechar="alerta.visivel = false"
    />

    <!-- Barra de Busca e Filtros rápidos estilo E-commerce -->
    <div class="bg-white p-3 rounded-4 shadow-sm border mb-4">
      <div class="row g-3 align-items-center">
        <div class="col-md-6">
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b6b88" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
            <input
              v-model="termoBusca" type="text" class="form-control border-start-0 bg-light" placeholder="Buscar receptor, smartwatch, fone, power bank..."
            />
          </div>
        </div>
        <div class="col-md-6 d-flex flex-wrap gap-2 justify-content-md-end">
          <button
            @click="filtroAtivo = 'todos'" class="btn btn-sm rounded-pill px-3 fw-semibold"
            :class="filtroAtivo === 'todos' ? 'btn-primary' : 'btn-outline-secondary'"
          >
Todos
          </button>
          <button
            @click="filtroAtivo = 'limitado'" class="btn btn-sm rounded-pill px-3 fw-semibold"
            :class="filtroAtivo === 'limitado' ? 'btn-danger' : 'btn-outline-danger'"
          >
Lotes limitados
          </button>
          <button
            @click="filtroAtivo = 'novidades'" class="btn btn-sm rounded-pill px-3 fw-semibold"
            :class="filtroAtivo === 'novidades' ? 'btn-success' : 'btn-outline-success'"
          >
Novidades
          </button>
        </div>
      </div>
    </div>

    <loading-component
      v-if="carregando" mensagem="Carregando vitrine de atacado da DM Distribuidor..."
    />

    <template v-else>
      <!-- Seção de Itens Limitados (Requisito 1.2) -->
      <section
        v-if="limitadosFiltrados.length > 0 && (filtroAtivo === 'todos' || filtroAtivo === 'limitado')" class="mb-5 secao-limitada"
      >
        <div class="d-flex align-items-center justify-content-between mb-3">
          <div class="d-flex align-items-center gap-2">
            <h2 class="h4 fw-bold mb-0 text-primary"> Destaques & Lote Limitado</h2>
            <span class="badge bg-danger rounded-pill">Últimas Unidades</span>
          </div>
          <small class="text-muted d-none d-sm-block">Preço especial de atacado</small>
        </div>

        <div class="row row-cols-1 row-cols-md-2 g-4">
          <div v-for="item in limitadosFiltrados" :key="item.id" class="col">
            <div class="card h-100 card-ecommerce card-limitado-destaque shadow-sm">
              <div class="position-relative">
                <img
                  :src="item.foto"
                  @error="fotoQuebrada"
                  :alt="item.nome" class="card-img-top" style="height: 225px; object-fit: cover"
                />
                <span
                  class="position-absolute top-0 start-0 m-3 badge bg-danger text-white fw-bold px-3 py-2 rounded-pill shadow"
                >
EDIÇÃO LIMITADA • ATACADO
                </span>
                <span
                  v-if="item.eh_novidade" class="position-absolute top-0 end-0 m-3 badge bg-primary text-white fw-bold px-2 py-1 rounded-pill"
                >
NOVIDADE
                </span>
              </div>

              <div class="card-body p-4 d-flex flex-column">
                <h3 class="h5 fw-bold mb-2 text-dark">{{ item.nome }}</h3>
                <p class="card-text text-secondary small flex-grow-1 mb-3">
                  {{ item.descricao }}
                </p>

                <div class="bg-light rounded-3 p-3 mb-3 border">
                  <div class="d-flex align-items-baseline justify-content-between">
                    <div>
                      <span class="text-muted text-decoration-line-through small d-block">
De R$ {{ (Number(item.valor) * 1.2).toFixed(2).replace(".", ",") }}
                      </span>
                      <span class="h4 fw-bold text-success mb-0">
R$ {{ Number(item.valor).toFixed(2).replace(".", ",") }}
                      </span>
                    </div>
                    <div class="text-end">
                      <span class="badge bg-success-subtle text-success fw-semibold">
ou 6x de R$ {{ (Number(item.valor) / 6).toFixed(2).replace(".", ",") }}
                      </span>
                      <small class="d-block text-muted" style="font-size: 0.72rem">sem juros</small>
                    </div>
                  </div>
                </div>

                <button
                  @click="selecionar(item)" class="btn btn-primary fw-bold w-100 py-2 rounded-3"
                >
Garantir o meu agora
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Catálogo Geral da DM Distribuidor -->
      <section v-if="filtroAtivo !== 'limitado'">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h2 class="h4 fw-bold mb-0 text-dark">Catálogo de Produtos</h2>
          <span class="text-muted small">{{ produtosFiltrados.length }} item(ns) encontrado(s)</span>
        </div>

        <div v-if="produtosFiltrados.length === 0" class="alert alert-light border text-center py-4">
Nenhum produto encontrado para "<strong>{{ termoBusca }}</strong>".
        </div>

        <div v-else class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div v-for="produto in produtosFiltrados" :key="produto.id" class="col">
            <div class="card h-100 card-ecommerce shadow-sm">
              <div class="position-relative">
                <img
                  :src="produto.foto"
                  @error="fotoQuebrada"
                  :alt="produto.nome" class="card-img-top" style="height: 190px; object-fit: cover"
                />
                <span
                  v-if="produto.eh_novidade" class="position-absolute top-0 start-0 m-2 badge bg-success rounded-pill"
                >
Novo
                </span>
              </div>

              <div class="card-body p-3 d-flex flex-column">
                <h3 class="h6 fw-bold mb-1 text-dark">{{ produto.nome }}</h3>
                <p class="card-text text-muted small flex-grow-1 mb-3">
                  {{ produto.descricao }}
                </p>

                <div class="border-top pt-2 mb-3">
                  <div class="d-flex align-items-baseline justify-content-between">
                    <span class="h5 fw-bold text-primary mb-0">
R$ {{ Number(produto.valor).toFixed(2).replace(".", ",") }}
                    </span>
                    <small class="text-success fw-semibold">
                      6x de R$ {{ (Number(produto.valor) / 6).toFixed(2).replace(".", ",") }}
                    </small>
                  </div>
                </div>

                <button
                  @click="selecionar(produto)" class="btn btn-outline-primary fw-bold w-100 rounded-3"
                >
Montar pedido
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script>
import LoadingComponent from "@/components/LoadingComponent.vue";
import AlertaComponent from "@/components/AlertaComponent.vue";
import { IMG_FALLBACK, API_URL } from "@/config";

export default {
  name: "MenuView",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  data() {
    return {
      listaLimitados: [],
      listaMenu: [],
      termoBusca: "",
      filtroAtivo: "todos",
      carregando: false,
      alerta: {
        visivel: false,
        tipo: "erro",
        titulo: "",
        mensagem: "",
      },
    };
  },
  computed: {
    limitadosFiltrados() {
      return this.listaLimitados.filter((item) => {
        const bateBusca = item.nome.toLowerCase().includes(this.termoBusca.toLowerCase());
        const bateNovidade = this.filtroAtivo === "novidades" ? item.eh_novidade : true;
        return bateBusca && bateNovidade;
      });
    },
    produtosFiltrados() {
      return this.listaMenu.filter((produto) => {
        const bateBusca = produto.nome.toLowerCase().includes(this.termoBusca.toLowerCase());
        const bateNovidade = this.filtroAtivo === "novidades" ? produto.eh_novidade : true;
        return bateBusca && bateNovidade;
      });
    },
  },
  methods: {
    fotoQuebrada(event) {
      event.target.onerror = null;
      event.target.src = IMG_FALLBACK;
    },
    async consultarMenu() {
      this.carregando = true;
      try {
        const response = await fetch(`${API_URL}/menu`);
        if (!response.ok) throw new Error("Falha ao carregar o catálogo.");
        const jsonObj = await response.json();
        this.listaLimitados = jsonObj.limitado || [];
        this.listaMenu = jsonObj.produtos || [];
      } catch (error) {
        this.alerta = {
          visivel: true,
          tipo: "erro",
          titulo: "Erro ao conectar com o servidor",
          mensagem:
            "Não foi possível carregar os produtos. Verifique se a API (json-server) está rodando na porta 3000.",
        };
      } finally {
        this.carregando = false;
      }
    },
    selecionar(produtoSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          produto: encodeURIComponent(JSON.stringify(produtoSelecionado)),
        },
      });
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>

<style scoped>
.card-limitado-destaque {
  border: 2px solid #0052cc !important;
  background: linear-gradient(180deg, #f4f8ff 0%, #ffffff 35%);
}
</style>
