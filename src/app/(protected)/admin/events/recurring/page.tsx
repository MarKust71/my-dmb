import Link from 'next/link'
import { Metadata } from 'next'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { WEEKLY_LABELS } from '@/helpers/next-weekday'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'

export const metadata: Metadata = {
  title: 'myDMB | Wydarzenia cykliczne',
  robots: { index: false, follow: false },
}

// .theme-dmb a narzuca złoty kolor, stąd "!" na linkach stylowanych jak przyciski
const primaryLink = '!text-primary-foreground'

const RecurringEventsAdminPage = async () => {
  await requireAdmin()

  const recurringEvents = await db.recurringEvent.findMany({
    orderBy: [{ weekday: 'asc' }, { timeStart: 'asc' }],
  })

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col md:h-full">
      <h1 className="mb-6 shrink-0 text-2xl font-semibold">
        Wydarzenia cykliczne
      </h1>

      <Button className="mb-6 self-start" asChild>
        <Link href="/admin/events/recurring/new" className={primaryLink}>
          Nowe wydarzenie cykliczne
        </Link>
      </Button>

      <div className="flex flex-col gap-3 pb-8 md:min-h-0 md:flex-1 md:overflow-y-auto md:pr-3">
        {recurringEvents.map((event) => (
          <Card
            key={event.id}
            className="flex shrink-0 flex-wrap items-center justify-between gap-3 p-4"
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

export default RecurringEventsAdminPage
