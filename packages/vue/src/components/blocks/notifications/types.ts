import type { Component } from "vue"

export type NotificationTone = "default" | "success" | "warning" | "info" | "destructive"
export interface NotificationItem {
  id: string | number
  title: string
  description?: string
  /** Already formatted, e.g. "5 menit lalu". */
  time: string
  read?: boolean
  icon?: Component
  tone?: NotificationTone
}
