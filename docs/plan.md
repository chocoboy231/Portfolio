# Portfolio website plan

Roadmap approved 2026-12-24. This file also tracks decisions and open items.

## Purpose
Help Denber De Vega, a third-year BSIT student, apply for internships and jobs.
Readers: recruiters, internship coordinators, professors, other developers.
A visitor should quickly learn who Denber is, see SchedWiseAI, and reach the resume or contact form.

## Pages
- Home: name, one-line intro, SchedWiseAI, links to projects and resume
- Projects: list, plus a full SchedWiseAI case study
- About: story, goals, skills (used / familiar / learning), resume download
- Contact: form, email, GitHub
- Articles: started with one on 2026-12-24, at Denber's request

## Approach
Chosen: **Astro + Tailwind**, a static site with projects and articles as Markdown files.
- Next.js: more complex than this site needs.
- Plain HTML/CSS: repeated markup gets hard to maintain.

No database, admin panel or login. A form service handles contact messages.

## Must hold
- Modern minimalist, recognisable, not a template
- Works on phones, by keyboard, and with reduced motion
- Honest: no skill, result or role Denber cannot back up; teamwork and AI use are stated
- No private details published without Denber's approval

## Roadmap
- [x] 1. Design: Timetable chosen from `design/homepage-looks.html`
- [x] 2. Setup: Astro project in its own Git repository
- [x] 3. Build: Home, Projects, About, Resume, Contact (email link; form skipped for now)
- [x] Frontend proposals: all four built 2026-12-24 (`design/frontend-proposals.html`)
- [x] Design plan: all five steps built 2026-12-24 (`design/design-plan.html`); About has no photo for now
- [x] Interactive parts, 2026-12-25: draggable week on Home, a small working Student records demo (JavaScript, nothing saved or sent), and skills lit by project on About
- [x] Student records app fixes pushed to its public repository 2026-12-25, and its page updated to match
- [x] Second design pass, 2026-12-25: email starter on Contact (opens the visitor's own email app, no server), SchedWiseAI demo moved to the top with a before/after switch, fuller Projects and Articles cards, draggable week on the not-found page
- [ ] 4. Check: phones, accessibility, speed, contact form
- [ ] 5. Launch: on hold (Denber, 2026-12-24). Suggested: Vercel with a private GitHub repository
- [ ] 6. Later: more articles, more projects

## Facts behind the site
- "87 vs 423 of 800 classes": measured 2026-12-24 on the local SchedWiseAI-main copy with
  `node docs/measure-schedwiseai.cjs <path to engine.js> 1 41`. Results vary a little per run.
  A repeat the same day gave 88 vs 419 (88 classes affected, no failed updates). The SchedWiseAI README reports an older check: 77 vs 819 of 955.
- Student records was run 2026-12-24 in a temporary copy with made-up students: add, list, edit, delete, duplicate and empty-form checks worked. Its table was rebuilt from the code, because the repository has no database file.
- `npm audit` flags Astro's SVG optimizer (build time only, not sent to visitors). The offered fix downgrades Astro; recheck on Astro updates.

- Resume approved 2026-12-24. Edit `src/pages/resume.astro`, then run `npm run resume`.
- Journey dates on About confirmed by Denber 2026-12-24.
- Brand guide approved 2026-12-24: `docs/brand-guidelines.md`.
- Denber confirmed on 2026-12-24: did most of the SchedWiseAI development, used Claude for planning and development, and Student records was a solo class exam.

## Needed from Denber
- Team credits: the brief says four members, the SchedWiseAI README lists three
- Teammates' permission to be named
- The rest of CLAUDE.md section 6, which stops at "The system"
