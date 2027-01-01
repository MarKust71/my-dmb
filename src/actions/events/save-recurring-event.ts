'use server'

import { revalidatePath } from 'next/cache'

import { requireAdmin } from '@/lib/admin'
import { db } from '@/lib/db'
import { RecurringEventFormValues, RecurringEventSchema } from '@/schemas/event'

export const saveRecurringEvent = async (
  values: RecurringEventFormValues,
  publish: boolean,
  id?: string
) => {
  await requireAdmin()

  const validated = RecurringEventSchema.safeParse(values)

  if (!validated.success) return { error: 'Popraw błędy w formularzu' }

  const { weekday, location, image, href, ...rest } = validated.data
  const data = {
    ...rest,
    weekday: Number(weekday),
    location: location || null,
    image: image || null,
    href: href || null,
    status: publish ? ('PUBLISHED' as const) : ('DRAFT' as const),
  }

  try {
    if (id) {
      await db.recurringEvent.update({ where: { id }, data })
    } else {
      await db.recurringEvent.create({ data })
    }
  } catch (error) {
    console.error('Nie udało się zapisać wydarzenia cyklicznego', error)

    return { error: 'Nie udało się zapisać wydarzenia' }
  }

  revalidatePath('/')
  revalidatePath('/admin/events/recurring')

  return { success: true }
}
