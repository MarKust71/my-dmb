import Credentials from 'next-auth/providers/credentials'
import Google from 'next-auth/providers/google'
import GitHub from 'next-auth/providers/github'
import Facebook from 'next-auth/providers/facebook'
import type { NextAuthConfig } from 'next-auth'
import bcrypt from 'bcryptjs'

import { getUserByEmail } from '@/data/auth/user'
import { LoginSchema } from '@/schemas'
import { normalizeEmail } from '@/lib/auth/email'

export default {
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      // GitHub dokleja "iss" do adresu powrotnego; bez tej wartości Auth.js go odrzuca
      issuer: 'https://github.com/login/oauth',
      allowDangerousEmailAccountLinking: true,
      profile: (profile) => ({
        id: profile.id.toString(),
        name: profile.name ?? profile.login,
        email: profile.email && normalizeEmail(profile.email),
        image: profile.avatar_url,
      }),
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      // Bezpieczne tylko razem ze sprawdzeniem w callbacku signIn (auth.ts)
      allowDangerousEmailAccountLinking: true,
      profile: (profile) => ({
        id: profile.sub,
        name: profile.name,
        email: normalizeEmail(profile.email),
        image: profile.picture,
      }),
    }),
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),
    Credentials({
      async authorize(credentials) {
        const validatedFields = LoginSchema.safeParse(credentials)
        if (validatedFields.success) {
          const { email, password } = validatedFields.data
          const user = await getUserByEmail(normalizeEmail(email))

          // Hasło działa dopiero po potwierdzeniu adresu
          if (!user || !user.password || !user.emailVerified) return null

          const passwordsMatch = await bcrypt.compare(password, user.password)

          if (passwordsMatch) {
            return user
          }
        }

        return null
      },
    }),
  ],
  trustHost: true,
  pages: {
    signIn: '/auth/login',
    error: '/auth/login',
  },
} satisfies NextAuthConfig
