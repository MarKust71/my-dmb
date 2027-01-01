import type { Event } from '@/generated/prisma/client'
import { EventFormValues } from '@/schemas/event'

export const toFormValues = (event: Event | null): EventFormValues => ({
  type: event?.type ?? 'DIAMOND_EVENT',
  title: event?.title ?? '',
  dateStart: event?.dateStart ?? '',
  dateEnd: event?.dateEnd ?? '',
  timeStart: event?.timeStart ?? '',
  timeEnd: event?.timeEnd ?? '',
  location: event?.location ?? '',
  image: event?.image ?? '',
  href: event?.href ?? '',
  agendaHref: event?.agendaHref ?? '',
})
