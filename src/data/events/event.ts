import { HomePageEvent } from '@/components/home-page/home-page-event.types'
import { isEventOver } from '@/helpers/is-event-over'
import { WEEKLY_LABELS } from '@/helpers/next-weekday'
import { warsawNow } from '@/helpers/warsaw-now'
import { db } from '@/lib/db'

export const getUpcomingEvents = async (): Promise<HomePageEvent[]> => {
  const now = warsawNow()
  const today = now.slice(0, 10)

  try {
    const events = await db.event.findMany({
      where: {
        status: 'PUBLISHED',
        OR: [{ dateStart: { gte: today } }, { dateEnd: { gte: today } }],
      },
      orderBy: [{ dateStart: 'asc' }, { timeStart: 'asc' }],
    })

    return events
      .filter((event) => !isEventOver(event, now))
      .map((event) => ({
        id: event.id,
        title: event.title,
        dateStart: event.dateStart,
        dateEnd: event.dateEnd ?? undefined,
        timeStart: event.timeStart,
        timeEnd: event.timeEnd,
        location: event.location ?? undefined,
        image: event.image ?? undefined,
        href: event.href ?? undefined,
        agendaHref: event.agendaHref ?? undefined,
      }))
  } catch (error) {
    // Strona główna ma działać także przy niedostępnej bazie
    console.error('Nie udało się pobrać wydarzeń', error)

    return []
  }
}

// Poniedziałek jako pierwszy dzień tygodnia
const weekOrder = (weekday: number) => (weekday + 6) % 7

export const getOnlineEvents = async (): Promise<HomePageEvent[]> => {
  try {
    const events = await db.recurringEvent.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { timeStart: 'asc' },
    })

    return events
      .sort((a, b) => weekOrder(a.weekday) - weekOrder(b.weekday))
      .map((event) => ({
        id: event.id,
        title: event.title,
        dateStart: WEEKLY_LABELS[event.weekday],
        timeStart: event.timeStart,
        timeEnd: event.timeEnd,
        location: event.location ?? undefined,
        image: event.image ?? undefined,
        href: event.href ?? undefined,
        recurrence: 'WEEKLY',
      }))
  } catch (error) {
    console.error('Nie udało się pobrać wydarzeń online', error)

    return []
  }
}
