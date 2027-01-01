import './page.scss'
import HomePage from '@/components/home-page'
import { getOnlineEvents, getUpcomingEvents } from '@/data/events/event'

// Lista wydarzeń pochodzi z bazy i zależy od bieżącej godziny
export const dynamic = 'force-dynamic'

export default async function Home() {
  const [upcomingEvents, onlineEvents] = await Promise.all([
    getUpcomingEvents(),
    getOnlineEvents(),
  ])

  return (
    <HomePage upcomingEvents={upcomingEvents} onlineEvents={onlineEvents} />
  )
}
