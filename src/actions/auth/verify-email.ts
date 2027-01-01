'use server'

import bcrypt from 'bcryptjs'

import { normalizeEmail } from '@/lib/auth/email'
import { consumeToken } from '@/lib/auth/tokens'
import { db } from '@/lib/db'

const INVALID = 'Link jest nieaktualny albo hasło się nie zgadza.'

// Hasło z rejestracji dowodzi, że klika osoba, która je ustawiła. Inaczej ktoś
// mógłby zarejestrować cudzy adres i czekać, aż właściciel kliknie w link.
export const verifyEmail = async (
  email: string,
  token: string,
  password: string
) => {
  const address = normalizeEmail(String(email))
  const user = await db.user.findUnique({ where: { email: address } })

  if (
    !user?.password ||
    !(await bcrypt.compare(String(password), user.password))
  ) {
    return { error: INVALID }
  }

  if (!(await consumeToken('verify', address, String(token)))) {
    return { error: INVALID }
  }

  await db.user.update({
    where: { id: user.id },
    data: { emailVerified: new Date() },
  })

  return { success: 'Adres potwierdzony. Możesz się zalogować.' }
}
