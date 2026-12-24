---
title: Why SchedWiseAI moves only the affected classes
summary: When one teacher’s availability changes, a new timetable is the easy fix. It’s also the one that disturbs the most people.
date: 2026-12-24
---

Imagine a college timetable that’s finished. Every class has a teacher, a time and a room, and nothing clashes. Then one teacher can no longer work on Wednesdays.

SchedWiseAI, my group’s capstone project, already knew how to build a timetable from nothing. So the simplest fix was to press the same button again.

The new timetable would be valid. It would also be a different timetable. Teachers and students with no connection to that Wednesday would find their classes moved.

## A schedule is also a promise

A scheduling program sees a list of classes to place. People see a week they have already planned around.

So a good update has two jobs: fix what broke, and leave everything else alone. Starting over only does the first.

## How the update works

<div class="shot steps">

1. **Find what broke.** The program checks every class against the rules: is the teacher available, is the room suitable, is anyone booked twice? If two classes clash, one keeps its place and only the other is marked.
2. **Hold everything else still.** Classes that still work keep their teacher, time and room. Those places count as taken.
3. **Try the smallest change first.** Each affected class looks for a new time with the same teacher, and keeps the same room if it can. Only then does it try another qualified teacher.
4. **Make room only if needed.** If a class fits nowhere, the program may move the classes blocking it. If that doesn’t work, it puts them back.

</div>

Step 4 means an update can sometimes move a class that wasn’t broken. Once a schedule is approved, that step is switched off. A class that fits nowhere is reported, so a person can decide.

## Does it make a difference?

To compare the two, we used 40 generated schedules with 20 classes each. In every one, a teacher lost their busiest day. Each schedule was then fixed both ways.

<figure class="bars">
<div>Update: 87<i style="width:10.9%;background:var(--color-moved)"></i></div>
<div>Start over: 423<i style="width:52.9%;background:var(--color-ink)"></i></div>
<figcaption>Classes that changed teacher, time or room, out of 800.</figcaption>
</figure>

The scheduler makes some random choices, so the numbers change a little each time. A second run gave 88 and 419. In that run, the update left no conflicts in any of the 40 schedules, and it never moved more classes than the change had broken.

## What this doesn’t prove

- The schedules were generated. A real college could be messier.
- Starting over never tries to keep classes in place, so it was always going to move more. The test shows how much more.
- An update keeps old choices, including poor ones. If a timetable was unfair to begin with, starting over may be the better option.

That’s why SchedWiseAI has both.

## What I’d use again

Before rebuilding something, ask what already works and who depends on it. Sometimes the better feature is the one that changes less.

You can [try both ways on a small timetable](/projects/schedwiseai#try-it), or [read the code on GitHub](https://github.com/chocoboy231/SchedWiseAI).

*I used Claude, an AI assistant, to help build SchedWiseAI, run this comparison and draft this article.*
