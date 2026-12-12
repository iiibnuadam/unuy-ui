import type { Component } from "vue"

export interface LandingLink { label: string, href: string }
export interface LandingFeature { title: string, description: string, icon?: Component }
export interface LandingStat { value: string, label: string }
export interface LandingTestimonial { quote: string, name: string, role?: string, avatar?: string }
export interface LandingFaq { question: string, answer: string }
export interface LandingPlan {
  name: string
  price: string
  period?: string
  description?: string
  features: string[]
  cta: LandingLink
  highlighted?: boolean
}
export interface LandingFooterColumn { title: string, links: LandingLink[] }
