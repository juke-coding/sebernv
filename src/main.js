import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n' // Zorg dat je i18n configuratiebestand bestaat

const app = createApp(App)

// Registreer plugins
app.use(router)
app.use(i18n) // Voeg i18n toe als plugin

app.mount('#app')