# Auth

`AuthLayout` (split, photo or centered) plus ready-made forms. The forms never call an API: they emit `submit`, and you call the API.

<Demo src="/preview/login" :height="600" />

```vue
<UiAuthLayout app-name="SIAKAD" tagline="Satu akun untuk seluruh layanan akademik.">
  <UiLoginForm :loading="loading" :error="error" forgot-href="/forgot-password" sso-label="Masuk dengan SSO UNU" @submit="login" @sso="loginSso" />
</UiAuthLayout>
```

## Campus photo + email / Google

The `photo` variant (SIAKAD style): the campus building photo on the left; welcome text (slot `intro`), the form in a card and a copyright footer (slot `footer`) on the right. The Nuxt and Vue starters already use it, with the photo `public/img/unu-building.jpg`. Signing in here opens the module picker below.

<Demo src="/preview/login-photo" :height="600" />

```vue
<UiAuthLayout variant="photo" app-name="SIAKAD" image="/img/unu-building.jpg" image-alt="Gedung Universitas Nahdlatul Ulama Yogyakarta">
  <template #intro>
    <p class="text-muted-foreground">Selamat Datang</p>
    <h1 class="text-2xl font-semibold tracking-tight">Sistem Informasi Akademik UNU Yogyakarta</h1>
  </template>
  <UiLoginForm description="" sso-label="Masuk dengan Google" @submit="login" @sso="loginGoogle" />
  <template #footer>Copyright © 2026 SIAKAD UNU Yogyakarta</template>
</UiAuthLayout>
```

## Module + role picker

After SSO sign-in, an account that can open several modules picks one, then a role in it (SIAKAD). The roles of the chosen module appear on the right; "Masuk ke Modul" turns on once a role is picked. Put it on its own page (`app/pages/pilih-modul.vue`) on a `bg-muted/60` background.

<Demo src="/preview/module-picker" :height="720" />

```vue
<UiModuleRolePicker
  v-model:module="moduleId"
  v-model:role="role"
  :modules="[
    { id: 'siakad', name: 'SIAKAD', code: 'SKD', roles: [{ value: 'dosen', label: 'Dosen' }, { value: 'prodi', label: 'Prodi', description: 'Admin tingkat program studi' }] },
    { id: 'audit', name: 'Audit Log', code: 'ALG', roles: [{ value: 'auditor', label: 'Auditor' }] },
  ]"
  user-name="Ahmad Fauzi"
  user-email="ahmad.fauzi@unu-jogja.ac.id"
  @back="logout"
  @submit="({ module, role }) => enter(module.id, role.value)"
/>
```

## Components

| Component | Main props | Emits |
|---|---|---|
| `AuthLayout` | `variant: 'split' \| 'photo' \| 'centered'`, `appName`, `appSubtitle`, `logoSrc`, `image`, `imageAlt`, `tagline` | — (slot default, `aside`, `intro`, `footer`) |
| `LoginForm` | `loading`, `error`, `title`, `description`, `ssoLabel`, `forgotHref`, `identifierLabel` | `submit({ email, password, remember })`, `sso` |
| `ForgotPasswordForm` | `loading`, `sent`, `error`, `backHref` | `submit(email)` |
| `ResetPasswordForm` | `loading`, `error`, `minLength` | `submit(password)` |
| `OtpForm` | `length`, `destination`, `loading`, `error` | `submit(code)`, `resend` |
| `ModuleSelector` | `modules: { id, name, description?, icon?, meta? }[]` | `select(module)` |
| `ModuleRolePicker` | `modules: { id, name, code?, icon?, roles: { value, label, description? }[] }[]`, `v-model:module`, `v-model:role`, `title`, `userName`, `userEmail`, `logoSrc`, `loading`, `hideBack`, `labels` | `submit({ module, role })`, `back` |
| `RoleSelector` | `roles: (string \| { value, label })[]`, `v-model`, `submitLabel`, `loading` | `submit(value)` |
| `AuthHeading` | `title`, `description` | — |

<script setup>
import { GraduationCap, ClipboardCheck } from '@lucide/vue'
</script>

<Demo>
  <div class="grid w-full gap-8 md:grid-cols-2">
    <UiForgotPasswordForm back-href="#" />
    <UiOtpForm destination="a***@unu-jogja.ac.id" />
    <UiResetPasswordForm />
    <UiModuleSelector :modules="[{ id: 'siakad', name: 'SIAKAD', description: 'Sistem Informasi Akademik', icon: GraduationCap, meta: 'Admin, Kaprodi' }, { id: 'oba', name: 'OBA', description: 'Outcome Based Assessment', icon: ClipboardCheck, meta: 'Dosen' }]" />
  </div>
</Demo>
