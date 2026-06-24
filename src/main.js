import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import tr from 'element-plus/es/locale/lang/tr'
import 'element-plus/dist/index.css'

// Our styles must load AFTER Element Plus so brand overrides win the cascade.
import './assets/main.css'

import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'
import revealText from './directives/revealText'
import tilt from './directives/tilt'
import parallax from './directives/parallax'

const app = createApp(App)

app.use(ElementPlus, { locale: tr })
app.use(router)
app.directive('reveal', reveal)
app.directive('reveal-text', revealText)
app.directive('tilt', tilt)
app.directive('parallax', parallax)
app.mount('#app')
