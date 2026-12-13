import type { Theme } from 'vitepress'
import * as UI from '@unuy/vue'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import Demo from './Demo.vue'
import StorybookEmbed from './StorybookEmbed.vue'
import ColorScale from './tokens/ColorScale.vue'
import RadiusScale from './tokens/RadiusScale.vue'
import SemanticTokens from './tokens/SemanticTokens.vue'
import ThemePlayground from './tokens/ThemePlayground.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  // Wordmark: UNU emblem + "UNUY" + green "UI" badge.
  Layout: () => h(DefaultTheme.Layout, null, {
    'nav-bar-title-after': () => h('span', { class: 'unuy-wordmark-badge', 'aria-hidden': 'true' }, 'UI'),
  }),
  enhanceApp({ app }) {
    app.component('Demo', Demo)
    app.component('StorybookEmbed', StorybookEmbed)
    app.component('ColorScale', ColorScale)
    app.component('SemanticTokens', SemanticTokens)
    app.component('RadiusScale', RadiusScale)
    app.component('ThemePlayground', ThemePlayground)
    // Same names as the Nuxt module: <UiButton>, <UiDataTable>, …
    for (const [name, value] of Object.entries(UI)) {
      if (/^[A-Z]/.test(name) && value && typeof value === 'object' && ('setup' in value || 'render' in value || '__name' in value))
        app.component(`Ui${name}`, value as never)
    }
  },
} satisfies Theme
