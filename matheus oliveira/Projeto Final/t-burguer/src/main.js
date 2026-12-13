import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

// Bootstrap e fontes vêm do npm (nada de CDN): o build fica autossuficiente
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "./assets/styles.css";

createApp(App).use(router).mount("#app");
