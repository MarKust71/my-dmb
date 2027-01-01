'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTransition } from 'react'

import { logout } from '@/actions/auth/logout'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const RECURRING_PATH = '/admin/events/recurring'

const ITEMS = [
  { href: '/admin/events', label: 'Wydarzenia' },
  { href: RECURRING_PATH, label: 'Wydarzenia cykliczne' },
]

type EventsSidebarProps = {
  email?: string | null
}

export const EventsSidebar = ({ email }: EventsSidebarProps) => {
  const [isPending, startTransition] = useTransition()

  // Formularze też podświetlają sekcję, do której należą
  const activeHref = usePathname().startsWith(RECURRING_PATH)
    ? RECURRING_PATH
    : '/admin/events'

  return (
    <div className="flex shrink-0 flex-col gap-3 border-b border-border p-4 md:w-60 md:border-b-0 md:border-r md:py-8">
      <nav aria-label="Rodzaj wydarzeń" className="flex gap-1 md:flex-col">
        {ITEMS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={href === activeHref ? 'page' : undefined}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              // "!" — .theme-dmb a narzuca złoty kolor
              href === activeHref
                ? 'bg-primary !text-primary-foreground'
                : '!text-foreground hover:bg-accent'
            )}
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* Na komputerze przypięte do dołu panelu */}
      <div className="flex items-center justify-between gap-2 md:mt-auto md:flex-col md:items-stretch">
        <p
          className="min-w-0 truncate px-3 text-xs text-muted-foreground"
          title={email ?? undefined}
        >
          {email}
        </p>

        <Button
          variant="outline"
          size="sm"
          className="shrink-0"
          disabled={isPending}
          onClick={() => startTransition(() => logout())}
        >
          Wyloguj
        </Button>
      </div>
    </div>
  )
}
