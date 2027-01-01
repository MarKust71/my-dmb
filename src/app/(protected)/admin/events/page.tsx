import Link from 'next/link'
import { Metadata } from 'next'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatDate } from '@/helpers/format-date'
import { formatDateRange } from '@/helpers/format-date-range'
import { isEventOver } from '@/helpers/is-event-over'
import { isMultiDay } from '@/helpers/is-multi-day'
import { WEEKLY_LABELS } from '@/helpers/next-weekday'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'
import { EVENT_TYPES } from '@/schemas/event'

export const metadata: Metadata = {
  title: 'myDMB | Wydarzenia',
  robots: { index: false, follow: false },
}

const COPY_TYPES = ['DIAMOND_EVENT', 'POWER_CAMPUS', 'LEADER_CLUB'] as const

// .theme-dmb a narzuca złoty kolor, stąd "!" na linkach stylowanych jak przyciski
const primaryLink = '!text-primary-foreground'

const EventsAdminPage = async () => {
  await requireAdmin()

  const events = await db.event.findMany({
    orderBy: [{ dateStart: 'desc' }, { timeStart: 'desc' }],
  })

  const recurringEvents = await db.recurringEvent.findMany({
    orderBy: [{ weekday: 'asc' }, { timeStart: 'asc' }],
  })

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold">Wydarzenia</h1>

      <div className="mb-6 flex flex-wrap gap-2">
        <Button asChild>
          <Link href="/admin/events/new" className={primaryLink}>
            Nowe wydarzenie
          </Link>
        </Button>

        {COPY_TYPES.map((type) => {
          const label = `Kopiuj ostatni ${EVENT_TYPES[type]}`
          // Lista jest posortowana od najnowszej daty
          const latest = events.find(
            (event) => event.type === type && event.status === 'PUBLISHED'
          )

          return latest ? (
            <Button key={type} variant="outline" asChild>
              <Link href={`/admin/events/new?copy=${latest.id}`}>{label}</Link>
            </Button>
          ) : (
            <Button key={type} variant="outline" disabled>
              {label}
            </Button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3">
        {events.map((event) => (
          <Card
            key={event.id}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div>
              <div className="font-semibold">{event.title}</div>

              <div className="text-sm text-muted-foreground">
                {isMultiDay(event.dateStart, event.dateEnd ?? undefined)
                  ? formatDateRange(event.dateStart, event.dateEnd!)
                  : formatDate(event.dateStart)}
                {' · '}
                {EVENT_TYPES[event.type]}
                {' · '}
                {event.status === 'DRAFT' ? 'Szkic' : 'Opublikowane'}
                {isEventOver(event) && ' · Zakończone'}
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" asChild>
                <Link href={`/admin/events/new?copy=${event.id}`}>Kopiuj</Link>
              </Button>

              <Button size="sm" asChild>
                <Link
                  href={`/admin/events/${event.id}`}
                  className={primaryLink}
                >
                  Edytuj
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 mt-10 text-xl font-semibold">Cykliczne online</h2>

      <Button className="mb-4" asChild>
        <Link href="/admin/events/recurring/new" className={primaryLink}>
          Nowe wydarzenie cykliczne
        </Link>
      </Button>

      <div className="flex flex-col gap-3">
        {recurringEvents.map((event) => (
          <Card
            key={event.id}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div>
              <div className="font-semibold">{event.title}</div>

              <div className="text-sm text-muted-foreground">
                {WEEKLY_LABELS[event.weekday]}
                {' · '}
                {event.timeStart} – {event.timeEnd}
                {' · '}
                {event.status === 'DRAFT' ? 'Szkic' : 'Opublikowane'}
              </div>
            </div>

            <Button size="sm" asChild>
              <Link
                href={`/admin/events/recurring/${event.id}`}
                className={primaryLink}
              >
                Edytuj
              </Link>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default EventsAdminPage
