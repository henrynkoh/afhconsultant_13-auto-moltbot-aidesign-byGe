'use client'

import { useState } from 'react'
import { top100Questions, questionCategories } from '@/data/questions'

export default function QuestionsPage() {
  const [filter, setFilter] = useState<string>('all')
  const [showAnswer, setShowAnswer] = useState<Record<number, boolean>>({})

  const categories = ['all', ...questionCategories]
  const filtered =
    filter === 'all'
      ? top100Questions
      : top100Questions.filter((q) => q.category === filter)

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-[var(--wabo-blue)]">
          Top 100 Questions for AFH Admin Training
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Based strictly on WABO (Washington Association of Building Officials)
          / DSHS 15-604 Inspection Checklist and WAC 51-51-0330 (Section R330).
          Use to audit a property before the official inspector arrives.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              filter === cat
                ? 'bg-[var(--wabo-blue)] text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {cat === 'all' ? 'All' : cat.replace(/ \(\d+-\d+\)/, '')}
          </button>
        ))}
      </div>

      <ul className="space-y-4">
        {filtered.map((q) => (
          <li key={q.id} className="card-cookbook">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <span className="badge-waco">Q{q.id}</span>
              {q.ref && <span className="text-xs text-gray-500">{q.ref}</span>}
            </div>
            <p className="mt-2 font-medium text-gray-900">{q.text}</p>
            {q.answer && (
              <button
                type="button"
                onClick={() =>
                  setShowAnswer((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className="mt-2 text-sm text-[var(--wabo-blue)] hover:underline"
              >
                {showAnswer[q.id] ? 'Hide' : 'Show'} answer
              </button>
            )}
            {q.answer && showAnswer[q.id] && (
              <p className="mt-2 rounded bg-green-50 p-2 text-sm text-green-800">
                Answer: {q.answer}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
