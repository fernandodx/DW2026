import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);

app.config.globalProperties.$apiUrl =
  process.env.VUE_APP_API_BASE_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "/api");

app.use(router).mount("#app");
