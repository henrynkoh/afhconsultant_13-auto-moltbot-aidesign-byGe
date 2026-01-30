import type { Metadata } from 'next'
import './globals.css'
import { LayoutSwitch } from '@/components/LayoutSwitch'

export const metadata: Metadata = {
  title: 'AFH Consultant Cookbook | AI-Driven AFH Launch',
  description: 'Master Consultant Certification: WABO-compliant AFH permits using Moltbot, Design Agent, and DIY 2D→3D for Washington State.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <LayoutSwitch>{children}</LayoutSwitch>
      </body>
    </html>
  )
}
