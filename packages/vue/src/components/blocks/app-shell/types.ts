import type { Component } from "vue"

export interface NavItem {
  title: string
  /** Route path. Items with `children` don't need one. */
  to?: string
  icon?: Component
  badge?: string | number
  children?: NavItem[]
}

export interface NavGroup {
  /** Group label, e.g. "MASTER DATA". Omit for an unlabeled group. */
  label?: string
  items: NavItem[]
}

export interface BreadcrumbEntry {
  title: string
  to?: string
}

export interface ShellUser {
  name: string
  email?: string
  avatar?: string
  /** e.g. current role, shown under the name. */
  role?: string
}

/**
 * Link component used for navigation. Pass `NuxtLink` / `RouterLink`; default is a plain <a>.
 */
export type LinkComponent = Component | "a"

export function linkProps(link: LinkComponent, to?: string): Record<string, unknown> {
  return link === "a" ? { href: to } : { to }
}

export function isActive(item: NavItem, path: string): boolean {
  if (item.to && (path === item.to || (item.to !== "/" && path.startsWith(`${item.to}/`)))) return true
  return !!item.children?.some(c => isActive(c, path))
}
