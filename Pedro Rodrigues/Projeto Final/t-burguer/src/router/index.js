import { createRouter, createWebHistory } from "vue-router";
import CatalogoView from "@/views/CatalogoView.vue";
import PedidosView from "@/views/PedidosView.vue";
import ConfiguracaoPedidoView from "@/views/ConfiguracaoPedidoView.vue";

const routes = [
  {
    path: "/",
    name: "catalogo",
    component: CatalogoView,
  },
  {
    path: "/config-pedido",
    name: "config-pedido",
    component: ConfiguracaoPedidoView,
  },
  {
    path: "/pedidos",
    name: "pedidosview",
    component: PedidosView,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  // Ao abrir um link com # (ex.: /#produtos), rola até a seção indicada
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: "smooth" };
    }
    return { top: 0 };
  },
});

export default router;
