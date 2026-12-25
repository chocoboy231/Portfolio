---
title: Student records
headline: The four basics of working with a database
summary: A small PHP app for adding, viewing, editing and deleting student records.
role: Solo, class exam
tools: [PHP, MySQL]
repo: https://github.com/chocoboy231/PHP-CRUD-DEVEGA
order: 2
cover: ../../assets/student-records-read.png
---

## Handled with care

- Form values are sent to the database separately from the SQL, which blocks SQL injection.
- Names and other details are escaped before they’re shown, so they can’t run as code.

## What I fixed later

- Editing used to accept empty fields, because only the Add page checked them. Both pages now share one set of rules.
- Names with an apostrophe, like D’Souza, were shown with stray symbols. They’re now saved exactly as typed.
- The repository had no database file. It now has one, with setup steps, so others can run the app.

I used Claude, an AI assistant, to find and make these fixes.

## What’s still missing

There’s no sign-in yet, so it isn’t ready for real student data.
