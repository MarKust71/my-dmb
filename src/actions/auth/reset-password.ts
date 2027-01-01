'use server'

import bcrypt from 'bcryptjs'

import { NewPasswordSchema, ResetSchema } from '@/schemas'
import { normalizeEmail } from '@/lib/auth/email'
import { claimEmail } from '@/lib/auth/linking'
import { sendAuthLink } from '@/lib/auth/send-auth-link'
import { consumeToken } from '@/lib/auth/tokens'
import { db } from '@/lib/db'

export const requestPasswordReset = async (email: string) => {
  const parsed = ResetSchema.safeParse({ email })

  if (!parsed.success) return { error: 'Podaj poprawny adres e-mail' }

  const address = normalizeEmail(parsed.data.email)
  const user = await db.user.findUnique({ where: { email: address } })

  if (user) await sendAuthLink('reset', address)

  // Ta sama odpowiedź zawsze: nie zdradzamy, kto ma konto
  return {
    success:
      'Jeśli konto istnieje, wysłaliśmy na nie link do ustawienia hasła.',
  }
}

export const setNewPassword = async (
  email: string,
  token: string,
  password: string
) => {
  const parsed = NewPasswordSchema.safeParse({ password })

  if (!parsed.success) return { error: parsed.error.issues[0].message }

  const address = normalizeEmail(String(email))

  if (!(await consumeToken('reset', address, String(token)))) {
    return { error: 'Link jest nieaktualny. Poproś o nowy.' }
  }

  const user = await db.user.findUnique({ where: { email: address } })

  if (!user) return { error: 'Link jest nieaktualny. Poproś o nowy.' }

  // Kliknięcie w link potwierdza adres
  if (!user.emailVerified) await claimEmail(user.id)

  await db.user.update({
    where: { id: user.id },
    data: { password: await bcrypt.hash(parsed.data.password, 10) },
  })

  return { success: 'Hasło ustawione. Możesz się zalogować.' }
}
