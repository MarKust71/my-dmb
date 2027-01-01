import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'

import authConfig from './auth.config'
import { prisma } from './prisma'
import { allowOAuthSignIn, TRUSTED_PROVIDERS } from './lib/auth/linking'
import { db } from './lib/db'

export const { auth, handlers, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },
  ...authConfig,
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!account || account.provider === 'credentials') return true

      return allowOAuthSignIn(account, user.email, profile)
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub

      return session
    },
  },
  events: {
    // Adres potwierdzony przez dostawcę (sprawdzony wyżej w signIn)
    async linkAccount({ user, account }) {
      if (!TRUSTED_PROVIDERS.includes(account.provider)) return

      await db.user.updateMany({
        where: { id: user.id, emailVerified: null },
        data: { emailVerified: new Date() },
      })
    },
  },
})
