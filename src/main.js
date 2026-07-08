import './assets/css/main.css'

import { createApp, h } from 'vue'
import { createInertiaApp } from '@inertiajs/vue3'
import ui from '@nuxt/ui/vue-plugin'
import Layout from './Layout.vue'

// Mirrors @adonisjs/inertia/helpers' resolvePageComponent: stamp the
// persistent layout onto the page component the same way the real app does,
// instead of each page manually wrapping itself in <Layout>.
createInertiaApp({
  resolve: async (name) => {
    const pages = import.meta.glob('./Pages/**/*.vue')
    const page = await pages[`./Pages/${name}.vue`]()
    if (!page.default.layout) page.default.layout = Layout
    return page
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .use(ui)
      .mount(el)
  }
})
