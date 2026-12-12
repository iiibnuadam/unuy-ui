import { postcssIsolateStyles } from 'vitepress'

// Keep VitePress doc styles (tables, lists, links) out of `.vp-raw` demos.
export default {
  plugins: [postcssIsolateStyles({ includeFiles: [/vp-doc\.css/] })],
}
