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
  /** Roles the user can switch to. With two or more, the menu shows "Ubah Role" (emits `changeRole`). */
  roles?: string[]
  /** Module (application) the user is in, e.g. "SIAKAD". Shows "Saat ini Anda sedang mengakses" and "Ubah Modul" (emits `changeModule`). */
  module?: string
}

/**
 * Link component used for navigation. Pass `NuxtLink` / `RouterLink`; default is a plain <a>.
 */
export type LinkComponent = Component | "a"

export function linkProps(link: LinkComponent, to?: string): Record<string, unknown> {
  return link === "a" ? { href: to } : { to }
}

function matches(to: string | undefined, path: string): to is string {
  return !!to && (path === to || (to !== "/" && path.startsWith(`${to}/`)))
}

/** The nav `to` that best matches `path`: the longest one, so `/dashboard` isn't active on `/dashboard/students`. */
export function activePath(nav: NavGroup[], path: string): string | undefined {
  let best: string | undefined
  const walk = (items: NavItem[]) => items.forEach((i) => {
    if (matches(i.to, path) && i.to.length > (best?.length ?? -1)) best = i.to
    if (i.children) walk(i.children)
  })
  nav.forEach(g => walk(g.items))
  return best
}

/** `active` is the result of `activePath`. */
export function isActive(item: NavItem, active: string | undefined): boolean {
  if (item.to && item.to === active) return true
  return !!item.children?.some(c => isActive(c, active))
}
