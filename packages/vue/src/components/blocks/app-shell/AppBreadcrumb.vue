<script setup lang="ts">
import type { BreadcrumbEntry, LinkComponent } from "./types"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { linkProps } from "./types"

withDefaults(defineProps<{
  items: BreadcrumbEntry[]
  link?: LinkComponent
  /** `slash` (Akademik / Mahasiswa) or `chevron` (Dashboard › Mahasiswa). */
  separator?: "slash" | "chevron"
}>(), { link: "a", separator: "slash" })
</script>

<template>
  <Breadcrumb>
    <BreadcrumbList>
      <template v-for="(item, i) in items" :key="item.title">
        <BreadcrumbItem>
          <BreadcrumbPage v-if="i === items.length - 1">{{ item.title }}</BreadcrumbPage>
          <span v-else-if="!item.to">{{ item.title }}</span>
          <BreadcrumbLink v-else as-child>
            <component :is="link" v-bind="linkProps(link, item.to)">{{ item.title }}</component>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator v-if="i < items.length - 1">
          <template v-if="separator === 'slash'">/</template>
        </BreadcrumbSeparator>
      </template>
    </BreadcrumbList>
  </Breadcrumb>
</template>
