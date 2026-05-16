import { createApp } from 'vue'
import RouterWrapper from './router.vue'     
import router from './router/index.js'     

createApp(RouterWrapper).use(router).mount('#app')
