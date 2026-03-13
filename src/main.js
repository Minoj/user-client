import { createApp } from 'vue'
import App from './App.vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import router from "@/router/router.js";
import store from "@/router/store.js";

createApp(App)
    .use(router)
    .use(store)
    .mount('#app')
