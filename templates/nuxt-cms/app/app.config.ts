import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { ExternalLink, Newspaper } from '@lucide/vue'

export default defineAppConfig({
  app: {
    name: 'Portal Berita',
    subtitle: 'Universitas Nahdlatul Ulama Yogyakarta',
  },
  // Admin sidebar. Add a content type: pages/admin/<type>/ + an item here.
  nav: [
    { label: 'Konten', items: [{ title: 'Berita', to: '/admin/posts', icon: Newspaper }] },
    { label: 'Situs', items: [{ title: 'Lihat situs', to: '/', icon: ExternalLink }] },
  ] satisfies NavGroup[],
})
