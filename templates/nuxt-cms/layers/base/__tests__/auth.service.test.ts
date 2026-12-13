import { describe, expect, it } from 'vitest'
import { authService } from '../services/auth.service'

describe('authService.login', () => {
  it('returns a token for the demo password', async () => {
    const res = await authService.login({ email: 'admin@unu-jogja.ac.id', password: 'unu' })
    expect(res.token).toBeTruthy()
    expect(res.user.email).toBe('admin@unu-jogja.ac.id')
  })

  it('rejects a wrong password with 401', async () => {
    await expect(authService.login({ email: 'admin@unu-jogja.ac.id', password: 'x' })).rejects.toMatchObject({ statusCode: 401 })
  })
})
