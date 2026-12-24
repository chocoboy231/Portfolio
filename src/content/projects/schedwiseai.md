---
title: SchedWiseAI
headline: Planning a college’s week without double-booking anyone
summary: A scheduling system that gives every class a teacher, a time and a room, and updates only what it must when something changes.
role: Lead developer, group capstone project
tools: [JavaScript, React, Node.js, SQLite, Tailwind CSS]
repo: https://github.com/chocoboy231/SchedWiseAI
order: 1
cover: ../../assets/schedwiseai-timetable.png
---

<figure class="shot">

![SchedWiseAI’s weekly timetable, with online classes in blue, laboratory classes in yellow, and a status of conflict-free](../../assets/schedwiseai-timetable.png)

<figcaption>A finished week: 48 classes, no conflicts. All names and classes in these screenshots are generated samples.</figcaption>
</figure>

## The problem

A college timetable is a puzzle with many ways to go wrong. A teacher can’t be in two rooms at once. A section can’t have two classes at the same time. A laboratory class needs a laboratory with enough seats. Doing this by hand is slow, and one late change can undo a lot of it.

## How it makes a schedule

1. It builds a first timetable, placing each class with a qualified teacher at a free time.
2. It adds 49 random timetables, so there are many options to compare.
3. It scores each one. Breaking a rule costs far more than anything else; fair teaching loads and preferred days come after.
4. It keeps the best, combines and changes them, and repeats for up to 140 rounds.

This approach is called a genetic algorithm.

## Changing one thing without changing everything

Suppose the schedule is finished and a teacher suddenly can’t work on Wednesdays. Generating a new schedule would fix it, but it would also move classes that had no problem.

SchedWiseAI keeps every class that still works and finds new places only for the ones affected. [Try both ways yourself](#try-it), or [read why it works this way](/articles/move-only-what-broke).

<figure class="shot">

![A list of eight broken rules, such as a teacher or a room booked for two classes at once, each with an explanation](../../assets/schedwiseai-conflicts.png)

<figcaption>Eight conflicts, added on purpose. Each one says what is wrong and where.</figcaption>
</figure>

<figure class="shot">

![The same timetable after the update, marked conflict-free, with the moved classes outlined in orange](../../assets/schedwiseai-repaired.png)

<figcaption>After the update: no conflicts, with the moved classes outlined in orange.</figcaption>
</figure>

Across 40 sample schedules, the difference was large.

<figure class="bars">
<div>Update: 87<i style="width:10.9%;background:var(--color-moved)"></i></div>
<div>Start over: 423<i style="width:52.9%;background:var(--color-ink)"></i></div>
<figcaption>Classes moved, out of 800, when one teacher in each of 40 sample schedules lost their busiest day.</figcaption>
</figure>

## Beyond the timetable

- Each role, from teacher to administrator, sees only what it needs.
- Accounts can use two-step sign-in.
- Schools can upload their own data from an Excel workbook.
- Automated tests cover the scheduler, accounts, importer and server.

## What it can’t do yet

It’s a working prototype for research. It runs on one computer and isn’t a public service, and the numbers above come from generated data, not a real school.

## How we worked

This was a group capstone project, and I did most of the development. I also used Claude, an AI assistant, for planning and development.
