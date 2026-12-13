import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { ExternalLink, Newspaper } from '@lucide/vue'

export default defineAppConfig({
  app: {
    name: 'Portal Berita',
    subtitle: 'Universitas Nahdlatul Ulama Yogyakarta',
    /** Where the login page goes after signing in. */
    home: '/admin/posts',
  },
  // Admin sidebar. Add a content type: a new layers/<type> (copy layers/posts) + an item here.
  nav: [
    { label: 'Konten', items: [{ title: 'Berita', to: '/admin/posts', icon: Newspaper }] },
    { label: 'Situs', items: [{ title: 'Lihat situs', to: '/', icon: ExternalLink }] },
  ] satisfies NavGroup[],
})
