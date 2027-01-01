import { notFound, redirect } from 'next/navigation'

import { auth } from '@/auth'
import { db } from '@/lib/db'

/**
 * Wymaga zalogowanego użytkownika z rolą ADMIN.
 * Rola jest czytana z bazy przy każdym wywołaniu, więc jej odebranie działa
 * od razu. Wywołuj na każdej stronie i w każdej akcji serwerowej panelu.
 */
export const requireAdmin = async () => {
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) redirect('/auth/login')

  const user = await db.user.findUnique({
    where: { id: userId },
    select: { role: true },
  })

  if (user?.role !== 'ADMIN') notFound()

  return { session }
}
