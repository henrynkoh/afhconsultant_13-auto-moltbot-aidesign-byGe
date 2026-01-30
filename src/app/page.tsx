import Link from 'next/link'
import { courseTitle, courseObjective, modules } from '@/data/curriculum'
import { questionCategories } from '@/data/questions'
import { top10AFHScripts } from '@/data/moltbot-scripts'

const sectionClass = 'scroll-mt-20 px-6 py-12 sm:px-10 md:px-14'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        id="hero"
        className={`${sectionClass} relative overflow-hidden rounded-b-3xl bg-gradient-to-br from-[#1e3a5f] via-[#2d4a6f] to-[#3d2d5a] pb-20 pt-16 text-white shadow-2xl`}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.04\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
        <div className="relative max-w-4xl">
          <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-medium text-amber-200">
            Washington State · WABO · DSHS
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            AFH Consultant Cookbook
          </h1>
          <p className="mt-4 text-xl text-slate-200 sm:text-2xl">
            {courseTitle}
          </p>
          <p className="mt-6 max-w-2xl text-base text-slate-300">
            A single complete curriculum to teach prospective consultants,
            advisors, and concierges how to prepare from start to finish for
            operating an Adult Family Home (AFH) in compliance with the AFH
            Initial Inspection Preparation Checklist—using Moltbot/Clawdbot and
            Design Agent to handle most time-consuming paperwork (WAC, WABO).
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/curriculum"
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-amber-300"
            >
              Open curriculum
            </Link>
            <a
              href="#overview"
              className="rounded-xl border-2 border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              See overview
            </a>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className={`${sectionClass} bg-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          What this app delivers
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          ~70% of this curriculum is allocated to using Design Agent and Moltbot
          to produce drawings and paperwork that meet local building inspector
          (WABO) requirements. One place for consultants targeting Centralia,
          Lacey, Tumwater, Olympia, Chehalis (WA).
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Full curriculum (Modules 1–3)', href: '/curriculum', className: 'border-violet-200 bg-violet-50/50 hover:border-violet-400 text-violet-800' },
            { title: 'Top 100 WABO questions', href: '/questions', className: 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-400 text-emerald-800' },
            { title: 'Moltbot / Clawdbot scripts', href: '/moltbot-scripts', className: 'border-amber-200 bg-amber-50/50 hover:border-amber-400 text-amber-800' },
            { title: 'DIY 2D→3D for permits', href: '/diy-design', className: 'border-sky-200 bg-sky-50/50 hover:border-sky-400 text-sky-800' },
            { title: 'WABO checklist', href: '/checklist', className: 'border-rose-200 bg-rose-50/50 hover:border-rose-400 text-rose-800' },
            { title: 'Final project', href: '/final-project', className: 'border-indigo-200 bg-indigo-50/50 hover:border-indigo-400 text-indigo-800' },
          ].map(({ title, href, className }) => (
            <Link
              key={href}
              href={href}
              className={`group rounded-2xl border-2 p-5 transition hover:shadow-lg ${className}`}
            >
              <span className="font-semibold">{title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className={`${sectionClass} bg-gradient-to-b from-slate-50 to-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          Curriculum
        </h2>
        <p className="mt-2 text-lg text-slate-600">{courseObjective}</p>
        <div className="mt-6 space-y-4">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm transition hover:border-violet-300 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-[#1e3a5f]">
                  Module {mod.id}: {mod.title}
                </h3>
                <Link
                  href={`/modules/${mod.slug}`}
                  className="rounded-lg bg-[#1e3a5f] px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
                >
                  Open
                </Link>
              </div>
              <p className="mt-2 text-sm text-slate-600">Focus: {mod.focus}</p>
              {mod.expanded && (
                <span className="mt-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                  Expanded 5×
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/curriculum" className="font-medium text-violet-600 hover:underline">
            View full curriculum →
          </Link>
        </p>
      </section>

      {/* Modules */}
      <section id="modules" className={`${sectionClass} bg-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          Modules at a glance
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-2xl bg-gradient-to-br from-slate-50 to-white p-6 shadow-lg ring-1 ring-slate-200/50"
            >
              <span className="rounded-full bg-[#1e3a5f]/10 px-2.5 py-0.5 text-xs font-medium text-[#1e3a5f]">
                Module {mod.id}
              </span>
              <h3 className="mt-3 font-semibold text-slate-900">{mod.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{mod.focus}</p>
              <Link
                href={`/modules/${mod.slug}`}
                className="mt-4 inline-block text-sm font-medium text-violet-600 hover:underline"
              >
                Read more →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Top 100 Questions */}
      <section id="questions" className={`${sectionClass} bg-gradient-to-b from-emerald-50/50 to-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          Top 100 WABO questions
        </h2>
        <p className="mt-3 text-slate-600">
          AFH admin training: safety, egress, bathrooms, fire, mechanical. Filter by category and show/hide answers.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {questionCategories.map((cat) => (
            <li key={cat}>
              <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-sm font-medium text-emerald-800">
                {cat.replace(/ \(\d+-\d+\)/, '')}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/questions" className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700">
            Open Top 100 Questions →
          </Link>
        </p>
      </section>

      {/* Moltbot Scripts */}
      <section id="moltbot-scripts" className={`${sectionClass} bg-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          Moltbot / Clawdbot scripts
        </h2>
        <p className="mt-3 text-slate-600">
          Top 10 commands + Top 10 AFH consultant scripts + AFH WABO Audit Skill for interactive mock inspections.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {top10AFHScripts.slice(0, 6).map((s) => (
            <div
              key={s.name}
              className="rounded-xl border border-amber-200 bg-amber-50/50 p-4"
            >
              <h4 className="font-semibold text-amber-900">{s.name}</h4>
              <p className="mt-1 text-sm text-amber-800/80">{s.useCase}</p>
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/moltbot-scripts" className="font-medium text-amber-700 hover:underline">
            View all scripts & AFH Audit Skill →
          </Link>
        </p>
      </section>

      {/* DIY Design */}
      <section id="diy-design" className={`${sectionClass} bg-gradient-to-b from-sky-50/50 to-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          DIY 2D→3D AFH design
        </h2>
        <p className="mt-3 text-slate-600">
          Turn basic floor plan + dimension data into permit-ready 2D/3D for Centralia, Lacey, Tumwater, Olympia, Chehalis (WA) without a 3rd-party architect.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-slate-700">
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            2.1 Digital Survey – Measurement guide, laser measurer
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            2.2 2D Drafting – Sketch-to-CAD, WAC overlay
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            2.3 3D Visualization – Virtual egress, glazing
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            2.4 WABO-Ready Detail Library – Grab bars, ramps
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            2.5 Site Plan – GeoData, parking, Permit Pack
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            2.6 Pre-Inspection AI Audit – Moltbot compare + correction loop
          </li>
        </ul>
        <p className="mt-6">
          <Link href="/diy-design" className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700">
            Open DIY Design →
          </Link>
        </p>
      </section>

      {/* Checklist */}
      <section id="checklist" className={`${sectionClass} bg-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          WABO checklist
        </h2>
        <p className="mt-3 text-slate-600">
          Run and automate the AFH Initial Inspection Preparation Checklist with Moltbot. Interactive mock inspection: on-site photos + AI analysis → inspection_log.md → PDF for client.
        </p>
        <div className="mt-6 rounded-2xl border-2 border-rose-200 bg-rose-50/30 p-6">
          <p className="text-sm font-medium text-rose-900">
            moltbot agent --message &quot;Run AFH Checklist&quot; --thinking high
          </p>
          <p className="mt-2 text-xs text-rose-700">
            Cross-reference property state with WABO checklist. Use AFH Audit Skill for on-site walkthrough.
          </p>
        </div>
        <p className="mt-6">
          <Link href="/checklist" className="font-medium text-rose-600 hover:underline">
            Open WABO Checklist →
          </Link>
        </p>
      </section>

      {/* Final Project */}
      <section id="final-project" className={`${sectionClass} bg-gradient-to-b from-indigo-50/50 to-white`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          Final project
        </h2>
        <p className="mt-3 text-slate-600">
          To graduate, deliver: Floor plan (2D and 3D), WABO checklist (AI-guided), Project schedule, Draft permit application (e.g. Centralia or Olympia).
        </p>
        <ul className="mt-6 space-y-2 text-sm text-slate-700">
          <li className="flex items-center gap-2">
            <span className="text-indigo-500">●</span> Pre-Site: Research permit fees (Moltbot)
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-500">●</span> On-Site: Interactive AFH WABO audit + photos
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-500">●</span> Post-Site: Design Agent for &quot;Fail&quot; items (e.g. ramp drawing)
          </li>
        </ul>
        <p className="mt-6">
          <Link href="/final-project" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700">
            Open Final Project →
          </Link>
        </p>
      </section>

      {/* Docs & Links */}
      <section id="docs-links" className={`${sectionClass} bg-slate-100 pb-24`}>
        <h2 className="text-2xl font-bold text-[#1e3a5f] sm:text-3xl">
          Docs & links
        </h2>
        <p className="mt-3 text-slate-600">
          Manual, Tutorial, Quickstarter, and ad copy for Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, Newsletter, eMail.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border-2 border-slate-300 bg-white p-4 transition hover:border-slate-400 hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-white">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </span>
            <span className="font-semibold text-slate-800">View on GitHub</span>
          </a>
          <Link
            href="/curriculum"
            className="flex items-center gap-3 rounded-xl border-2 border-[#1e3a5f]/30 bg-white p-4 transition hover:border-[#1e3a5f] hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e3a5f] text-white text-lg font-bold">
              C
            </span>
            <span className="font-semibold text-slate-800">Curriculum</span>
          </Link>
          <Link href="/questions" className="rounded-xl border-2 border-slate-200 bg-white p-4 font-medium text-slate-800 transition hover:border-slate-300 hover:shadow-md">
            Top 100 Questions
          </Link>
          <Link href="/moltbot-scripts" className="rounded-xl border-2 border-slate-200 bg-white p-4 font-medium text-slate-800 transition hover:border-slate-300 hover:shadow-md">
            Moltbot Scripts
          </Link>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Docs live in <code className="rounded bg-slate-200 px-1">docs/</code>: Manual, Tutorial, Quickstarter; <code className="rounded bg-slate-200 px-1">docs/ads/</code> for platform ad copy.
        </p>
      </section>
    </div>
  )
}
