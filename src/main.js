import { createApp } from 'vue'
import App from './App.vue'
import { IonicVue } from '@ionic/vue'

import '@ionic/vue/css/core.css'
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'

createApp(App).use(IonicVue).mount('#app')
