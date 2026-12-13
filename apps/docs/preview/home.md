---
layout: false
---

<script setup>
import { ref } from 'vue'
import Shell from '../examples/_Shell.vue'
import Page from '../examples/HomePage.vue'
import { notifications } from '../examples/notifications'

const items = ref(notifications.map(n => ({ ...n })))
const read = id => items.value.forEach(n => { if (id === undefined || n.id === id) n.read = true })
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/dashboard" :breadcrumbs="[{ title: 'Beranda' }]"><template #actions><UiNotificationBell :items="items" @select="read($event.id)" @mark-all-read="read()" /></template><Page :notifications="items" @read="read" /></Shell>
</div>
