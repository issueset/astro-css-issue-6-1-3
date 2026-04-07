import { defineConfig } from 'astro/config'
import unocss from 'unocss/astro'

// https://astro.build/config
export default defineConfig({
  server: {
    port: 3614,
  },

  integrations: [ unocss({ injectReset: true })],
})
