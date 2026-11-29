import { createApp } from 'vue'
import './assets/css/global.css'
import App from './App.vue'
import router from './router'

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark'
document.documentElement.setAttribute('data-theme', savedTheme)

createApp(App).use(router).mount('#app')
