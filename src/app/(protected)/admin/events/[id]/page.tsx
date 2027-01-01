import { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EventForm } from '@/components/admin/events/event-form'
import { toFormValues } from '@/components/admin/events/to-form-values'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'

export const metadata: Metadata = {
  title: 'myDMB | Edycja wydarzenia',
  robots: { index: false, follow: false },
}

type EditEventPageProps = {
  params: Promise<{ id: string }>
}

const EditEventPage = async ({ params }: EditEventPageProps) => {
  await requireAdmin()

  const { id } = await params
  const event = await db.event.findUnique({ where: { id } })

  if (!event) notFound()

  return (
    <EventForm
      id={event.id}
      heading="Edycja wydarzenia"
      published={event.status === 'PUBLISHED'}
      defaultValues={toFormValues(event)}
    />
  )
}

export default EditEventPage
