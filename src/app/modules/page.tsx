import Link from 'next/link'
import { modules } from '@/data/curriculum'

export default function ModulesIndexPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-[var(--wabo-blue)]">
        Curriculum Modules
      </h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {modules.map((mod) => (
          <li key={mod.id}>
            <Link
              href={`/modules/${mod.slug}`}
              className="card-cookbook block transition hover:border-[var(--wabo-blue)]"
            >
              <span className="badge-waco">Module {mod.id}</span>
              <h2 className="mt-2 font-semibold text-[var(--wabo-blue)]">
                {mod.title}
              </h2>
              <p className="mt-1 text-sm text-gray-600">{mod.focus}</p>
              {mod.expanded && (
                <span className="badge-moltbot mt-2 inline-block">
                  Expanded 5×
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
