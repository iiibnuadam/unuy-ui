/** Illustrations in the UNU line style (green outline, soft blob; status colors for success / error / warning). */
export const illustrationNames = [
  "empty", // no data yet (tables, lists)
  "search", // search / filter found nothing
  "documents", // pick a filter first, no document yet, import
  "tasks", // nothing to do, please wait
  "locked", // feature locked / no access
  "success", // done, saved
  "error", // failed
  "warning", // careful, check first
  "danger", // dangerous / blocked action
  "document-warning", // document has problems
  "document-parse", // document being read / AI parsing
  "connection-error", // sign-in or network failed
] as const

export type IllustrationName = typeof illustrationNames[number]
