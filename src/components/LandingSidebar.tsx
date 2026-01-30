'use client'

import Link from 'next/link'

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'modules', label: 'Modules' },
  { id: 'questions', label: 'Top 100 Questions' },
  { id: 'moltbot-scripts', label: 'Moltbot Scripts' },
  { id: 'diy-design', label: 'DIY 2D→3D Design' },
  { id: 'checklist', label: 'WABO Checklist' },
  { id: 'final-project', label: 'Final Project' },
  { id: 'docs-links', label: 'Docs & Links' },
]

export function LandingSidebar() {
  return (
    <aside
      className="fixed left-0 top-0 z-40 h-screen w-64 overflow-y-auto border-r border-slate-200 bg-slate-50/95 shadow-lg backdrop-blur sm:w-72"
      aria-label="Page navigation"
    >
      <div className="sticky top-0 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[var(--wabo-blue)]"
        >
          AFH Cookbook
        </Link>
      </div>
      <nav className="p-3" role="navigation">
        <ul className="space-y-0.5">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-violet-100 hover:text-violet-800 focus:bg-violet-100 focus:text-violet-800 focus:outline-none"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
