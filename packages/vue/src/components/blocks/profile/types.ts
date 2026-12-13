import type { Component } from "vue"

export interface ProfileBadge { label: string, variant?: "default" | "soft" | "secondary" | "outline" | "success" | "warning" | "info" | "destructive" }
export interface ProfileMeta { label: string, icon?: Component, href?: string }
export interface ProfileField { label: string, value?: string | number | null, /** Spans both columns. */ wide?: boolean }
