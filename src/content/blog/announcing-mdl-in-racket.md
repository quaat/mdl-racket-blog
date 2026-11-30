---
title: "Announcing MDL-in-Racket: Running Original Mainframe Zork Today"
description: "Introducing a preservation project that brings the 1970s MDL language—and the original MIT Zork gamefiles—to modern machines."
pubDate: 2026-11-30
tag: "Announcement"
---

---
title: "Announcing MDL-in-Racket: Bringing Historical MDL and Mainframe Zork Back to Life"
description: "Introducing an open-source language preservation project that implements historical MDL in Racket and executes a reconstruction of MIT's December 1977 Zork."
pubDate: 2026-11-30
tag: "Announcement"
---

For nearly half a century, *Zork* has stood as a landmark of interactive storytelling. Most players know it through the commercial trilogy released by Infocom between 1980 and 1982. Its origins, however, lie in a very different computing environment: MIT's DEC PDP-10 mainframe computers of the 1970s.

Today, we are introducing **[MDL-in-Racket](https://github.com/quaat/mdl-racket)**, an open-source project dedicated to preserving and executing software written in MDL, the historical programming language behind the original mainframe Zork.

## Rediscovering MDL

Originally known as Muddle, MDL was developed at MIT beginning in 1970 as a successor to Lisp.

It was a remarkably ambitious programming language, featuring extensible data types, structured data, coroutines, flexible input and output, and sophisticated facilities for interactive software development.

In 1977, Tim Anderson, Marc Blank, Bruce Daniels and Dave Lebling began using MDL to create what would become Zork. Inspired by *Colossal Cave Adventure*, they developed an increasingly elaborate simulated world containing interconnected rooms, interactive objects, moving characters and challenging puzzles.

Although Zork became MDL's best-known application, the language itself represents an important chapter in the history of programming languages and interactive computing.

## Building on a Preservation Tradition

Mainframe Zork has not been forgotten. Over the decades, researchers and enthusiasts have preserved it through hardware emulation, translated versions and modern interpreters.

Among these efforts is Matthew Russotto's Confusion, an MDL interpreter capable of executing historical Zork sources without requiring a PDP-10. The `mdlzork` project has subsequently reconstructed several historical versions of the game for execution under Confusion.

MIT Libraries has also made several early Zork source collections publicly available through its *Tapes of Tech Square* archive.

MDL-in-Racket builds upon this work, taking a language-oriented approach to software preservation.

## Why Racket?

Racket is a modern programming environment designed to support the creation and implementation of programming languages.

Rather than emulating an entire historical computer or rewriting Zork's game logic, MDL-in-Racket implements the MDL language within Racket itself.

Historical MDL constructs, data types and evaluation rules are implemented with reference to the original language documentation. Behaviour is tested against historical examples and, where appropriate, the Confusion interpreter.

MDL programs can be executed using Racket's language mechanism, `#lang mdl`.

The ambition is to preserve not just the observable behaviour of a particular game, but also the programming language and computational ideas that made it possible.

## A Playable Piece of 1977

The project's current flagship application is a reconstruction of the December 12, 1977 version of Zork, known at the time as *Dungeon*.

This represents an early stage of the mainframe adventure, predating the mature 1979 version and Infocom's commercial adaptations.

The surviving archival sources are incomplete, so the project uses the documented reconstruction maintained by `mdlzork`. Missing components, compatibility modifications and other differences from the archival sources are explicitly documented.

The reconstructed gamefiles are executed unchanged by the MDL-in-Racket runtime.

As of November 30, 2026, the project has reached an important milestone:

- The reconstructed December 1977 game can be played to its maximum score of 500 points.
- All 26 reference gameplay scenarios and 36 required gameplay branches pass the project's verification gates.
- Gameplay behaviour has been compared against Confusion across 947 replayed input prefixes.
- The game can be played interactively through the command line or DrRacket.
- Standalone MDL programs can be executed using `#lang mdl`.

These achievements demonstrate that a substantial historical MDL program can run successfully in a modern programming environment.

## More Than a Game

MDL-in-Racket is an experiment in executable software preservation.

Archiving historical source code is essential, but source code becomes even more valuable when it can be executed, studied, tested and understood in relation to its original programming language.

The project's guiding principles are:

- **Historical fidelity:** preserve documented MDL semantics wherever possible.
- **Transparent provenance:** distinguish archival sources from reconstructions and modern implementations.
- **Reproducible verification:** document behavioural comparisons, conformance tests and known limitations.
- **Open development:** make the runtime, tests and documentation accessible to researchers, developers and enthusiasts.

The implementation is not yet a complete MDL environment. Linux is currently the verified platform, and broader compatibility and language coverage remain areas for future development.

## Explore the Project

The project is publicly available on [GitHub](https://github.com/quaat/mdl-racket), where you can find the implementation, installation instructions, historical documentation and verification results.

The MDL-Racket runtime is distributed under the MIT-0 licence. Historical game sources are retrieved separately, with their provenance and licensing documented in the repository.

Future articles on this blog will explore the history of mainframe Zork, the design of MDL, its relationship to other Lisp-family languages, and the technical challenges of bringing historical software into a modern execution environment.

The goal is not simply to play an old game again. It is to keep an important piece of computing history executable.

## Historical Sources and Related Projects

- [The MDL Programming Language — S. W. Galley and Greg Pfister](https://mdl-language.readthedocs.io/)
- [The History of Zork — Tim Anderson and Stu Galley](https://www.ifarchive.org/if-archive/infocom/articles/NZT-Zorkhistory.txt)
- [MIT Libraries — Recovered 1977 Zork source code](https://github.com/MITDDC/zork)
- [Confusion — Matthew Russotto's MDL interpreter](https://ifarchive.org/if-archive/programming/mdl/interpreters/confusion/)
- [mdlzork — Mainframe Zork reconstructions](https://github.com/heasm66/mdlzork)
- [MDL-Racket — Source provenance](https://github.com/quaat/mdl-racket/blob/main/docs/PROVENANCE.md)