import { warsawNow } from '@/helpers/warsaw-now'

type EventEnd = {
  dateStart: string
  dateEnd?: string | null
  timeEnd: string
}

// Formaty mają stałą szerokość, więc można porównywać teksty
export const isEventOver = (
  { dateStart, dateEnd, timeEnd }: EventEnd,
  now = warsawNow()
): boolean => `${dateEnd ?? dateStart} ${timeEnd.padStart(5, '0')}` < now
