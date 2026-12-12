import type { NuxtModule } from '@nuxt/schema'
import { addComponent, addImports, defineNuxtModule } from '@nuxt/kit'
import manifest from '../manifest.json'

export interface ModuleOptions {
  /** Component prefix. `Ui` → `<UiButton>`. Default: `Ui`. */
  prefix: string
  /**
   * Which components to register. `true` = all (default).
   * Pass folder names to register only some: `['button', 'dialog', 'data-table']`.
   */
  components: true | string[]
  /** Add `@unuy/vue/style.css` to the app. Turn off if you import it from your own Tailwind CSS file (recommended). */
  css: boolean
}

const module: NuxtModule<ModuleOptions> = defineNuxtModule<ModuleOptions>({
  meta: { name: '@unuy/vue', configKey: 'unu' },
  defaults: { prefix: 'Ui', components: true, css: false },
  setup(options, nuxt) {
    const wanted = options.components === true ? null : new Set(options.components)
    for (const entry of manifest) {
      if (wanted && !wanted.has(entry.name)) continue
      const filePath = `@unuy/vue/${entry.path}`
      for (const name of entry.components) {
        addComponent({ name: `${options.prefix}${name}`, export: name, filePath, mode: 'all' })
      }
      for (const name of entry.composables) addImports({ name, from: filePath })
    }
    if (options.css) nuxt.options.css.push('@unuy/vue/style.css')
    nuxt.options.build.transpile.push('@unuy/vue')
  },
})

export default module
