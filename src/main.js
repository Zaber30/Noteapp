import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import First from './views/First.vue'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
const app = createApp(App)

app.use(router)

app.mount('#app')
// const url = window.location.pathname
// if (url === '/nice') {
//     createApp(First).mount('#app')
// }
// else {
//     createApp(App).use(router).mount('#app')
// }
