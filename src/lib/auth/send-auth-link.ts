import { createToken, TokenPurpose } from '@/lib/auth/tokens'
import { db } from '@/lib/db'
import { sendMail } from '@/lib/mail'

const FROM = 'myDMB <rejestracja@mydmb.pl>'

// Adres aplikacji nie może pochodzić z nagłówków żądania (dałoby się go podstawić)
const appUrl = () => {
  if (process.env.APP_URL) return process.env.APP_URL
  if (process.env.VERCEL_ENV === 'production') return 'https://www.mydmb.pl'
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`

  return 'http://localhost:3000'
}

const MESSAGES = {
  verify: {
    path: '/auth/verify',
    subject: 'Potwierdź adres e-mail w myDMB',
    text: 'Aby dokończyć rejestrację, potwierdź swój adres e-mail.',
    button: 'Potwierdź adres',
    validity: '24 godziny',
  },
  reset: {
    path: '/auth/new-password',
    subject: 'Ustaw hasło w myDMB',
    text: 'Aby ustawić nowe hasło, użyj poniższego linku.',
    button: 'Ustaw hasło',
    validity: 'godzinę',
  },
}

/** Wysyła link. Zwraca false, gdy e-mail nie wyszedł. */
export const sendAuthLink = async (purpose: TokenPurpose, email: string) => {
  const token = await createToken(purpose, email)

  // Poprzedni link poszedł przed chwilą i nadal działa
  if (!token) return true

  const { path, subject, text, button, validity } = MESSAGES[purpose]
  const url = `${appUrl()}${path}?${new URLSearchParams({ email, token })}`

  const response = await sendMail({
    from: FROM,
    to: email,
    subject,
    html: `<p>${text}</p><p><a href="${url.replace(/&/g, '&amp;')}">${button}</a></p><p>Link jest ważny przez ${validity}. Jeśli to nie Ty, zignoruj tę wiadomość.</p>`,
  })

  if (response.ok) return true

  console.error('Nie udało się wysłać e-maila', await response.text())
  // Bez tego blokada ponownej wysyłki obejmowałaby e-mail, który nie wyszedł
  await db.verificationToken.deleteMany({
    where: { identifier: `${purpose}:${email}` },
  })

  return false
}
