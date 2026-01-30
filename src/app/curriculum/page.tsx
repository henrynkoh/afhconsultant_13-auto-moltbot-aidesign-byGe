import Link from 'next/link'
import { courseTitle, courseObjective, modules } from '@/data/curriculum'

export default function CurriculumPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-[var(--wabo-blue)]">
          {courseTitle}
        </h1>
        <p className="mt-2 text-gray-700">{courseObjective}</p>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-[var(--wabo-blue)]">
          Curriculum Overview
        </h2>
        <p className="mb-6 text-sm text-gray-600">
          ~70% of this curriculum is allocated to using Design Agent and Moltbot
          to automatically produce drawings and paperwork that meet local
          building inspector requirements for AFH permits (WABO).
        </p>
        <ul className="space-y-6">
          {modules.map((mod) => (
            <li key={mod.id} className="card-cookbook">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-[var(--wabo-blue)]">
                  Module {mod.id}: {mod.title}
                </h3>
                <Link
                  href={`/modules/${mod.slug}`}
                  className="rounded-lg bg-[var(--wabo-blue)] px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
                >
                  Open
                </Link>
              </div>
              <p className="mt-2 text-sm text-gray-600">Focus: {mod.focus}</p>
              {mod.expanded && (
                <span className="badge-moltbot mt-2">Expanded (5× depth)</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
