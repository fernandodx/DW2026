import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { API_BASE_URL } from "./services/api";

const app = createApp(App);

app.config.globalProperties.$apiUrl = API_BASE_URL;

app.use(router).mount("#app");
