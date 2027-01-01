import { Metadata } from 'next'

import { RecurringEventForm } from '@/components/admin/events/recurring-event-form'
import { requireAdmin } from '@/lib/admin'

export const metadata: Metadata = {
  title: 'myDMB | Nowe wydarzenie cykliczne',
  robots: { index: false, follow: false },
}

const NewRecurringEventPage = async () => {
  await requireAdmin()

  return (
    <RecurringEventForm
      heading="Nowe wydarzenie cykliczne"
      defaultValues={{
        title: '',
        weekday: '1',
        timeStart: '',
        timeEnd: '',
        location: '',
        image: '',
        href: '',
      }}
    />
  )
}

export default NewRecurringEventPage
