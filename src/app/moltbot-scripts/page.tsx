import Link from 'next/link'
import {
  top10MoltbotCommands,
  top10AFHScripts,
} from '@/data/moltbot-scripts'

export default function MoltbotScriptsPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold text-[var(--wabo-blue)]">
          Moltbot / Clawdbot Scripts for AFH Consultants
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Prerequisite: Node ≥ 22. Install: npm install -g moltbot@latest or
          pnpm add -g moltbot@latest. Use clawdbot as compatibility alias.
        </p>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-[var(--wabo-blue)]">
          Top 10 Moltbot / Clawdbot Commands
        </h2>
        <ul className="space-y-4">
          {top10MoltbotCommands.map((c, i) => (
            <li key={i} className="card-cookbook">
              <span className="badge-moltbot">{c.name}</span>
              <p className="mt-2 text-sm text-gray-700">{c.desc}</p>
              <pre className="mt-2 overflow-x-auto rounded bg-gray-100 p-2 text-xs">
                {c.cmd}
              </pre>
              {c.headless && (
                <pre className="mt-1 rounded bg-gray-50 p-2 text-xs text-gray-600">
                  {c.headless}
                </pre>
              )}
              {'repair' in c && c.repair && (
                <p className="mt-1 text-xs text-gray-600">
                  Repair: {c.repair} | Deep: {c.deep}
                </p>
              )}
              {'all' in c && c.all && (
                <p className="mt-1 text-xs text-gray-600">All: {c.all}</p>
              )}
              {'get' in c && c.get && (
                <p className="mt-1 text-xs text-gray-600">
                  get: {c.get} | set: {c.set}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-[var(--wabo-blue)]">
          Top 10 AI Scripts for AFH Consultants
        </h2>
        <ul className="space-y-4">
          {top10AFHScripts.map((s, i) => (
            <li key={i} className="card-cookbook">
              <h3 className="font-semibold text-[var(--wabo-blue)]">
                {s.name}
              </h3>
              <p className="mt-1 text-sm text-gray-600">{s.description}</p>
              <p className="mt-1 text-xs text-gray-500">Use: {s.useCase}</p>
              <pre className="mt-2 overflow-x-auto rounded bg-amber-50 p-2 text-xs">
                {s.command}
              </pre>
            </li>
          ))}
        </ul>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          AFH WABO Audit Skill (Moltbot)
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Interactive mock inspection: save as a Skill in ~/.clawdbot/skills/ or
          run as script. Trigger on-site: &quot;Moltbot, start the AFH WABO
          audit.&quot;
        </p>
        <Link
          href="/moltbot-scripts/afh-audit-skill"
          className="mt-3 inline-block rounded bg-[var(--wabo-blue)] px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
        >
          View / Copy AFH Audit Skill Code
        </Link>
      </section>

      <p className="text-xs text-gray-500">
        Quick tips: Use --yes for headless (e.g. moltbot doctor --yes). Use
        moltbot logs --follow to stream live output. Debug: moltbot models
        status, moltbot doctor, moltbot gateway status, moltbot health
        --verbose.
      </p>
    </div>
  )
}
