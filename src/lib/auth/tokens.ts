import { createHash, randomBytes } from 'node:crypto'

import { db } from '@/lib/db'

// Jednorazowe linki z e-maili. W bazie leży tylko skrót tokenu.
const TTL = { verify: 24 * 60 * 60 * 1000, reset: 60 * 60 * 1000 }
const COOLDOWN = 60 * 1000

export type TokenPurpose = keyof typeof TTL

const hash = (token: string) => createHash('sha256').update(token).digest('hex')

/** Zwraca nowy token albo null, gdy poprzedni wysłano przed chwilą. */
export const createToken = async (purpose: TokenPurpose, email: string) => {
  const identifier = `${purpose}:${email}`
  const recent = await db.verificationToken.findFirst({
    where: {
      identifier,
      expires: { gt: new Date(Date.now() + TTL[purpose] - COOLDOWN) },
    },
  })

  if (recent) return null

  const token = randomBytes(32).toString('hex')

  // Ważny jest tylko najnowszy link
  await db.verificationToken.deleteMany({ where: { identifier } })
  await db.verificationToken.create({
    data: {
      identifier,
      token: hash(token),
      expires: new Date(Date.now() + TTL[purpose]),
    },
  })

  return token
}

/** Zużywa token. Zwraca false, gdy jest błędny, wygasły albo już użyty. */
export const consumeToken = async (
  purpose: TokenPurpose,
  email: string,
  token: string
) => {
  const { count } = await db.verificationToken.deleteMany({
    where: {
      identifier: `${purpose}:${email}`,
      token: hash(token),
      expires: { gt: new Date() },
    },
  })

  return count === 1
}
