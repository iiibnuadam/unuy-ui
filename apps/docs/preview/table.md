---
layout: false
---

<script setup>
import Shell from '../examples/_Shell.vue'
import Page from '../examples/TablePage.vue'
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/students" separator="chevron" :breadcrumbs="[{ title: 'Dashboard', to: '#' }, { title: 'Status Semester' }]"><Page /></Shell>
</div>
