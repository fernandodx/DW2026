import { createRouter, createWebHistory } from "vue-router";
import MenuView from "@/views/MenuView.vue";
import PedidosView from "@/views/PedidosView.vue";
import ConfiguracaoPedidoView from "@/views/ConfiguracaoPedidoView.vue";
import LoginView from "@/views/LoginView.vue";
import { auth } from "@/services/auth";

const routes = [
  { path: "/", name: "menu", component: MenuView },
  {
    path: "/login",
    name: "login",
    component: LoginView,
    meta: { publicOnly: true },
  },
  {
    path: "/produto/:id",
    name: "checkout",
    component: ConfiguracaoPedidoView,
    meta: { requiresAuth: true },
  },
  {
    path: "/pedidos",
    name: "orders",
    component: PedidosView,
    meta: { requiresAuth: true },
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !auth.token) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
  if (to.meta.publicOnly && auth.token) return { name: "menu" };
  return true;
});

export default router;
