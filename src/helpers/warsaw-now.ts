/** Bieżący czas w Polsce jako 'YYYY-MM-DD HH:MM' (niezależnie od strefy serwera). */
export const warsawNow = (date = new Date()): string =>
  new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Warsaw',
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date)
