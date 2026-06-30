// Import the vue.js function to create the application 
import { createApp } from 'vue'
// Import the main application vue.js module
import App from './App.vue'
//Import the custom Vue.js application router
import router from "./router/index.js";

createApp(App).use(router).mount('#app')
