import { z } from 'zod'

const body = z.object({
  name: z.string().min(2, 'Nama terlalu pendek'),
  email: z.string().email('Email tidak valid'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
})

// POST /api/contact — validates, then logs.
// ponytail: send it somewhere real (email via nodemailer/Resend, a DB row, a Google Sheet) before going live.
export default defineEventHandler(async (event) => {
  const msg = await readValidatedBody(event, body.parse)
  console.info('[contact]', msg.email, msg.message.slice(0, 80))
  return { ok: true }
})
