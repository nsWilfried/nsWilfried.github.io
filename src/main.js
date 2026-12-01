import { createApp } from 'vue'
import App from './App.vue'
import router from "./router/index"
import i18n from './i18n'
import './assets/main.css'
import Particles from "vue3-particles";
import { library } from '@fortawesome/fontawesome-svg-core'
import { faPlay, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedinIn, faCodepen } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

library.add(faPlay, faArrowUpRightFromSquare, faGithub, faLinkedinIn, faCodepen)

const app = createApp(App)
app.use(router)
app.use(i18n)
app.component('font-awesome-icon', FontAwesomeIcon)
app.use(Particles)
app.mount('#app')
