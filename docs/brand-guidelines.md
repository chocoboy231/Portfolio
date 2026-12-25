# Brand guidelines: Denber De Vega

Look approved 2026-12-24. Updated the same day to cover the cards, demo, articles and link preview image; the look did not change.
Color bands and navy footer added later that day, after Denber found the site plain.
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
| Growth-oriented | Skills are labelled honestly: have used, familiar with, still learning |

## 1. Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Ink | #16264A | Text, buttons, focus outlines |
| Paper | #F4F7FB | Page background |

### Secondary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Lab yellow | #FFE48F | Project blocks, "Have used" skills, the classes a demo is about |
| Online blue | #BCDCF7 | All other blocks, "Familiar with" skills; outline only for "Still learning" |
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
| Page heading | 60-72px | 36px | 700 | 1.05 |
| Section heading | 30-48px | 30px | 700 | 1.25 |
| Body | 18px | 18px | 400 | 1.625 |
| Menu | 18px | 15px | 400, current page 700 | 1.625 |
| Captions | 16px | 16px | 400 | 1.625 |
| Text inside timetable blocks | 13-17px | 12-13px | 400-700 | varies |

Left-align text, use sentence case, and keep lines under about 65 characters.

## 3. Logo Usage

- **Wordmark:** "Denber De Vega" in Schibsted Grotesk Bold, Ink.
- **Mark:** `public/favicon.svg`, one yellow block and two blue blocks on Ink. Use it for the browser tab and small profile images.
- Leave space around the mark equal to one small block. Don't recolor, rotate or stretch it, or add effects.

## 4. Blocks

Everything on the site is built like a timetable, so new parts should be too.

- **Page header:** a full-width color band with grid lines. Yellow for a project, blue for other pages, Ink for Home. On wide screens, blocks fill the right side, arranged differently for each section (`decos` in `src/layouts/Base.astro`).
- **Footer:** Ink, with the internship message large and one yellow button.
- **Filled block:** something real, such as a project or a class. Small rounded corners, no shadow.
- **Dashed outline:** an open slot. Use it only for the internship invitation and its hint in page headers.
- **Orange outline:** something that moved. In a demo, add the word "Moved".
- **Ink outline:** a conflict in a demo, with the word "Conflict".
- **Main button:** Ink on light backgrounds, yellow on Ink. Other buttons are outlined.
- Blocks slide once when Home opens, then only when a visitor asks. With reduced motion they change place without sliding.
- **Interactive parts:** each one shows how the work behaves, not decoration. It must work by mouse, touch and keyboard, and the page must still make sense without JavaScript.

## 5. Voice & Tone

### Brand Personality

| Trait | We are | We are not |
|-------|--------|------------|
| **Plain** | "It updates only the classes affected" | "Leverages intelligent optimization" |
| **Specific** | "87 of 800 classes moved" | "Dramatically improves efficiency" |
| **Honest** | "It's a working prototype" | "Enterprise-ready platform" |
| **Curious** | "I'm also interested in cybersecurity" | "Cybersecurity expert" |

Always say when work was shared, when AI helped, and when data is generated.

### Articles

- Start with a problem a non-programmer would recognise.
- Explain the idea in steps, then show the evidence.
- Say what the evidence doesn't prove.
- Write only what Denber can explain in an interview, and end with a note if AI helped.

### Prohibited Terms

| Avoid | Reason |
|-------|--------|
| Passionate | Everyone says it; show the work instead |
| Expert, guru, ninja | Not true yet, and easy to challenge in an interview |
| Full-stack developer | Say "working toward full-stack development" for now |
| Cutting-edge, seamless, revolutionary | Says nothing a reader can check |

## 6. Ready-to-use text

- **GitHub bio:** BSIT student in Quezon City. I build software that makes things fit. Lead developer of SchedWiseAI, a class scheduling system.
- **LinkedIn headline (if Denber joins):** BSIT student working toward full-stack development | Lead developer, SchedWiseAI (group capstone)
- **Short intro:** I'm Denber, a third-year BSIT student in Quezon City. My biggest project is SchedWiseAI, which plans a college's classes without double-booking anyone. I'm looking for a web development internship.

## 7. Images for sharing

- **Link preview:** `design/social/link-preview.png`, 1200 x 630. To be connected at launch.
- Edit `design/social/source.html` and export again; don't edit the PNG.

## 8. When to update this

Review it when Denber graduates, starts a job, or finishes a project bigger than SchedWiseAI.
The name, line and colors can stay. The intro, skills and featured project should change.
