'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/modules', label: 'Modules' },
  { href: '/questions', label: 'Top 100 Questions' },
  { href: '/moltbot-scripts', label: 'Moltbot Scripts' },
  { href: '/diy-design', label: 'DIY 2D→3D Design' },
  { href: '/checklist', label: 'WABO Checklist' },
  { href: '/final-project', label: 'Final Project' },
]

export function Nav() {
  const pathname = usePathname()
  return (
    <nav className="sticky top-0 z-50 border-b-2 border-[var(--wabo-blue)] bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-[var(--wabo-blue)]">
          AFH Consultant Cookbook
        </Link>
        <div className="flex flex-wrap gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                pathname === href
                  ? 'bg-[var(--wabo-blue)] text-white'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
