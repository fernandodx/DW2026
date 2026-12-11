import { createRouter, createWebHistory } from "vue-router";
import MenuView from "@/views/MenuView.vue";
import PedidosView from "@/views/PedidosView.vue";
import CarrinhoView from "@/views/CarrinhoView.vue";

const routes = [
  {
    path: "/menu",
    redirect: "/",
  },
  {
    path: "/",
    name: "menu",
    component: MenuView,
  },
  {
    path: "/carrinho",
    name: "carrinho",
    component: CarrinhoView,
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
});

export default router;
