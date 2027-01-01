'use server'

import * as z from 'zod'
import bcrypt from 'bcryptjs'
import { AuthError } from 'next-auth'

import { LoginSchema } from '@/schemas'
import { signIn } from '@/auth'
import { DEFAULT_LOGIN_REDIRECT } from '@/routes'
import { normalizeEmail } from '@/lib/auth/email'
import { sendAuthLink } from '@/lib/auth/send-auth-link'
import { db } from '@/lib/db'

export const login = async (values: z.infer<typeof LoginSchema>) => {
  const validatedFields = LoginSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Popraw błędy w formularzu' }
  }

  const { email, password } = validatedFields.data

  const user = await db.user.findUnique({
    where: { email: normalizeEmail(email) },
  })

  // Komunikat o potwierdzeniu tylko dla kogoś, kto zna hasło
  if (
    user?.password &&
    !user.emailVerified &&
    (await bcrypt.compare(password, user.password))
  ) {
    const sent = await sendAuthLink('verify', user.email)

    return {
      error: sent
        ? 'Najpierw potwierdź adres e-mail. Wysłaliśmy link.'
        : 'Nie udało się wysłać linku potwierdzającego. Spróbuj później.',
    }
  }

  try {
    await signIn('credentials', {
      email,
      password,
      redirectTo: DEFAULT_LOGIN_REDIRECT,
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { error: 'Niepoprawny e-mail lub hasło' }
        default:
          return { error: 'Coś poszło nie tak. Spróbuj ponownie.' }
      }
    }

    throw error
  }
}
