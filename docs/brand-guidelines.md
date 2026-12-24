# Brand guidelines: Denber De Vega

Approved 2026-12-24. Describes the Timetable look used on the site.
Colors and fonts live in `src/styles/global.css`; if this file and that one differ, the CSS is right.

## Core idea

**Name:** Denber De Vega
**Line:** I build software that makes things fit.

The timetable stands for how Denber works: take something tangled, find the order in it, and leave what already works alone.
The idea outlives SchedWiseAI, because most software is about making people, data and time fit together.

| Quality | How it shows |
|---|---|
| Creative | The site menu is a timetable that rearranges itself |
| Detail-oriented | Nothing overlaps, and every number can be traced to a test |
| Growth-oriented | Skills are labelled honestly: have used, familiar with, learning next |

## 1. Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Ink | #16264A | Text, buttons, focus outlines |
| Paper | #F4F7FB | Page background |

### Secondary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Lab yellow | #FFE48F | Project blocks |
| Online blue | #BCDCF7 | All other blocks |
| Moved orange | #E2661A | Something that changed; outlines and chart bars only |

### Neutral Palette

| Name | Hex | Usage |
|------|-----|-------|
| White | #FFFFFF | Timetable background, text on Ink |
| Line | #CBD6E6 | Grid lines and dividers |

### Accessibility

- Ink on Paper 13.9:1, on White 14.9:1, on Lab yellow 11.9:1, on Online blue 10.4:1. All pass for any text size.
- Moved orange is only 3.2:1 on Paper and 3.4:1 on White. Don't use it for normal-size text.
- Never let color be the only signal. Add a label.

## 2. Typography

### Font Stack

```css
--font-heading: 'Schibsted Grotesk Variable', system-ui, sans-serif;
--font-body: 'Schibsted Grotesk Variable', system-ui, sans-serif;
```

One free, open-source family for everything. Contrast comes from size and weight.

| Element | Desktop | Mobile | Weight | Line height |
|---|---|---|---|---|
| Homepage headline | 88px | 36px | 700 | 1.05 |
| Page heading | 60px | 36px | 700 | 1.05 |
| Section heading | 30-48px | 30px | 700 | 1.25 |
| Body | 18px | 18px | 400 | 1.625 |

Left-align text, use sentence case, and keep lines under about 65 characters.

## 3. Logo Usage

- **Wordmark:** "Denber De Vega" in Schibsted Grotesk Bold, Ink.
- **Mark:** `public/favicon.svg`, one yellow block and two blue blocks on Ink. Use it for the browser tab and small profile images.
- Leave space around the mark equal to one small block. Don't recolor, rotate or stretch it, or add effects.

## 4. Voice & Tone

### Brand Personality

| Trait | We are | We are not |
|-------|--------|------------|
| **Plain** | "It updates only the classes affected" | "Leverages intelligent optimization" |
| **Specific** | "87 of 800 classes moved" | "Dramatically improves efficiency" |
| **Honest** | "It's a working prototype" | "Enterprise-ready platform" |
| **Curious** | "I'm also interested in cybersecurity" | "Cybersecurity expert" |

Always say when work was shared, when AI helped, and when data is generated.

### Prohibited Terms

| Avoid | Reason |
|-------|--------|
| Passionate | Everyone says it; show the work instead |
| Expert, guru, ninja | Not true yet, and easy to challenge in an interview |
| Full-stack developer | Say "working toward full-stack development" for now |
| Cutting-edge, seamless, revolutionary | Says nothing a reader can check |

## 5. Ready-to-use text

- **GitHub bio:** BSIT student in Quezon City. I build software that makes things fit. Lead developer of SchedWiseAI, a class scheduling system.
- **LinkedIn headline:** BSIT student working toward full-stack development | Lead developer, SchedWiseAI (group capstone)
- **Short intro:** I'm Denber, a third-year BSIT student in Quezon City. My biggest project is SchedWiseAI, which plans a college's classes without double-booking anyone. I'm looking for a web development internship.

## 6. When to update this

Review it when Denber graduates, starts a job, or finishes a project bigger than SchedWiseAI.
The name, line and colors can stay. The intro, skills and featured project should change.
