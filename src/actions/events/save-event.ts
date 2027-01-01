'use server'

import { revalidatePath } from 'next/cache'

import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'
import { EventFormValues, EventSchema } from '@/schemas/event'

export const saveEvent = async (
  values: EventFormValues,
  publish: boolean,
  id?: string
) => {
  await requireAdmin()

  const validated = EventSchema.safeParse(values)

  if (!validated.success) return { error: 'Popraw błędy w formularzu' }

  const { dateEnd, location, image, href, agendaHref, ...rest } = validated.data
  const data = {
    ...rest,
    dateEnd: dateEnd || null,
    location: location || null,
    image: image || null,
    href: href || null,
    agendaHref: agendaHref || null,
    status: publish ? ('PUBLISHED' as const) : ('DRAFT' as const),
  }

  try {
    if (id) {
      await db.event.update({ where: { id }, data })
    } else {
      await db.event.create({ data })
    }
  } catch (error) {
    console.error('Nie udało się zapisać wydarzenia', error)

    return { error: 'Nie udało się zapisać wydarzenia' }
  }

  revalidatePath('/')
  revalidatePath('/admin/events')

  return { success: true }
}
