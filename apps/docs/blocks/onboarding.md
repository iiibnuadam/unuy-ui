# Onboarding

A first-steps checklist ("complete your data", "pay tuition", "fill in course registration") with progress. The next step is highlighted and its button becomes the primary one.

<Demo src="/preview/home" :height="760" />

```vue
<UiOnboardingChecklist
  title="Langkah mahasiswa baru"
  :steps="[
    { id: 'biodata', title: 'Lengkapi biodata', done: true },
    { id: 'foto', title: 'Unggah pas foto', description: 'Latar merah, maks. 1 MB.', action: 'Unggah' },
    { id: 'ukt', title: 'Bayar UKT', action: 'Bayar' },
  ]"
  dismissible
  @action="go($event.id)"
/>
```

| Prop / event | Description |
|---|---|
| `steps` | `{ id, title, description?, done?, action? }[]`. `action` = button label for a step not done yet |
| `title`, `description` | card title (default "Mulai di sini") |
| `dismissible` | a close button that emits `@dismiss` |
| `@action(step)` | a step button was clicked |
| slot `footer` | a note under the list |
