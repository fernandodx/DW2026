import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);

const rawApiUrl = process.env.VUE_APP_API_BASE_URL || "";
app.config.globalProperties.$apiUrl = rawApiUrl.replace(/\/+$/, "");

app.use(router).mount("#app");
