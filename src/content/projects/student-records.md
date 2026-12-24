---
title: Student records
headline: The four basics of working with a database
summary: A small PHP app for adding, viewing, editing and deleting student records.
role: Solo, class exam
tools: [PHP, MySQL]
repo: https://github.com/chocoboy231/PHP-CRUD-DEVEGA
order: 2
---

## Handled with care

- Form values are sent to the database separately from the SQL, which blocks SQL injection.
- Names and other details are escaped before they’re shown, so they can’t run as code.

## What I’d improve now

- Editing should check the fields as carefully as adding does.
- The repository needs a setup file for the database, so others can run it.
- There’s no sign-in yet, so it isn’t ready for real student data.
