import { auth } from '@/auth'
import { EventsSidebar } from '@/components/admin/events/events-sidebar'

type EventsLayoutProps = {
  children: React.ReactNode
}

// Dostępu pilnują strony (requireAdmin); sesja służy tu tylko do pokazania adresu
const EventsLayout = async ({ children }: EventsLayoutProps) => {
  const session = await auth()

  return (
    <div className="flex min-h-dvh flex-col md:h-dvh md:flex-row md:overflow-hidden">
      <EventsSidebar email={session?.user?.email} />

      <div className="min-w-0 flex-1 px-4 py-8 [color-scheme:dark] md:min-h-0 md:overflow-y-auto md:pb-0">
        {children}
      </div>
    </div>
  )
}

export default EventsLayout
