import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
import * as UI from '@unuy/vue'
import './style.css'

// Same tag names as the Nuxt module and the docs: <UiButton>, <UiDataTable>, …
setup((app) => {
  // Docs examples use VitePress's <ClientOnly>; Storybook renders client-side anyway.
  app.component('ClientOnly', { setup: (_, { slots }) => () => slots.default?.() })
  for (const [name, value] of Object.entries(UI)) {
    if (/^[A-Z]/.test(name) && value && typeof value === 'object' && ('setup' in value || 'render' in value || '__name' in value))
      app.component(`Ui${name}`, value as never)
  }
})

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true, sort: 'requiredFirst' },
  },
}

export default preview
