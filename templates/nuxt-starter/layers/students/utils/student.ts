// Auto-imported everywhere: STUDENT_STATUS[s.status].label, PRODI.
import type { StudentStatus } from '../types/student.type'

export { PRODI } from '../schemas/student.schema'

export const STUDENT_STATUS: Record<StudentStatus, { label: string, variant: 'success' | 'warning' | 'info' }> = {
  active: { label: 'Aktif', variant: 'success' },
  leave: { label: 'Cuti', variant: 'warning' },
  graduated: { label: 'Lulus', variant: 'info' },
}
