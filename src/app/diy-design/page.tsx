import Link from 'next/link'

export default function DIYDesignPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold text-[var(--wabo-blue)]">
          DIY Architecture – 2D to 3D AFH Design
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Turn a basic floor plan into permit-ready 3D for Centralia, Lacey,
          Tumwater, Olympia, Chehalis (WA) without a 3rd-party architect. Use
          Design Agent and AI-powered 2D→3D (e.g. Nano-Banana / image-to-3D) to
          meet WABO requirements.
        </p>
      </header>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          2.1 The &quot;Digital Survey&quot; – Capturing Ground Truth
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-gray-700">
          <li>
            Dimension Protocol: Moltbot generates a &quot;Measurement
            Guide&quot; for the client. Use a laser measurer for: Gross Floor
            Area, Wall Thickness (4&quot; interior / 6&quot; exterior),
            Egress Path Geometry (min 32&quot; clear).
          </li>
          <li>
            Command: moltbot agent --message &quot;Generate a property
            measurement template including ceiling heights and window sill
            distances from floor for a 1970s rambler.&quot;
          </li>
        </ul>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          2.2 2D Drafting with Moltbot &amp; Design Agent
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-gray-700">
          <li>
            Sketch-to-CAD: Photo of hand-drawn floor plan on graph paper →
            Design Agent. WAC overlay: Common Areas 120 sq ft (first 5 residents)
            + 12 sq ft for 6th; Bedrooms under 80 sq ft (single) or 120 sq ft
            (double) flagged Red as Non-Compliant.
          </li>
          <li>
            Use AI to generate top-down blueprint-style views for city
            submittals (8.5&quot; x 11&quot; per WABO).
          </li>
        </ul>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          2.3 3D Visualization (Virtual Walkthrough)
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-gray-700">
          <li>
            Feed 2D dimensions into 3D model. Virtual Egress: place
            &quot;Virtual Resident&quot; (wheelchair) in furthest bedroom;
            render path to Point of Safety; AI highlights collisions.
          </li>
          <li>
            Lighting &amp; Ventilation: 3D model for glazing (WAC 388-76-10690)—window
            area ≥ 1/10 floor area.
          </li>
        </ul>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          2.4 WABO-Ready Detail Library
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-gray-700">
          <li>Grab Bar Sections: 1.5&quot; clearance, 250 lb load.</li>
          <li>Ramp: 1:12 slope (3&quot; threshold → 3&apos; ramp).</li>
          <li>Door Hardware: single-motion lever renders for non-keyed exit paths.</li>
        </ul>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          2.5 Automated Site Plan
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-gray-700">
          <li>Moltbot + Thurston/Lewis County GeoData for site overlay.</li>
          <li>Two off-street parking; trash/recycle away from resident windows.</li>
          <li>Multi-page PDF Permit Pack: Title, 2D plan, 3D egress, cross-sections.</li>
        </ul>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          2.6 Pre-Inspection AI Audit
        </h2>
        <p className="mt-2 text-sm text-gray-700">
          moltbot agent --message &quot;Compare this floor plan PDF against WAC
          388-76 and Centralia Municipal Code Chapter 18. Check for smoke
          detector placement and fire extinguisher locations.&quot; Correction
          loop: AI instructs Design Agent to re-render with fixes (e.g. smoke
          detector at [X,Y]).
        </p>
      </section>

      <section className="card-cookbook">
        <h2 className="text-lg font-semibold text-[var(--wabo-blue)]">
          Consultant Practical Task
        </h2>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-gray-700">
          <li>Upload a photo of a single-family home layout.</li>
          <li>
            Command: &quot;Design Agent, convert this to an AFH layout for 6
            residents. Ensure all bedroom doors are 32&quot; and mark the path
            of least resistance to the exterior.&quot;
          </li>
          <li>
            Export the 3D render to show the local inspector during the
            Pre-Application meeting.
          </li>
        </ol>
      </section>

      <p className="text-xs text-gray-500">
        References: WABO www.wabo.org, DSHS AFH requirements, WAC 388-76, WAC
        51-51-0330 (R330). Target cities: Centralia, Lacey, Tumwater, Olympia,
        Chehalis, WA.
      </p>
    </div>
  )
}
