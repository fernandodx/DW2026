<template>
  <div>
    <div
      class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2"
    >
      <div>
        <h1 class="titulo-pagina h2 mb-1">Cardápio da Sorveteria</h1>
        <p class="text-muted mb-0">
          Escolha seu sabor favorito e personalize com casquinhas, coberturas e
          bebidas geladas
        </p>
      </div>
      <router-link to="/pedidos" class="btn btn-outline-sorvete fw-bold">
        <i class="bi bi-receipt me-1"></i>
        Ver Pedidos
      </router-link>
    </div>

    <loading-component
      v-if="carregando"
      mensagem="Buscando sabores fresquinhos no cardápio..."
      tamanho="lg"
    />

    <div v-else-if="erroCarregamento">
      <alerta-component
        tipo="erro"
        titulo="Não foi possível carregar o cardápio"
        :mensagem="erroCarregamento"
        :dispensavel="false"
      />
      <button
        type="button"
        class="btn btn-sorvete fw-bold"
        @click="consultarMenu"
      >
        <i class="bi bi-arrow-clockwise me-1"></i>
        Tentar novamente
      </button>
    </div>

    <template v-else>
      <section v-if="listaLimitados.length" class="secao-limitados mb-5">
        <div
          class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2"
        >
          <div class="d-flex align-items-center gap-2">
            <span class="badge-limitado-icone">
              <i class="bi bi-stars"></i>
            </span>
            <div>
              <span class="badge-exclusivo">Por tempo limitado</span>
              <h2 class="titulo-pagina h4 mb-0">Edição Limitada</h2>
            </div>
          </div>
          <span class="text-limitado-info small fw-bold">
            <i class="bi bi-fire me-1"></i>
            Receitas sazonais exclusivas
          </span>
        </div>

        <div
          :class="[
            'row g-4',
            listaLimitados.length === 1
              ? 'row-cols-1'
              : 'row-cols-1 row-cols-md-2',
          ]"
        >
          <div
            v-for="item in listaLimitados"
            :key="`limitado-${item.id}`"
            class="col"
          >
            <div
              :class="[
                'card card-limitado h-100',
                listaLimitados.length === 1 ? 'flex-md-row' : '',
              ]"
            >
              <div
                :class="[
                  'position-relative',
                  listaLimitados.length === 1 ? 'col-md-5' : '',
                ]"
              >
                <img
                  :src="item.foto"
                  :alt="item.nome"
                  :class="[
                    'w-100 h-100',
                    listaLimitados.length === 1
                      ? 'card-foto-destaque'
                      : 'card-img-top card-foto-limitado',
                  ]"
                />
                <span class="fita-limitado">
                  <i class="bi bi-gem me-1"></i>
                  Edição Limitada
                </span>
              </div>
              <div class="card-body d-flex flex-column justify-content-between p-4">
                <div
                  class="d-flex justify-content-between align-items-start gap-2 mb-2"
                >
                  <h3 class="h5 mb-0 fw-bold text-vinho">{{ item.nome }}</h3>
                  <span class="badge preco-limitado">
                    R$ {{ formatarValor(item.valor) }}
                  </span>
                </div>
                <p class="card-text text-muted small flex-grow-1">
                  {{ item.descricao }}
                </p>
                <button
                  type="button"
                  @click="selecionar(item)"
                  class="btn btn-limitado fw-bold w-100 mt-2"
                >
                  <i class="bi bi-stars me-1"></i>
                  Montar Edição Limitada
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div class="d-flex align-items-center gap-2 mb-3">
          <i class="bi bi-cup-straw fs-4 text-rosa"></i>
          <h2 class="titulo-pagina h4 mb-0">Sabores Tradicionais</h2>
        </div>

        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          <div
            v-for="sorvete in listaSorvetes"
            :key="`sorvete-${sorvete.id}`"
            class="col"
          >
            <div class="card card-sorvete h-100">
              <div class="position-relative">
                <img
                  :src="sorvete.foto"
                  :alt="sorvete.nome"
                  class="card-img-top card-foto"
                />
                <span v-if="sorvete.eh_novidade" class="badge-novidade">
                  <i class="bi bi-sparkle me-1"></i>
                  Novidade
                </span>
              </div>
              <div class="card-body d-flex flex-column">
                <div
                  class="d-flex justify-content-between align-items-start gap-2 mb-2"
                >
                  <h3 class="h5 mb-0 fw-bold text-vinho">
                    {{ sorvete.nome }}
                  </h3>
                  <span class="badge preco-badge">
                    R$ {{ formatarValor(sorvete.valor) }}
                  </span>
                </div>
                <p class="card-text text-muted small flex-grow-1">
                  {{ sorvete.descricao }}
                </p>
                <button
                  type="button"
                  @click="selecionar(sorvete)"
                  class="btn btn-outline-sorvete fw-bold w-100 mt-2"
                >
                  <i class="bi bi-bag-plus me-1"></i>
                  Monte o seu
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

export default {
  name: "MenuView",
  components: {
    LoadingComponent,
    AlertaComponent,
  },
  data() {
    return {
      listaLimitados: [],
      listaSorvetes: [],
      carregando: false,
      erroCarregamento: "",
    };
  },
  methods: {
    async consultarMenu() {
      this.carregando = true;
      this.erroCarregamento = "";
      try {
        const response = await fetch("http://localhost:3000/menu");
        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }
        const jsonObj = await response.json();
        this.listaLimitados = jsonObj.limitado || [];
        this.listaSorvetes = jsonObj.sorvetes || [];
      } catch (error) {
        this.erroCarregamento =
          "Verifique se a API mock (npm run bancojson) está ativa na porta 3000 e tente novamente.";
      } finally {
        this.carregando = false;
      }
    },
    selecionar(sorveteSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          sorvete: encodeURIComponent(JSON.stringify(sorveteSelecionado)),
        },
      });
    },
    formatarValor(valor) {
      return Number(valor || 0)
        .toFixed(2)
        .replace(".", ",");
    },
  },
  mounted() {
    this.consultarMenu();
  },
};
</script>

<style scoped>
.text-vinho {
  color: #592236;
}

.text-rosa {
  color: #d6336c;
}

.secao-limitados {
  background: linear-gradient(135deg, #fff0f5 0%, #fff7e6 100%);
  border: 2px solid #f7c59f;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 10px 28px rgba(184, 59, 102, 0.1);
}

.badge-limitado-icone {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, #d6336c, #f59e0b);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  box-shadow: 0 4px 12px rgba(214, 51, 108, 0.3);
}

.badge-exclusivo {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #b45309;
}

.text-limitado-info {
  color: #9e2a54;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  border: 1px solid #f7c59f;
}

.card-limitado {
  border: 2px solid #f59e0b;
  border-radius: 16px;
  overflow: hidden;
  background-color: #ffffff;
  box-shadow: 0 8px 22px rgba(245, 158, 11, 0.16);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-limitado:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(214, 51, 108, 0.22);
}

.card-foto-limitado {
  height: 210px;
  object-fit: cover;
}

.card-foto-destaque {
  min-height: 240px;
  max-height: 280px;
  object-fit: cover;
}

.fita-limitado {
  position: absolute;
  top: 12px;
  left: 12px;
  background: linear-gradient(90deg, #d6336c 0%, #f59e0b 100%);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 800;
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.preco-limitado {
  background-color: #fef3c7;
  color: #92400e;
  border: 1px solid #fcd34d;
  font-size: 0.88rem;
  padding: 0.45rem 0.65rem;
  border-radius: 10px;
}

.btn-limitado {
  background: linear-gradient(90deg, #d6336c 0%, #f59e0b 100%);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 0.6rem 1rem;
  transition: opacity 0.2s ease, transform 0.15s ease;
}

.btn-limitado:hover {
  color: #ffffff;
  opacity: 0.92;
  transform: translateY(-1px);
}

.card-sorvete {
  border: 1px solid #f5d0dc;
  border-radius: 16px;
  overflow: hidden;
  background-color: #ffffff;
  box-shadow: 0 4px 14px rgba(89, 34, 54, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-sorvete:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(214, 51, 108, 0.14);
}

.card-foto {
  height: 190px;
  object-fit: cover;
}

.badge-novidade {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: #2ec4b6;
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 800;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
}

.preco-badge {
  background-color: #e6fcf5;
  color: #0ca678;
  border: 1px solid #96f2d7;
  font-size: 0.86rem;
  padding: 0.4rem 0.6rem;
  border-radius: 10px;
}

.btn-sorvete {
  background-color: #d6336c;
  color: #ffffff;
  border: none;
  border-radius: 10px;
}

.btn-sorvete:hover {
  background-color: #b82559;
  color: #ffffff;
}

.btn-outline-sorvete {
  color: #b82559;
  border: 2px solid #f3b8cc;
  background-color: #fff8fa;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.btn-outline-sorvete:hover {
  background-color: #d6336c;
  border-color: #d6336c;
  color: #ffffff;
}
</style>
