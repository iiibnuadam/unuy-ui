---
layout: false
---

<script setup>
import Shell from '../examples/_Shell.vue'
import Page from '../examples/DashboardPage.vue'
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/dashboard" :breadcrumbs="[{ title: 'Akademik' }, { title: 'Dashboard' }]"><Page /></Shell>
</div>
