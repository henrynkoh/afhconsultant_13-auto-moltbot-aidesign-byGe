# AFH Consultant Cookbook – User Manual

## 1. What This App Is

**AFH Consultant Cookbook** is a web-based curriculum for people who want to become **AFH (Adult Family Home) consultants, advisors, or concierges** in Washington State. It teaches how to prepare clients from start to finish for **AFH Initial Inspection** and city permits, using **Moltbot/Clawdbot** and **Design Agent** to handle most paperwork and drawings (WAC, WABO).

- **Audience**: Prospective consultants who will guide AFH operators through compliance.
- **Goal**: Pass local building inspector (WABO) review and get permit-ready drawings without hiring an architect for every job.
- **Format**: Single “cookbook” curriculum you can follow in order or jump to specific sections.

---

## 2. Who Should Use It

- Anyone planning to **advise or consult** on AFH licensing and inspections.
- People who want to use **AI (Moltbot, Design Agent)** to automate WABO checklists and 2D→3D floor plans.
- Consultants targeting **Centralia, Lacey, Tumwater, Olympia, Chehalis** (WA) permit submissions.

---

## 3. How to Run the App

### 3.1 Requirements

- **Node.js** 18+ (20+ recommended)
- **npm** or **pnpm**

### 3.2 Install and Start

```bash
# Clone or open the project folder, then:
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

### 3.3 Build for Production

```bash
npm run build
npm start
```

---

## 4. App Structure and How to Use Each Part

### 4.1 Home (`/`)

- **Purpose**: Overview and entry point.
- **Use**: Read the “What This App Delivers” section and click any card to go to that section (Curriculum, Questions, Moltbot Scripts, DIY Design, Checklist, Final Project).

### 4.2 Curriculum (`/curriculum`)

- **Purpose**: Course title, objective, and list of all 3 modules.
- **Use**: See the big picture, then click “Open” on a module to read it in full.

### 4.3 Modules (`/modules` and `/modules/[slug]`)

- **Purpose**: The three main learning modules.
- **Use**:
  - **Module 1 (AI Foundation)**: Moltbot/Clawdbot setup, Design Agent integration. Do this first if you’re new to Moltbot.
  - **Module 2 (DIY Architecture)**: 2D→3D AFH design, WABO-ready details, site plan, pre-inspection audit. This is the longest; use it when preparing drawings for cities.
  - **Module 3 (WABO Cookbook)**: Automated checklist, cron for WABO/DSHS updates, WAC logic. Use when automating paperwork.

### 4.4 Top 100 Questions (`/questions`)

- **Purpose**: 100 WABO-based questions for AFH admin training, in 5 categories.
- **Use**: Filter by category (Floor Plan, Sleeping Rooms, Bathrooms/Grab Bars, Egress/Ramps/Stairs, Fire/Mechanical). Click “Show answer” where available to check your knowledge before inspections.

### 4.5 Moltbot Scripts (`/moltbot-scripts`)

- **Purpose**: Top 10 Moltbot/Clawdbot commands and Top 10 AFH consultant scripts (commands you can run).
- **Use**: Copy commands into your terminal (with Moltbot installed). Use the “AFH WABO Audit Skill” link to get the full script for interactive mock inspections.

### 4.6 AFH Audit Skill (`/moltbot-scripts/afh-audit-skill`)

- **Purpose**: Copyable JavaScript code for the AFH WABO audit skill.
- **Use**: Save the code to `~/.clawdbot/skills/` (e.g. `afh_audit.js`), then trigger from Moltbot (e.g. “Start the AFH WABO audit”). Send photos on-site; results go to `inspection_log.md`.

### 4.7 DIY 2D→3D Design (`/diy-design`)

- **Purpose**: Step-by-step workflow for turning a basic floor plan into permit-ready 2D/3D for WA cities.
- **Use**: Follow sections 2.1–2.6 in order (Digital Survey, 2D Drafting, 3D Visualization, Detail Library, Site Plan, Pre-Inspection Audit). Do the “Consultant Practical Task” at the end.

### 4.8 WABO Checklist (`/checklist`)

- **Purpose**: How to run and automate the AFH Initial Inspection Preparation Checklist with Moltbot.
- **Use**: Run the suggested Moltbot command to cross-check a property against the checklist. Use the category links to drill into the Top 100 questions. Use the mock inspection workflow on-site.

### 4.9 Final Project (`/final-project`)

- **Purpose**: Graduation-style deliverables and consultant workflow.
- **Use**: Checklist of what to deliver (floor plan 2D/3D, WABO checklist, schedule, draft permit). Follow Pre-Site → On-Site → Post-Site workflow. Use the links to jump back to Curriculum, Questions, DIY Design, or Moltbot Scripts.

---

## 5. Recommended Order of Use

1. **Quickstarter** (see `docs/QUICKSTARTER.md`) – Install and open the app.
2. **Home** – Skim “What This App Delivers.”
3. **Curriculum** – Read course objective and module list.
4. **Module 1** – Set up Moltbot (if you plan to use it).
5. **Module 2** – Work through DIY 2D→3D (sections 2.1–2.6).
6. **Module 3** – Automate checklist and WAC logic.
7. **Top 100 Questions** – Study by category; use for mock inspections.
8. **Moltbot Scripts** – Copy commands and AFH Audit Skill.
9. **Checklist** – Run automated checklist and mock inspection.
10. **Final Project** – Produce the four deliverables and use the pre/on/post-site workflow.

---

## 6. References (Where Rules Come From)

- **WABO**: www.wabo.org (Washington Association of Building Officials)
- **WAC 388-76**: Adult Family Home licensing
- **WAC 51-51-0330 (R330)**: Building/accessibility details
- **DSHS 15-604**: AFH inspection checklist
- **Moltbot**: `npm install -g moltbot@latest`; Node ≥ 22

---

## 7. Troubleshooting

| Issue | What to do |
|-------|------------|
| App won’t start | Run `npm install` again; ensure Node 18+. |
| Blank page | Check console (F12); ensure you’re on http://localhost:3000 after `npm run dev`. |
| Moltbot commands fail | Install Moltbot globally (`npm install -g moltbot@latest`); ensure Node ≥ 22. |
| Links 404 | Ensure you’re using the correct paths (e.g. `/modules/ai-foundation`, not `/module/1`). |

---

## 8. License and Support

- **License**: Private / educational use.
- For curriculum content questions, refer to WABO, WAC, and DSHS sources above. For app code, see README and project files.
