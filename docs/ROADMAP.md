# Roadmap

## Sudah (0.1.0)
- Paket npm `@unuy/tokens` + `@unuy/vue` (komponen, blocks, Nuxt module), Nuxt 4.
- 70+ komponen shadcn-vue dengan aturan UNU + komponen komposit + blocks.
- Starter Nuxt 4 & Vue + Vite, `AGENTS.md`, docs VitePress, `llms.txt`.
- Skill `unuy-ui` + MCP server `@unuy/mcp` (API komponen hasil ekstraksi source, token, template halaman, dan `validate_code`).

## Sebelum rilis pertama
- [ ] Buat organisasi npm `@unuy` (atau ganti scope) dan secret `NPM_TOKEN` di GitHub.
- [ ] Ganti `iiibnuadam` di README/docs/AGENTS.md dengan nama org/user GitHub.
- [ ] Aktifkan GitHub Pages (Settings → Pages → Source: GitHub Actions).
- [ ] Review visual semua komponen di docs (light & dark) bersama tim desain.

## Berikutnya
- Migrasi siakad-fe dan oba-fe (lihat docs → Migrasi).
- Domain sendiri untuk docs: set `DOCS_BASE=/` dan `DOCS_URL` di workflow.
- Halaman docs untuk komponen dasar yang paling sering dipakai (Select, Dialog, Sheet, Tabs) dengan contoh UNU.
- Komponen tambahan bila muncul berulang di aplikasi: `ActivePeriodBanner`, role switcher di navbar, notifikasi.

## React (nanti)
Yang sudah disiapkan sekarang:
- Token di paket terpisah (`@unuy/tokens`) — langsung dipakai ulang.
- Docs ditulis per konsep (props, aturan desain), bukan per framework.
- Nama komponen & props mengikuti shadcn — shadcn/ui (React) memakai nama yang sama.

Rencana: `packages/react` (`@unuy/react`) dari shadcn/ui + Radix dengan nama & props yang sama, contoh React di docs berdampingan dengan Vue, dan `templates/next-starter`.
