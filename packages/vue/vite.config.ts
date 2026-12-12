import { readdirSync, existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

const src = fileURLToPath(new URL('./src', import.meta.url))
const entries: Record<string, string> = { index: `${src}/index.ts`, nuxt: `${src}/nuxt/module.ts` }
for (const group of ['ui', 'blocks']) {
  const dir = `${src}/components/${group}`
  if (!existsSync(dir)) continue
  for (const name of readdirSync(dir)) {
    if (existsSync(`${dir}/${name}/index.ts`)) entries[`components/${group}/${name}/index`] = `${dir}/${name}/index.ts`
  }
}

const external = [...Object.keys(pkg.dependencies), ...Object.keys(pkg.peerDependencies), 'node:', '@nuxt/schema']
  .map(d => new RegExp(`^${d}(/.*)?$`))

export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { '@': src } },
  build: {
    target: 'es2022',
    minify: false,
    lib: { entry: entries, formats: ['es'] },
    rollupOptions: {
      external,
      output: { preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' },
    },
  },
})
