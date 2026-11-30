---
title: "Announcing MDL-in-Racket: Running Original Mainframe Zork Today"
description: "Introducing a preservation project that brings the 1970s MDL language—and the original MIT Zork gamefiles—to modern machines."
pubDate: 2026-11-30
tag: "Announcement"
---

For nearly half a century, *Zork* has stood as a landmark of interactive storytelling. Most players know it from the commercial trilogy released by Infocom in the 1980s. Far fewer have experienced the original, uncut mainframe version written at MIT between 1977 and 1979.

Today, we are excited to share **[MDL-in-Racket](https://github.com/quaat/mdl-racket)**, an open-source project dedicated to running the original MDL programming language—and the original *Zork* gamefiles written in it—on today's computers.

## Why Build This?

The original *Zork* was written in **MDL** (short for *More Datatypes than Lisp*, affectionately nicknamed "Muddle"). MDL lived on large university mainframes that disappeared from everyday use decades ago.

As a result, playing the original *Zork* source files usually meant either:

- Setting up a complex emulator for 1970s mainframe hardware, or
- Playing a later rewrite translated into a completely different language.

MDL-in-Racket takes a different path. Instead of simulating an entire 1970s computer, it translates MDL's rules onto **Racket**, a modern, cross-platform language environment designed specifically for building and hosting other languages. The original *Zork* gamefiles can run natively as they were written.

## What This Means for Players and Historians

- **Authentic gamefiles:** Rather than playing a loose adaptation, you are interacting with the original MIT gamefiles.
- **No vintage hardware required:** Because Racket runs on Windows, macOS, and Linux, the barrier to exploring 1970s interactive fiction drops dramatically.
- **Open preservation:** Everything is developed in the open at [github.com/quaat/mdl-racket](https://github.com/quaat/mdl-racket), making it easier for enthusiasts to study, test, and preserve how early text adventures actually worked.

Stay tuned to this blog for plain-English deep dives into the history of mainframe *Zork*, how MDL shaped interactive fiction, and future milestones for the project.