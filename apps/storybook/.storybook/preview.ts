import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
import * as UI from '@unuy/vue'
import './style.css'

// Same tag names as the Nuxt module and the docs: <UiButton>, <UiDataTable>, …
setup((app) => {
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
