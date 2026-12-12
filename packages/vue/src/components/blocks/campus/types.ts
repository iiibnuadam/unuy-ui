import type { Component } from "vue"

export interface CampusLink { label: string, href: string }
export interface CampusTile { title: string, description: string, icon?: Component }
export interface CampusChecklistItem { title: string, description?: string }
export interface CampusProgram {
  title: string
  /** Corner ribbon, e.g. "Gratis 100%". */
  badge?: string
  /** Small chip under the title. */
  subtitle?: string
  benefits: string[]
  /** Shown in a cream box at the bottom. */
  requirements?: string[]
  href?: string
}
export interface CampusQuote {
  quote: string
  name: string
  /** e.g. "Software Engineer di Gojek" */
  role?: string
  /** Pill above the name, e.g. study program. */
  tag?: string
  avatar?: string
}
export interface CampusImage { src: string, alt?: string, caption?: string }
export interface CampusSocial { label: string, href: string, icon: Component }
export interface CampusContact { icon: Component, text: string, href?: string }
export interface CampusFooterColumn { title: string, links: CampusLink[] }
