export type ScheduleTone = "default" | "success" | "warning" | "info" | "destructive"
export interface ScheduleEvent {
  id: string | number
  /** Index into `days` (0 = first column). */
  day: number
  /** "HH:MM", 24h. */
  start: string
  end: string
  title: string
  /** e.g. lecturer or class code. */
  subtitle?: string
  room?: string
  tone?: ScheduleTone
}
