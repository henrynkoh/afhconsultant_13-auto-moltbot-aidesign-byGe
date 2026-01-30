import Link from 'next/link'
import { questionCategories } from '@/data/questions'

export default function ChecklistPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold text-[var(--wabo-blue)]">
          AFH Initial Inspection Preparation Checklist
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Use Moltbot/Clawdbot to run and automate most of this checklist. WABO
          (www.wabo.org) and DSHS 15-604; local building official in Washington;
          adult family home requirements.
        </p>
      </header>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          Automated Checklist Execution
        </h2>
        <p className="mt-2 text-sm text-gray-700">
          Run: moltbot agent --message &quot;Run AFH Checklist&quot; --thinking
          high to cross-reference the property&apos;s current state with the
          WABO Initial Inspection Preparation Checklist.
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Cron: Set moltbot to check WABO (www.wabo.org) and DSHS for AFH
          regulation updates every Monday 9 AM.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-[var(--wabo-blue)]">
          Checklist Categories (Top 100 Questions)
        </h2>
        <p className="mb-4 text-sm text-gray-600">
          Each category maps to the Top 100 WABO questions. Use the Questions
          page for full item-by-item audit.
        </p>
        <ul className="space-y-2">
          {questionCategories.map((cat, i) => (
            <li key={i}>
              <Link
                href="/questions"
                className="block rounded-lg border border-gray-200 bg-white p-3 text-sm font-medium text-[var(--wabo-blue)] hover:border-[var(--wabo-blue)] hover:bg-gray-50"
              >
                {cat}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          Interactive Mock Inspection
        </h2>
        <p className="mt-2 text-sm text-gray-700">
          On-site: Start the AFH WABO audit via Moltbot (see{' '}
          <Link href="/moltbot-scripts/afh-audit-skill" className="text-[var(--wabo-blue)] underline">
            AFH Audit Skill
          </Link>
          ). Answer questions and send photos; AI analyzes compliance and logs
          to inspection_log.md. Post-site: moltbot agent --message
          &quot;Convert inspection_log.md into a professional PDF for the
          client.&quot;
        </p>
      </section>

      <p className="text-xs text-gray-500">
        WAC, REC, and best practices: emphasize how to select the right answer
        based on WAC/REC and explain logically and reasonably to inspectors.
      </p>
    </div>
  )
}
