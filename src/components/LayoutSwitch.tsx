'use client'

import { usePathname } from 'next/navigation'
import { Nav } from './Nav'
import { LandingSidebar } from './LandingSidebar'
import { GitHubLink } from './GitHubLink'

export function LayoutSwitch({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isLanding = pathname === '/'

  if (isLanding) {
    return (
      <>
        <LandingSidebar />
        <div className="min-h-screen pl-64 sm:pl-72">
          {children}
        </div>
        <GitHubLink />
      </>
    )
  }

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-5xl px-4 py-8 pb-16">{children}</main>
    </>
  )
}
