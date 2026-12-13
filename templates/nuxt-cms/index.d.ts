declare module '#app' {
  interface PageMeta {
    /** Static breadcrumbs for the dashboard layout. */
    breadcrumbs?: Breadcrumb[]
    /** Skip the auth middleware (login, landing page). */
    public?: boolean
  }
}
export {}
