import Link from 'next/link'

export default function FinalProjectPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold text-[var(--wabo-blue)]">
          Final Project: The Automated Permit Package
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          To graduate, the consultant must use Moltbot and Design Agent to
          deliver the following.
        </p>
      </header>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          Deliverables
        </h2>
        <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-gray-700">
          <li>
            <strong>Floor Plan (2D and 3D)</strong> – DIY 2D→3D workflow; WABO-ready
            format (8.5&quot; x 11&quot;); egress and bedroom compliance marked.
          </li>
          <li>
            <strong>WABO Checklist</strong> – Complete via AI-guided interview
            (Moltbot audit skill or agent --message &quot;Run AFH Checklist&quot;).
          </li>
          <li>
            <strong>Project Management Schedule</strong> – Conversion timeline
            and tasks (Moltbot can draft from checklist and WAC requirements).
          </li>
          <li>
            <strong>Draft Permit Application</strong> – Tailored for City of
            Centralia or Olympia (or Lacey, Tumwater, Chehalis); include Tax
            Parcel Number, signed Section 4 (Disclaimer), and required
            attachments per local building department.
          </li>
        </ol>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          Consultant Workflow (Cookbook Execution)
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-gray-700">
          <li>
            <strong>Pre-Site:</strong> moltbot agent --message &quot;Research
            local building permit fees for AFH in Lacey, WA&quot; (or target
            city).
          </li>
          <li>
            <strong>On-Site:</strong> Interactive AFH WABO audit (Moltbot + photos)
            so no requirement is missed.
          </li>
          <li>
            <strong>Post-Site:</strong> Design Agent takes &quot;Fail&quot; items
            (e.g. missing ramp) and generates the 3D drawing for the fix.
          </li>
        </ul>
      </section>

      <section className="rounded-xl border-2 border-amber-200 bg-amber-50 p-4">
        <h2 className="text-lg font-semibold text-amber-800">
          Target Cities (WA)
        </h2>
        <p className="mt-2 text-sm text-amber-900">
          Centralia, Lacey, Tumwater, Olympia, Chehalis. Ensure entry mode (basic
          floor plan + dimension data) is filled so DIY 2D→3D output can be
          submitted for city permit application without a 3rd-party architect or
          designer.
        </p>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/curriculum"
          className="rounded-lg bg-[var(--wabo-blue)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Curriculum
        </Link>
        <Link
          href="/questions"
          className="rounded-lg border-2 border-[var(--wabo-blue)] px-4 py-2 text-sm font-medium text-[var(--wabo-blue)] hover:bg-[var(--wabo-blue)] hover:text-white"
        >
          Top 100 Questions
        </Link>
        <Link
          href="/diy-design"
          className="rounded-lg border-2 border-[var(--wabo-blue)] px-4 py-2 text-sm font-medium text-[var(--wabo-blue)] hover:bg-[var(--wabo-blue)] hover:text-white"
        >
          DIY 2D→3D Design
        </Link>
        <Link
          href="/moltbot-scripts"
          className="rounded-lg border-2 border-[var(--wabo-blue)] px-4 py-2 text-sm font-medium text-[var(--wabo-blue)] hover:bg-[var(--wabo-blue)] hover:text-white"
        >
          Moltbot Scripts
        </Link>
      </div>
    </div>
  )
}
