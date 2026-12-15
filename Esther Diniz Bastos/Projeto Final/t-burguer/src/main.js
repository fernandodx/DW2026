import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/figtree'
import './theme.css'

createApp(App).use(router).mount('#app')
