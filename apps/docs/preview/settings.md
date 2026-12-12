---
layout: false
---

<script setup>
import Shell from '../examples/_Shell.vue'
import Page from '../examples/SettingsPage.vue'
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/settings" context="Fakultas Ekonomi" :breadcrumbs="[{ title: 'Website Builder' }, { title: 'Pengaturan Website' }]"><Page /></Shell>
</div>
