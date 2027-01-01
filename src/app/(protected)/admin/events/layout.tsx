import { EventsSidebar } from '@/components/admin/events/events-sidebar'

type EventsLayoutProps = {
  children: React.ReactNode
}

const EventsLayout = ({ children }: EventsLayoutProps) => (
  <div className="flex min-h-dvh flex-col md:h-dvh md:flex-row md:overflow-hidden">
    <EventsSidebar />

    <div className="min-w-0 flex-1 px-4 py-8 [color-scheme:dark] md:min-h-0 md:overflow-y-auto md:pb-0">
      {children}
    </div>
  </div>
)

export default EventsLayout
