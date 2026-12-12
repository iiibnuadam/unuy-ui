# Changelog

## 0.1.0 — unreleased

First release of UNUY UI as an npm package (replaces the `unu-design-system` Nuxt layer).

- `@unuy/tokens`: Tailwind v4 theme — UNU green as `primary`, `success`/`warning`/`info`, `unu-*` scale, gold accents, dark mode.
- `@unuy/vue`: all shadcn-vue components (reka-ui) tuned to UNU rules; `Button` `loading` + `success`; status variants on `Badge`/`Alert`; pill active state in `Sidebar`; scrollable `Dialog`.
- New components: `DataTable`, `DynamicForm`, `ConfirmDialogProvider` + `useConfirm`, `DatePicker`, `FileUpload`, `RichTextEditor`, `MultiSelect`, `SearchInput`, `EmptyState`, `PageHeader`, `RowActions`, `StatCard`, `HeaderDetail`, `CommandPalette`, `ChatWidget`, `AppLogo`, `Blockquote`, `AvatarGroup`, `DesktopDevice`/`MobileDevice`.
- Blocks: `AppShell`, auth (`AuthLayout`, `LoginForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `OtpForm`, `ModuleSelector`), landing sections, `ErrorPage`.
- Nuxt module `@unuy/vue/nuxt` (auto-import with `Ui` prefix, optional component allow-list).
- Starters: Nuxt 4 and Vue + Vite. Docs site with templates, `llms.txt` and `llms-full.txt`.
