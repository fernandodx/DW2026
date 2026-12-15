import { createRouter, createWebHistory } from "vue-router";
import MenuView from "@/views/MenuView.vue";
import PedidosView from "@/views/PedidosView.vue";
import ConfiguracaoPedidoView from "@/views/ConfiguracaoPedidoView.vue";

const routes = [
  {
    path: "/",
    name: "menuview",
    component: MenuView,
    meta: { titulo: "Cardápio" },
  },
  // o botão "Voltar" do projeto original apontava para /menu, que não existia
  { path: "/menu", redirect: "/" },
  {
    path: "/config-pedido",
    name: "config-pedido",
    component: ConfiguracaoPedidoView,
    meta: { titulo: "Monte seu pedido" },
  },
  {
    path: "/pedidos",
    name: "pedidosview",
    component: PedidosView,
    meta: { titulo: "Pedidos" },
  },
  // qualquer rota desconhecida volta para o cardápio
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.afterEach((to) => {
  document.title = to.meta.titulo
    ? `${to.meta.titulo} | Sakura Sushi`
    : "Sakura Sushi";
});

export default router;
