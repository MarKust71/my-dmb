import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RecurringEventForm } from '@/components/admin/events/recurring-event-form'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'

export const metadata: Metadata = {
  title: 'myDMB | Edycja wydarzenia cyklicznego',
  robots: { index: false, follow: false },
}

type EditRecurringEventPageProps = {
  params: Promise<{ id: string }>
}

const EditRecurringEventPage = async ({
  params,
}: EditRecurringEventPageProps) => {
  await requireAdmin()

  const { id } = await params
  const event = await db.recurringEvent.findUnique({ where: { id } })

  if (!event) notFound()

  return (
    <RecurringEventForm
      id={event.id}
      heading="Edycja wydarzenia cyklicznego"
      published={event.status === 'PUBLISHED'}
      defaultValues={{
        title: event.title,
        weekday: String(event.weekday),
        timeStart: event.timeStart,
        timeEnd: event.timeEnd,
        location: event.location ?? '',
        image: event.image ?? '',
        href: event.href ?? '',
      }}
    />
  )
}

export default EditRecurringEventPage
