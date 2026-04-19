import { Link, NavLink } from 'react-router-dom'
import { Rocket } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/sobre', label: 'Sobre', end: false },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="bg-brand-gradient flex h-8 w-8 items-center justify-center rounded-lg text-brand-foreground">
            <Rocket className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-foreground">
            Guia SaaS
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3 py-2 font-medium transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
