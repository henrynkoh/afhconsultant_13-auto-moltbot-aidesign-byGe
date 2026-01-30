# AFH Consultant Cookbook – Tutorial (Learning Path)

This tutorial walks you through the curriculum in order so you can go from “what is this?” to “I can deliver a permit-ready package using Moltbot and Design Agent.”

---

## Step 1: Get the App Running (5 min)

1. Open the project folder in a terminal.
2. Run: `npm install` then `npm run dev`.
3. Open **http://localhost:3000**.
4. You should see the **Home** page with cards for Curriculum, Questions, Moltbot Scripts, DIY Design, Checklist, Final Project.

**Checkpoint**: You can click any card and land on the right page.

---

## Step 2: Understand the Big Picture (10 min)

1. On **Home**, read the short paragraph under the title (“single complete curriculum…”).
2. Go to **Curriculum** (`/curriculum`).
3. Read the **Course Title** and **Course Objective** (one short paragraph).
4. Skim the three **modules** and their “Focus” lines:
   - Module 1: AI Foundation (Moltbot & Design Agent)
   - Module 2: DIY Architecture (2D to 3D AFH Design)
   - Module 3: WABO & Initial Inspection Cookbook

**Checkpoint**: You can say in one sentence what the course is for (e.g. “Teach consultants to get AFH permits compliant using AI for paperwork and drawings”).

---

## Step 3: Module 1 – AI Foundation (20–30 min)

1. Go to **Modules** (`/modules`), then open **Module 1: The AI Foundation**.
2. Read **Clawdbot/Moltbot Setup**:
   - Onboard/daemon, WhatsApp gateway, user.md/soul.md for WAC memory.
3. Read **Design Agent (Robart) Integration**:
   - Logo, business cards, “Ready for Inspection” certificates.
4. *(Optional)* If you have Node 22+, install Moltbot: `npm install -g moltbot@latest` and run `moltbot onboard --install-daemon` (or follow Module 1 commands in the app).

**Checkpoint**: You know how consultants are expected to set up “digital staff” (Moltbot + Design Agent) for AFH work.

---

## Step 4: Module 2 – DIY 2D→3D (45–60 min)

1. Go to **Modules** → **Module 2: DIY Architecture** (the long one).
2. Work through in order:
   - **2.1 Digital Survey**: Measurement guide, laser measurer, Moltbot command for “property measurement template.”
   - **2.2 2D Drafting**: Sketch-to-CAD, WAC overlay (common area 120 sq ft, bedroom 80/120 sq ft), blueprint-style output.
   - **2.3 3D Visualization**: Virtual egress (wheelchair path), glazing (1/10 floor area).
   - **2.4 WABO-Ready Detail Library**: Grab bars, ramps, door hardware.
   - **2.5 Site Plan**: GeoData, parking, trash/recycle, multi-page PDF “Permit Pack.”
   - **2.6 Pre-Inspection AI Audit**: Moltbot command to compare floor plan to WAC + local code; correction loop.
3. Go to **DIY Design** (`/diy-design`) and do the **Consultant Practical Task** at the bottom (upload photo, run Design Agent command, export 3D for pre-application).

**Checkpoint**: You can explain the full 2D→3D workflow and have tried at least one Moltbot/Design Agent command from the app.

---

## Step 5: Module 3 – WABO Cookbook (15–20 min)

1. Open **Module 3: The WABO & Initial Inspection Cookbook**.
2. Read:
   - **Automated Checklist Execution** (moltbot agent “Run AFH Checklist”).
   - **Cron-Job Monitoring** (check WABO/DSHS every Monday 9 AM).
   - **WAC Logic Interpreter** (train bot to explain why rules exist; e.g. pocket door hardware).
3. Go to **Checklist** (`/checklist`) and read how to run the checklist and the **Interactive Mock Inspection** (on-site audit, photos, inspection_log.md, then PDF for client).

**Checkpoint**: You know how to automate the checklist and run a mock inspection with Moltbot.

---

## Step 6: Top 100 Questions (30–45 min)

1. Go to **Top 100 Questions** (`/questions`).
2. Use the **category filters** (Floor Plan, Sleeping Rooms, Bathrooms, Egress/Ramps/Stairs, Fire/Mechanical).
3. For each category, read the questions and click **“Show answer”** where available.
4. Focus on questions you’d expect an inspector to ask (egress 5.7 sq ft, grab bars, door width 32″, hot water 105–120°F, etc.).

**Checkpoint**: You can answer at least 10–20 of the Top 100 from memory and know where to find the rest in the app.

---

## Step 7: Moltbot Scripts and AFH Audit Skill (20 min)

1. Go to **Moltbot Scripts** (`/moltbot-scripts`).
2. Read **Top 10 Moltbot/Clawdbot Commands** (onboard, gateway, channels login, message send, agent, doctor, status, models status, logs, config). Copy one or two and try them if Moltbot is installed.
3. Read **Top 10 AI Scripts for AFH Consultants** (Property Scout, Checklist Generator, Inspector Simulation, etc.). Pick one (e.g. “Run AFH Checklist”) and run it via `moltbot agent --message "..."`.
4. Open **AFH WABO Audit Skill** (`/moltbot-scripts/afh-audit-skill`). Copy the code and save to `~/.clawdbot/skills/afh_audit.js` (or similar). Trigger from Moltbot: “Start the AFH WABO audit.”

**Checkpoint**: You have run at least one Moltbot command from the app and know where to find the audit skill code.

---

## Step 8: Final Project (30–60 min)

1. Go to **Final Project** (`/final-project`).
2. Read the **Deliverables**:
   - Floor plan (2D and 3D)
   - WABO checklist (AI-guided)
   - Project management schedule
   - Draft permit application (e.g. Centralia or Olympia)
3. Follow the **Consultant Workflow**: Pre-Site (research permit fees) → On-Site (mock audit + photos) → Post-Site (Design Agent for “Fail” items, e.g. ramp drawing).
4. Use the links on the page to jump back to Curriculum, Questions, DIY Design, or Moltbot Scripts as needed.

**Checkpoint**: You have produced (or outlined) all four deliverables and used the pre/on/post-site workflow at least once.

---

## Done

You’ve completed the tutorial. You should now be able to:

- Navigate the app and explain the three modules.
- Use Moltbot commands and the AFH Audit Skill for mock inspections.
- Follow the DIY 2D→3D workflow for permit-ready drawings.
- Study and use the Top 100 WABO questions.
- Deliver the Final Project package (floor plan, checklist, schedule, draft permit) for a target WA city.

For a shorter path, use **Quickstarter** (`docs/QUICKSTARTER.md`). For detailed reference, use **Manual** (`docs/MANUAL.md`).
