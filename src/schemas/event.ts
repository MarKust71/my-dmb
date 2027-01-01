import * as z from 'zod'

export const EVENT_TYPES = {
  DIAMOND_EVENT: 'Diamond Event',
  POWER_CAMPUS: 'PowerCampus',
  START_UP: 'Start-Up',
  LEADER_CLUB: 'Leader Club',
  OTHER: 'Inne',
} as const

export type EventTypeKey = keyof typeof EVENT_TYPES

// Musi być zgodne z images.remotePatterns w next.config.js — inny host wywróciłby stronę główną
const IMAGE_HOSTS = ['firebasestorage.googleapis.com', 'images.unsplash.com']

const isAllowedImage = (value: string) => {
  try {
    const url = new URL(value)

    return url.protocol === 'https:' && IMAGE_HOSTS.includes(url.hostname)
  } catch {
    return false
  }
}

// Ścieżka w aplikacji albo adres https (bez np. "javascript:")
export const link = z
  .string()
  .trim()
  .regex(/^($|\/(?!\/)|https:\/\/)/, 'Podaj ścieżkę od "/" albo adres https://')

// '24:00' jest dozwolone jako koniec dnia
export const time = z
  .string()
  .regex(/^(([01]\d|2[0-3]):[0-5]\d|24:00)$/, 'Godzina w formacie GG:MM')

export const image = z
  .string()
  .trim()
  .refine(
    (value) => value === '' || isAllowedImage(value),
    `Adres https z: ${IMAGE_HOSTS.join(', ')}`
  )

export const EventSchema = z
  .object({
    type: z.enum(Object.keys(EVENT_TYPES) as [EventTypeKey, ...EventTypeKey[]]),
    title: z.string().trim().min(1, 'Podaj tytuł'),
    dateStart: z.iso.date('Podaj datę'),
    dateEnd: z.union([z.literal(''), z.iso.date('Niepoprawna data')]),
    timeStart: time,
    timeEnd: time,
    location: z.string().trim(),
    image,
    href: link,
    agendaHref: link,
  })
  .refine((data) => !data.dateEnd || data.dateEnd >= data.dateStart, {
    path: ['dateEnd'],
    message: 'Koniec nie może być przed początkiem',
  })
  .refine(
    (data) =>
      (data.dateEnd && data.dateEnd !== data.dateStart) ||
      data.timeEnd > data.timeStart,
    { path: ['timeEnd'], message: 'Koniec musi być po początku' }
  )

export type EventFormValues = z.infer<typeof EventSchema>

export const RecurringEventSchema = z
  .object({
    title: z.string().trim().min(1, 'Podaj tytuł'),
    weekday: z.string().regex(/^[0-6]$/, 'Wybierz dzień tygodnia'),
    timeStart: time,
    timeEnd: time,
    location: z.string().trim(),
    image,
    href: link,
  })
  .refine((data) => data.timeEnd > data.timeStart, {
    path: ['timeEnd'],
    message: 'Koniec musi być po początku',
  })

export type RecurringEventFormValues = z.infer<typeof RecurringEventSchema>
