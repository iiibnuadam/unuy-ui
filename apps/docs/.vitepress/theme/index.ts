import type { Theme } from 'vitepress'
import * as UI from '@unuy/vue'
import DefaultTheme from 'vitepress/theme'
import Demo from './Demo.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Demo', Demo)
    // Same names as the Nuxt module: <UiButton>, <UiDataTable>, …
    for (const [name, value] of Object.entries(UI)) {
      if (/^[A-Z]/.test(name) && value && typeof value === 'object' && ('setup' in value || 'render' in value || '__name' in value))
        app.component(`Ui${name}`, value as never)
    }
  },
} satisfies Theme
