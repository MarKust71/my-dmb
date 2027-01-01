import { Metadata } from 'next'

import { EventForm } from '@/components/admin/events/event-form'
import { toFormValues } from '@/components/admin/events/to-form-values'
import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'

export const metadata: Metadata = {
  title: 'myDMB | Nowe wydarzenie',
  robots: { index: false, follow: false },
}

type NewEventPageProps = {
  searchParams: Promise<{ copy?: string }>
}

const NewEventPage = async ({ searchParams }: NewEventPageProps) => {
  await requireAdmin()

  const { copy } = await searchParams
  const source = copy
    ? await db.event.findUnique({ where: { id: copy } })
    : null

  // Daty zostają puste, żeby nie opublikować kopii ze starym terminem
  const values = { ...toFormValues(source), dateStart: '', dateEnd: '' }

  return (
    <EventForm
      key={source?.id ?? 'new'}
      heading={source ? `Kopia: ${source.title}` : 'Nowe wydarzenie'}
      defaultValues={values}
    />
  )
}

export default NewEventPage
