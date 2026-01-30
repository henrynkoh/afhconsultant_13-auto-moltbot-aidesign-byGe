import Link from 'next/link'
import { notFound } from 'next/navigation'
import { modules } from '@/data/curriculum'

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const mod = modules.find((m) => m.slug === slug)
  if (!mod) notFound()

  return (
    <div className="space-y-8">
      <Link href="/curriculum" className="text-sm text-[var(--wabo-blue)] hover:underline">
        ← Back to Curriculum
      </Link>
      <header>
        <h1 className="text-2xl font-bold text-[var(--wabo-blue)]">
          Module {mod.id}: {mod.title}
        </h1>
        <p className="mt-2 text-gray-600">Focus: {mod.focus}</p>
      </header>
      <div className="space-y-6">
        {mod.sections.map((section, i) => (
          <section key={i} className="card-cookbook">
            <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
              {section.title}
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-gray-700">
              {section.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
