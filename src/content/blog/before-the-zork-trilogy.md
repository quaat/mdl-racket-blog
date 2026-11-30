---
title: "Before the Zork Trilogy: Rediscovering the Original Mainframe Adventure"
description: "A non-technical look at how a single 1977 MIT text adventure was later split into Zork I, II, and III—and why the original version still feels distinct."
pubDate: 2026-11-28
tag: "History"
---

If you remember typing `OPEN MAILBOX` on an Apple II, Commodore 64, or IBM PC, your introduction to the Great Underground Empire may have been Infocom's *Zork I*. But the history of Zork began several years earlier, on a university mainframe, in a programming language quite different from the one behind the commercial trilogy.

## The Birth of an Underground World

In late May 1977, Tim Anderson, Marc Blank, Bruce Daniels and Dave Lebling, associated with MIT's Dynamic Modeling Group, began developing a new text adventure inspired by William Crowther and Don Woods' *Adventure*, also known as *Colossal Cave Adventure*.

Written in MDL (pronounced "Muddle"), a Lisp-derived programming language developed at MIT, Zork ran on a DEC PDP-10 under the ITS time-sharing operating system.

Its developers created an increasingly sophisticated simulated world, populated with interconnected rooms, interactive objects, moving characters, vehicles and puzzles. Players could access the game remotely over ARPANET, and their discoveries, suggestions and bug reports helped shape its continuing development.

New puzzles were added until February 1979, with maintenance continuing into 1981. Eventually, the game grew so large that it reached the memory limits of its original computing environment.

## From Mainframe Adventure to Commercial Trilogy

In 1979, several members of MIT's Dynamic Modeling Group founded Infocom. Bringing Zork to personal computers became the company's first commercial software project.

The challenge was considerable. Early personal computers had only a fraction of the memory available on MIT's mainframe.

Marc Blank and Joel Berez devised a new approach based on a compact virtual machine, the Z-machine. The game would be rewritten in ZIL, a language derived from MDL, and compiled into a portable representation that could run through interpreters on different personal computers.

Initially, the developers envisioned dividing the mainframe adventure into two games. As development progressed, however, new puzzles, characters and locations were introduced, eventually producing three commercial releases:

- *Zork I: The Great Underground Empire* (1980)
- *Zork II: The Wizard of Frobozz* (1981)
- *Zork III: The Dungeon Master* (1982)

The trilogy was not simply the original game divided into three chapters. It was a creative and technological adaptation, introducing new material while reorganizing, simplifying or removing parts of the mainframe adventure.

## Rediscovering Zork as It Existed in 1977

The version currently supported by MDL-in-Racket represents an earlier stage in this evolution: December 12, 1977.

Interestingly, the game was then known as *Dungeon*. Its introductory leaflet proclaimed:

> DUNGEON is a game of adventure, danger, and low cunning.

Unlike the mature mainframe version, the December 1977 adventure has a maximum score of 500 points and no separate endgame. Nevertheless, it already contains many of the elements that would become familiar to generations of Zork players.

The surviving source files were recovered from MIT's *Tapes of Tech Square* collection. Since the archival sources are incomplete, MDL-in-Racket currently uses the playable reconstruction maintained by the `mdlzork` project, which incorporates documented material from later versions and compatibility corrections.

## Why the Original MDL Sources Matter

The historical mainframe sources offer a different perspective on Zork from its commercial descendants.

**An interconnected world.** The mainframe adventure developed as a unified environment rather than a series of independently released games. Its geography and puzzles reveal how the world evolved before its commercial adaptation.

**MIT's programming culture.** The source code and game text preserve the humour, experimentation and collaborative spirit of the computing community in which Zork originated.

**An early simulation engine.** Beyond its memorable prose and puzzles, Zork implemented an elaborate system of objects, actions, characters and events. Its source code provides a fascinating example of interactive world modelling in the 1970s.

**A historical programming language.** While the commercial trilogy runs on the Z-machine, the original game was written in MDL. Preserving its execution also means preserving the language constructs and computational ideas that made it possible.

MDL-in-Racket approaches this history by implementing MDL itself on a modern Racket runtime. Rather than rewriting Zork's game logic in a contemporary language, it executes the reconstructed historical MDL sources.

The aim is not merely to make an old game playable again, but to preserve an important piece of executable software history.

## Further reading

- Tim Anderson and Stu Galley, [The History of Zork](https://www.ifarchive.org/if-archive/infocom/articles/NZT-Zorkhistory.txt), *The New Zork Times*, 1985.
- David Lebling, Marc Blank and Tim Anderson, [Zork: A Computerized Fantasy Simulation Game](https://ieeexplore.ieee.org/abstract/document/1658697), *IEEE Computer*, April 1979.
- MIT Libraries, [Recovered 1977 Zork source code](https://github.com/MITDDC/zork).
- [Mainframe Zork reconstruction project](https://github.com/heasm66/mdlzork).
- MDL-Racket, [Source provenance and reconstruction documentation](https://github.com/quaat/mdl-racket/blob/main/docs/PROVENANCE.md).