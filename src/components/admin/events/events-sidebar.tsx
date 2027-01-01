'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils'

const RECURRING_PATH = '/admin/events/recurring'

const ITEMS = [
  { href: '/admin/events', label: 'Wydarzenia' },
  { href: RECURRING_PATH, label: 'Wydarzenia cykliczne' },
]

export const EventsSidebar = () => {
  // Formularze też podświetlają sekcję, do której należą
  const activeHref = usePathname().startsWith(RECURRING_PATH)
    ? RECURRING_PATH
    : '/admin/events'

  return (
    <nav
      aria-label="Rodzaj wydarzeń"
      className="flex shrink-0 gap-1 border-b border-border p-4 md:w-60 md:flex-col md:border-b-0 md:border-r md:py-8"
    >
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
  )
}
