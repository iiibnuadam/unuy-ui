import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/vue3-vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))
const src = r('../../../packages/vue/src')

export default {
  stories: ['../src/**/*.stories.ts'],
  framework: { name: '@storybook/vue3-vite', options: { docgen: 'vue-component-meta' } },
  core: { disableTelemetry: true },
  async viteFinal(config) {
    const names = (config.plugins ?? []).flat(Infinity as 1).map(p => (p as { name?: string })?.name)
    config.plugins = [...(config.plugins ?? []), ...(names.includes('vite:vue') ? [] : [vue()]), tailwindcss()]
    config.resolve ??= {}
    // Library source instead of dist: live edits + prop types for the Controls panel.
    config.resolve.alias = [
      { find: /^@unuy\/vue$/, replacement: `${src}/index.ts` },
      { find: /^@unuy\/vue\/style\.css$/, replacement: r('../../../packages/vue/style.css') },
      { find: /^@unuy\/vue\/blocks\/(.*)$/, replacement: `${src}/components/blocks/$1/index.ts` },
      { find: /^@unuy\/vue\/(.*)$/, replacement: `${src}/components/ui/$1/index.ts` },
      { find: /^@\//, replacement: `${src}/` },
      { find: /^@docs\//, replacement: r('../../docs/') },
    ]
    return config
  },
} satisfies StorybookConfig
