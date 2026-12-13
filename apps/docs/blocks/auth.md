# Auth

`AuthLayout` (split, photo or centered) plus ready-made forms. The forms never call an API: they emit `submit`, and you call the API.

<Demo src="/preview/login" :height="600" />

```vue
<UiAuthLayout app-name="SIAKAD" tagline="Satu akun untuk seluruh layanan akademik.">
  <UiLoginForm :loading="loading" :error="error" forgot-href="/forgot-password" sso-label="Masuk dengan SSO UNU" @submit="login" @sso="loginSso" />
</UiAuthLayout>
```

## Campus photo + role picker

The `photo` variant (SIAKAD style): the campus building photo on the left; welcome text (slot `intro`), the form and a copyright footer (slot `footer`) on the right. The Nuxt and Vue starters already use it, with the photo `public/img/unu-building.jpg`. `RoleSelector` is for accounts with several roles; the sign-in button turns on once one is picked.

<Demo src="/preview/login-photo" :height="600" />

```vue
<UiAuthLayout variant="photo" app-name="SIAKAD" image="/img/unu-building.jpg" image-alt="Gedung Universitas Nahdlatul Ulama Yogyakarta">
  <template #intro>
    <p class="text-muted-foreground">Selamat Datang</p>
    <h1 class="text-2xl font-semibold tracking-tight">Sistem Informasi Akademik UNU Yogyakarta</h1>
  </template>
  <UiRoleSelector v-model="role" :roles="['Superadmin', 'Admin Universitas', 'Dosen']" @submit="enter" />
  <template #footer>Copyright © 2026 SIAKAD UNU Yogyakarta</template>
</UiAuthLayout>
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
