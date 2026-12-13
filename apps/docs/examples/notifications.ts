import type { NotificationItem } from '@unuy/vue/blocks/notifications'
import { CalendarClock, CircleAlert, CircleCheck, CreditCard, Megaphone } from '@lucide/vue'

export const notifications: NotificationItem[] = [
  { id: 1, title: 'Tagihan UKT semester 1 terbit', description: 'Bayar sebelum 30 Agustus 2026 melalui virtual account BSI.', time: '5 menit lalu', icon: CreditCard, tone: 'warning' },
  { id: 2, title: 'Biodata terverifikasi', description: 'Data diri Anda sudah dicek oleh BAAK.', time: '1 jam lalu', icon: CircleCheck, tone: 'success' },
  { id: 3, title: 'Jadwal PKKMB', description: 'Wajib hadir 1–3 September di Kampus Terpadu.', time: 'Kemarin', icon: CalendarClock, tone: 'info', read: true },
  { id: 4, title: 'Pas foto ditolak', description: 'Latar belakang harus merah. Unggah ulang.', time: '2 hari lalu', icon: CircleAlert, tone: 'destructive' },
  { id: 5, title: 'Pengumuman rektor', description: 'Libur Maulid Nabi 16 September.', time: '3 hari lalu', icon: Megaphone, read: true },
]
