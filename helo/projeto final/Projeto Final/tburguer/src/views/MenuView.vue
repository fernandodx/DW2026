<template>
  <div>
    <banner-component />

    <!-- Como funciona -->
    <div class="container passos-wrapper">
      <div class="row g-3 passos">
        <div v-for="(p, i) in passos" :key="p.titulo" class="col-md-4">
          <div class="passo d-flex align-items-center gap-3">
            <div class="passo-icone">
              <i class="bi" :class="p.icone"></i>
              <span class="passo-numero">{{ i + 1 }}</span>
            </div>
            <div class="text-start">
              <h3 class="h6 mb-0 fonte-titulo">{{ p.titulo }}</h3>
              <small class="text-muted">{{ p.texto }}</small>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="cardapio" class="container pt-5">
      <loading-component v-if="carregando" texto="Buscando o cardápio..." />

      <alerta-component
        v-else-if="erro"
        tipo="erro"
        titulo="Não foi possível carregar o cardápio"
        :mensagem="erro"
      >
        <button
          class="btn btn-sm btn-outline-danger mt-2"
          @click="consultarMenu"
        >
          <i class="bi bi-arrow-clockwise"></i> Tentar novamente
        </button>
      </alerta-component>

      <template v-else>
        <!-- Itens de edição limitada: destaque visual -->
        <section v-if="listaLimitados.length" class="limitados mb-5">
          <span class="bolha bolha-1"></span>
          <span class="bolha bolha-2"></span>
          <div
            class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4 position-relative"
          >
            <div class="text-start">
              <span class="chip-limitado">
                <i class="bi bi-fire"></i> Edição limitada
              </span>
              <h2 class="h2 mb-0 mt-2 text-white">Só por pouco tempo!</h2>
            </div>
            <span class="contagem">
              <i class="bi bi-hourglass-split"></i>
              {{ textoContagem }}
            </span>
          </div>

          <div class="row row-cols-1 row-cols-md-2 g-4 position-relative">
            <div v-for="acai in listaLimitados" :key="acai.id" class="col">
              <article class="card-limitado h-100" @click="selecionar(acai)">
                <div class="foto">
                  <img :src="acai.foto" :alt="acai.nome" />
                  <span class="faixa-limitado">LIMITADO</span>
                  <span class="preco-foto">{{ formatarPreco(acai.valor) }}</span>
                </div>
                <div class="p-4 text-start d-flex flex-column flex-grow-1">
                  <h3 class="h4 mb-2">{{ acai.nome }}</h3>
                  <p class="flex-grow-1 descricao">{{ acai.descricao }}</p>
                  <button class="btn btn-verde w-100 py-2">
                    <i class="bi bi-lightning-charge-fill"></i> Quero esse!
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <div class="text-start mb-4">
          <h2 class="h2 titulo-secao mb-1">Nossos açaís</h2>
          <p class="text-muted mb-0">
            Todos com polpa natural, batidos na hora. Escolha e monte do seu
            jeito.
          </p>
        </div>

        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          <div v-for="acai in listaMenu" :key="acai.id" class="col">
            <article class="card-acai h-100" @click="selecionar(acai)">
              <div class="foto">
                <img :src="acai.foto" :alt="acai.nome" />
                <span v-if="acai.eh_novidade" class="chip-novo">
                  <i class="bi bi-stars"></i> Novo
                </span>
                <span class="preco-foto">{{ formatarPreco(acai.valor) }}</span>
              </div>
              <div class="p-3 text-start d-flex flex-column flex-grow-1">
                <h3 class="h5 mb-1">{{ acai.nome }}</h3>
                <p class="descricao small text-muted flex-grow-1">
                  {{ acai.descricao }}
                </p>
                <button class="btn btn-montar w-100">
                  Monte o seu <i class="bi bi-arrow-right"></i>
                </button>
              </div>
            </article>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import api from "@/services/api";
import AlertaComponent from "@/components/AlertaComponent.vue";
import LoadingComponent from "@/components/LoadingComponent.vue";
import BannerComponent from "@/components/BannerComponent.vue";
import { formatarPreco } from "@/utils/formatar";

export default {
  name: "MenuView",
  components: { AlertaComponent, LoadingComponent, BannerComponent },
  data() {
    return {
      listaMenu: [],
      listaLimitados: [],
      carregando: false,
      erro: "",
      passos: [
        {
          icone: "bi-cup-straw",
          titulo: "Escolha o açaí",
          texto: "Sabores clássicos e edições limitadas",
        },
        {
          icone: "bi-palette",
          titulo: "Monte do seu jeito",
          texto: "Tamanho, complementos e coberturas",
        },
        {
          icone: "bi-scooter",
          titulo: "Receba geladinho",
          texto: "Acompanhe o status do pedido",
        },
      ],
    };
  },
  computed: {
    // Edições limitadas acabam no fim do mês
    textoContagem() {
      const hoje = new Date();
      const fimMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0);
      const dias = fimMes.getDate() - hoje.getDate();
      if (dias === 0) return "Último dia!";
      return `Acaba em ${dias} ${dias === 1 ? "dia" : "dias"}`;
    },
  },
  methods: {
    formatarPreco,
    async consultarMenu() {
      this.carregando = true;
      this.erro = "";
      try {
        const menu = await api.get("/menu");
        this.listaMenu = menu.acais || [];
        this.listaLimitados = (menu.limitado || []).map((a) => ({
          ...a,
          limitado: true,
        }));
      } catch (e) {
        this.erro = e.message;
      } finally {
        this.carregando = false;
      }
    },
    selecionar(acaiSelecionado) {
      this.$router.push({
        path: "/config-pedido",
        query: {
          acai: encodeURIComponent(JSON.stringify(acaiSelecionado)),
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
#cardapio {
  scroll-margin-top: 70px;
}

/* ---------- Como funciona ---------- */
.passos-wrapper {
  margin-top: -50px;
  position: relative;
  z-index: 2;
}
.passo {
  background: #fff;
  border-radius: var(--raio);
  padding: 16px 18px;
  box-shadow: var(--sombra-roxa);
  height: 100%;
}
.passo-icone {
  position: relative;
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: var(--acai-roxo-claro);
  color: var(--acai-roxo);
  display: grid;
  place-items: center;
  font-size: 1.5rem;
}
.passo-numero {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--acai-verde);
  color: #1d3307;
  font-size: 0.75rem;
  font-weight: 800;
  display: grid;
  place-items: center;
}

/* ---------- Cards comuns ---------- */
.card-acai {
  background: #fff;
  border-radius: var(--raio);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(91, 31, 107, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.card-acai:hover {
  transform: translateY(-6px);
  box-shadow: var(--sombra-roxa);
}
.foto {
  position: relative;
  overflow: hidden;
}
.foto img {
  width: 100%;
  height: 230px;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.card-acai:hover .foto img,
.card-limitado:hover .foto img {
  transform: scale(1.08);
}
.preco-foto {
  position: absolute;
  left: 14px;
  bottom: 14px;
  background: #fff;
  color: var(--acai-roxo);
  font-family: "Fredoka", sans-serif;
  font-weight: 700;
  font-size: 1.1rem;
  padding: 4px 14px;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.chip-novo {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--acai-rosa);
  color: #fff;
  font-weight: 800;
  font-size: 0.8rem;
  padding: 4px 12px;
  border-radius: 999px;
}
.descricao {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.btn-montar {
  background: var(--acai-roxo-claro);
  color: var(--acai-roxo);
  font-weight: 800;
  border-radius: 999px;
  border: 0;
  transition: background 0.2s ease, color 0.2s ease;
}
.card-acai:hover .btn-montar {
  background: var(--gradiente-acai);
  color: #fff;
}

/* ---------- Edição limitada ---------- */
.limitados {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #2a0834 0%, #5b1f6b 55%, #8e2bb0 100%);
  border-radius: 32px;
  padding: 32px;
}
.bolha {
  position: absolute;
  border-radius: 50%;
  filter: blur(10px);
  animation: flutuar 8s ease-in-out infinite;
}
.bolha-1 {
  width: 280px;
  height: 280px;
  background: rgba(155, 225, 93, 0.25);
  top: -100px;
  right: -60px;
}
.bolha-2 {
  width: 220px;
  height: 220px;
  background: rgba(255, 92, 138, 0.25);
  bottom: -80px;
  left: -60px;
  animation-delay: -4s;
}
.chip-limitado {
  display: inline-block;
  background: var(--acai-rosa);
  color: #fff;
  font-weight: 800;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.contagem {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff;
  font-weight: 800;
  padding: 8px 16px;
  border-radius: 999px;
}
.card-limitado {
  background: #fff;
  border-radius: 26px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  border: 3px solid var(--acai-verde);
  animation: brilho 2.5s ease-in-out infinite;
  transition: transform 0.25s ease;
}
.card-limitado:hover {
  transform: translateY(-6px) rotate(-0.5deg);
}
.card-limitado .foto img {
  height: 290px;
}
.card-limitado .preco-foto {
  background: var(--acai-verde);
  color: #1d3307;
  font-size: 1.3rem;
}
.card-limitado .descricao {
  color: #5c4a63;
}
.faixa-limitado {
  position: absolute;
  top: 22px;
  right: -42px;
  transform: rotate(45deg);
  background: var(--acai-rosa);
  color: #fff;
  font-weight: 800;
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  padding: 5px 50px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
}

@keyframes brilho {
  0%,
  100% {
    box-shadow: 0 0 0 4px rgba(155, 225, 93, 0.2), 0 14px 34px rgba(0, 0, 0, 0.35);
  }
  50% {
    box-shadow: 0 0 0 9px rgba(155, 225, 93, 0.4), 0 14px 34px rgba(0, 0, 0, 0.35);
  }
}
@keyframes flutuar {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(-20px, 20px);
  }
}

@media (max-width: 576px) {
  .limitados {
    padding: 20px;
    border-radius: 24px;
  }
}
</style>
