'use server'

import * as z from 'zod'
import bcrypt from 'bcryptjs'

import { RegisterSchema } from '@/schemas'
import { normalizeEmail } from '@/lib/auth/email'
import { sendAuthLink } from '@/lib/auth/send-auth-link'
import { db } from '@/lib/db'

export const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validatedFields = RegisterSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Popraw błędy w formularzu' }
  }

  const { password, name } = validatedFields.data
  const email = normalizeEmail(validatedFields.data.email)
  const hashedPassword = await bcrypt.hash(password, 10)

  const existingUser = await db.user.findUnique({
    where: { email },
    include: { accounts: true },
  })

  // Niedokończoną rejestrację można powtórzyć; innych kont nie ruszamy
  if (
    existingUser &&
    (existingUser.emailVerified || existingUser.accounts.length > 0)
  ) {
    return {
      error:
        'Konto z tym adresem już istnieje. Zaloguj się albo użyj „Ustaw lub zresetuj hasło”.',
    }
  }

  await db.user.upsert({
    where: { email },
    create: { email, password: hashedPassword, name },
    update: { password: hashedPassword, name },
  })

  if (!(await sendAuthLink('verify', email))) {
    return { error: 'Nie udało się wysłać e-maila. Spróbuj ponownie.' }
  }

  return { success: 'Wysłaliśmy link potwierdzający. Sprawdź skrzynkę.' }
}
