export const courseTitle = 'AI-Driven AFH Launch: Master Consultant Certification'
export const courseObjective =
  'To enable consultants to execute a 100% compliant AFH conversion—from 3D floor plans to WABO inspection—using personal AI agents (Moltbot/Clawdbot and Design Agent).'

export const modules = [
  {
    id: '1',
    title: 'The AI Foundation (Moltbot & Design Agent)',
    focus: 'Setting up your AI "Digital Staff" for AFH Paperwork.',
    slug: 'ai-foundation',
    sections: [
      {
        title: 'Clawdbot/Moltbot Setup',
        items: [
          'Automation Daemon: moltbot onboard --install-daemon to keep your assistant ready 24/7.',
          'The WhatsApp Gateway: moltbot channels login to pair Moltbot with your phone—text your AI on-site for WAC lookups.',
          'Long-Term Memory: Use user.md and soul.md to train the bot on WAC 388-76 (e.g., window sill max 44") so it never forgets.',
        ],
      },
      {
        title: 'Design Agent (Robart) Integration',
        items: [
          'Brand Identity: Use Design Agent for your firm\'s logo, business cards, and "Ready for Inspection" certificates.',
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'DIY Architecture – 2D to 3D AFH Design',
    focus: 'Turning a basic floor plan into a permit-ready 3D model without an architect.',
    slug: 'diy-architecture',
    expanded: true,
    sections: [
      {
        title: 'Nano-Banana / AI-Powered Conversions',
        items: [
          'Step 1: Input basic dimensions (length, width, door/window placement) into Design Agent.',
          'Step 2: Use image-to-3D (Nano-Banana or similar) to visualize egress routes.',
        ],
      },
      {
        title: 'AFH-Specific Details',
        items: [
          'Egress Windows: 5.7 sq ft (or 5 sq ft at grade).',
          'Door Widths: Minimum 32" side-hinged doors.',
          'Grab Bars: Automated placement in 3D for toilets and showers (WAC compliance).',
        ],
      },
      {
        title: 'Submission Preparation',
        items: [
          'Design "Stamps of Approval" borders for city permits (Centralia, Lacey, Tumwater).',
          'Floor plans in 8.5" x 11" format per WABO.',
        ],
      },
      {
        title: '2.1 The "Digital Survey" – Capturing Ground Truth',
        items: [
          'Dimension Protocol: Moltbot generates a "Measurement Guide" for the client. Use a laser measurer for: Gross Floor Area, Wall Thickness (4" interior / 6" exterior), Egress Path Geometry (min 32" clear).',
          'Command: moltbot agent --message "Generate a property measurement template including ceiling heights and window sill distances from floor for a 1970s rambler."',
        ],
      },
      {
        title: '2.2 2D Drafting with Moltbot & Design Agent',
        items: [
          'Sketch-to-CAD: Photo of hand-drawn floor plan → Design Agent. WAC overlay: Common Areas 120 sq ft (first 5 residents) + 12 sq ft for 6th; Bedrooms under 80 sq ft (single) or 120 sq ft (double) flagged Red as Non-Compliant.',
          'Nano-Banana: Blueprint-style top-down views for city submittals.',
        ],
      },
      {
        title: '2.3 3D Visualization (Virtual Walkthrough)',
        items: [
          'Feed 2D dimensions into 3D model. Virtual Egress: place "Virtual Resident" (wheelchair) in furthest bedroom; render path to Point of Safety; AI highlights collisions.',
          'Lighting & Ventilation: 3D model for glazing (WAC 388-76-10690)—window area ≥ 1/10 floor area.',
        ],
      },
      {
        title: '2.4 WABO-Ready Detail Library',
        items: [
          'Grab Bar Sections: 1.5" clearance, 250 lb load. Ramp: 1:12 slope (3" threshold → 3\' ramp). Door Hardware: single-motion lever renders.',
        ],
      },
      {
        title: '2.5 Automated Site Plan',
        items: [
          'Moltbot + Thurston/Lewis County GeoData. Site overlay: two off-street parking, trash/recycle away from resident windows. Multi-page PDF Permit Pack: Title, 2D plan, 3D egress, cross-sections.',
        ],
      },
      {
        title: '2.6 Pre-Inspection AI Audit',
        items: [
          'moltbot agent --message "Compare this floor plan PDF against WAC 388-76 and Centralia Municipal Code Chapter 18. Check for smoke detector placement and fire extinguisher locations."',
          'Correction loop: AI instructs Design Agent to re-render with fixes (e.g., smoke detector at [X,Y]).',
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'The WABO & Initial Inspection "Cookbook"',
    focus: 'Automated paperwork and compliance checking.',
    slug: 'wabo-cookbook',
    sections: [
      {
        title: 'Automated Checklist Execution',
        items: [
          'moltbot agent --message "Run AFH Checklist" --thinking high to cross-reference property state with WABO Initial Inspection Preparation Checklist.',
        ],
      },
      {
        title: 'Cron-Job Monitoring',
        items: [
          'Moltbot cron: check WABO (www.wabo.org) and DSHS for AFH regulation updates every Monday 9 AM.',
        ],
      },
      {
        title: 'WAC Logic Interpreter',
        items: [
          'Train bot to explain why rules exist. Example: "Per R311, pocket doors must have graspable hardware in both open and closed positions for resident safety."',
        ],
      },
    ],
  },
]
