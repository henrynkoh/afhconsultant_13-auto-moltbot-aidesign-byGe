# AFH Consultant Cookbook

A Next.js curriculum app for prospective AFH (Adult Family Home) consultants, advisors, and concierges. Teaches start-to-finish preparation for operating an AFH in compliance with the **AFH Initial Inspection Preparation Checklist**, using **Moltbot/Clawdbot** and **Design Agent** to handle most time-consuming paperwork (WAC, WABO).

## Purpose

- **~70%** of content: using Design Agent and Moltbot to produce drawings and paperwork that meet local building inspector (WABO) requirements for AFH permits.
- **DIY 2D→3D**: Turn basic floor plan + dimension data into permit-ready 3D for submission to Centralia, Lacey, Tumwater, Olympia, Chehalis (WA) without a 3rd-party architect.
- **Single complete curriculum**: Cookbook-style guidance for consultants who walk clients through AFH compliance and WABO inspection prep.
- **Top 100 WABO questions**: AFH admin training (safety, egress, bathrooms, fire, mechanical) based on WABO/DSHS 15-604 and WAC 51-51-0330.
- **Moltbot scripts**: Top 10 commands + AFH WABO Audit Skill for interactive mock inspections (photo + AI analysis).

## Tech Stack

- **Next.js 14** (App Router), **TypeScript**, **Tailwind CSS**

## Commands

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
pnpm start
pnpm lint
```

## App Structure

| Route | Content |
|-------|--------|
| `/` | **Landing page**: single-page layout with left sidebar (scrollable nav to sections), all content visible (Hero, Overview, Curriculum, Modules, Top 100 Q, Moltbot, DIY Design, Checklist, Final Project, Docs). Bottom-right: clickable GitHub link. Set `NEXT_PUBLIC_GITHUB_URL` for repo URL. |
| `/curriculum` | Course title, objective, module list |
| `/modules` | Module index; links to Module 1–3 |
| `/modules/ai-foundation` | Moltbot setup, Design Agent integration |
| `/modules/diy-architecture` | 2D→3D AFH design (expanded 5×) |
| `/modules/wabo-cookbook` | Automated checklist, cron, WAC interpreter |
| `/questions` | Top 100 WABO questions by category, show/hide answers |
| `/moltbot-scripts` | Top 10 Moltbot commands + Top 10 AFH scripts |
| `/moltbot-scripts/afh-audit-skill` | AFH WABO Audit Skill code (copy to ~/.clawdbot/skills/) |
| `/diy-design` | DIY 2D→3D workflow (sections 2.1–2.6, practical task) |
| `/checklist` | WABO checklist automation + mock inspection |
| `/final-project` | Deliverables: floor plan, checklist, schedule, permit draft |

## Docs

| Doc | Purpose |
|-----|--------|
| [README](README.md) | This file – overview, commands, app structure |
| [Manual](docs/MANUAL.md) | User manual – who it’s for, how to use each page, troubleshooting |
| [Tutorial](docs/TUTORIAL.md) | Step-by-step learning path through the curriculum |
| [Quickstarter](docs/QUICKSTARTER.md) | Get started in 5 minutes – install, first clicks, one thing to try |
| [Ads](docs/ads/README.md) | Ad copy for Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, Newsletter, eMail |

## References

- **WABO**: www.wabo.org (Washington Association of Building Officials)
- **WAC 388-76**: Adult Family Home licensing
- **WAC 51-51-0330 (R330)**: Building/accessibility details
- **DSHS 15-604**: AFH inspection checklist
- **Moltbot/Clawdbot**: `npm install -g moltbot@latest`; Node ≥ 22

## License

Private / educational use.
