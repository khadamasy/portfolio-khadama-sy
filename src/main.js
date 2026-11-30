import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './composables/useReveal.js'
import './styles/main.css'

createApp(App).directive('reveal', vReveal).mount('#app')
