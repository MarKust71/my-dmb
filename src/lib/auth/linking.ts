import type { Account, Profile } from 'next-auth'

import { normalizeEmail } from '@/lib/auth/email'
import { db } from '@/lib/db'

// Dostawcy, którzy potwierdzają adres: łączymy ich konta po e-mailu
export const TRUSTED_PROVIDERS = ['google', 'github']

const isEmailVerified = async (
  account: Account,
  email: string,
  profile?: Profile
) => {
  if (account.provider === 'google') {
    return (
      profile?.email_verified === true &&
      normalizeEmail(String(profile.email)) === email
    )
  }

  // Auth.js może wziąć z GitHuba adres niepotwierdzony, więc sprawdzamy sami
  const response = await fetch('https://api.github.com/user/emails', {
    headers: {
      Authorization: `Bearer ${account.access_token}`,
      'User-Agent': 'my-dmb',
    },
  })

  if (!response.ok) return false

  const emails: { email: string; verified: boolean }[] = await response.json()

  return emails.some(
    (item) => item.verified && normalizeEmail(item.email) === email
  )
}

/**
 * Właściciel właśnie udowodnił, że adres należy do niego. Wszystko, co dodano
 * do tego konta bez potwierdzenia adresu, mogło pochodzić od kogoś innego.
 */
export const claimEmail = async (userId: string) => {
  await db.$transaction([
    db.account.deleteMany({
      where: { userId, provider: { notIn: TRUSTED_PROVIDERS } },
    }),
    db.user.update({
      where: { id: userId },
      data: { password: null, emailVerified: new Date() },
    }),
  ])
}

/** Decyduje, czy logowanie przez zewnętrznego dostawcę może się udać. */
export const allowOAuthSignIn = async (
  account: Account,
  email: string | null | undefined,
  profile?: Profile
) => {
  if (!TRUSTED_PROVIDERS.includes(account.provider)) return true

  const linked = await db.account.findUnique({
    where: {
      provider_providerAccountId: {
        provider: account.provider,
        providerAccountId: account.providerAccountId,
      },
    },
  })

  if (linked) return true
  if (!email) return false

  const address = normalizeEmail(email)

  if (!(await isEmailVerified(account, address, profile))) return false

  const user = await db.user.findUnique({ where: { email: address } })

  if (user && !user.emailVerified) await claimEmail(user.id)

  return true
}
