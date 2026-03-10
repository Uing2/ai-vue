import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import backendRouter from './route/index.js'
import 'element-plus/dist/index.css'
import './style.css'
import App from './App.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(ElementPlus)
app.use(backendRouter)
app.use(pinia)
app.mount('#app')
