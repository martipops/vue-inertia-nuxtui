import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

// Bare-bones Inertia "backend", implemented as a Vite dev middleware so this
// sandbox doesn't need a separate server process (Laravel/Adonis/etc).
// It only understands the two routes below and speaks just enough of the
// Inertia protocol (https://inertiajs.com/the-protocol) to demonstrate the bug.
function inertiaDevServer() {
  const pages = {
    '/': {
      component: 'Home',
      props: { message: 'This is the Home page.' }
    },
    '/about': {
      component: 'About',
      props: { message: 'This is the About page.' }
    }
  }

  return {
    name: 'inertia-dev-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || '/').split('?')[0]
        const page = pages[url]

        if (!page) return next()

        const pageObject = {
          component: page.component,
          props: page.props,
          url,
          version: null
        }

        if (req.headers['x-inertia']) {
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.setHeader('X-Inertia', 'true')
          res.setHeader('Vary', 'X-Inertia')
          res.end(JSON.stringify(pageObject))
          return
        }

        const encodedPage = JSON.stringify(pageObject).replace(/"/g, '&quot;')

        let html = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>nuxt/ui#6695 repro</title>
  </head>
  <body>
    <div id="app" class="isolate" data-page="${encodedPage}"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>`

        html = await server.transformIndexHtml(url, html, req.originalUrl)

        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html')
        res.end(html)
      })
    }
  }
}

export default defineConfig({
  plugins: [
    vue(),
    ui({ router: 'inertia' }),
    inertiaDevServer()
  ]
})
