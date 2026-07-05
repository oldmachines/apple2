# Apple ][ Academy

An educational website about the Apple II: how the machine works, and how to
write your own programs for it.

## Contents

- **Six lectures** — history & system overview, the 6502 CPU, the memory map
  and soft switches, graphics & sound, Applesoft BASIC, and 6502 assembly.
- **Exercises** (`exercises.html`) — 17 graded exercises with hidden solutions,
  from a first `PRINT` loop to hand-assembled machine code, plus self-check
  quizzes at the end of each lecture.
- **Diagrams** (`diagrams.html`) — static SVG reference diagrams (memory map,
  block diagram, register set, hi-res/lo-res byte anatomy) and four
  **animated, step-through diagrams**: the fetch–decode–execute cycle,
  memory-mapped I/O, the text-screen interleave, and double buffering.
- **Getting Started** (`getting-started.html`) — from a browser emulator to a
  modern cross-development toolchain (cc65 + AppleCommander + AppleWin).

## Running

It's a fully static site — no build step, no dependencies:

```sh
# open directly
open index.html

# or serve it
python3 -m http.server
```

Works out of the box on GitHub Pages (serve the repository root).

## Structure

```
index.html                  home & course guide
lecture-01-history.html     history & system overview
lecture-02-6502.html        the 6502 CPU (+ animated fetch/decode/execute)
lecture-03-memory.html      memory map & soft switches (+ animated memory-mapped I/O)
lecture-04-graphics.html    graphics & sound (+ animated screen interleave)
lecture-05-basic.html       Applesoft BASIC
lecture-06-assembly.html    6502 assembly & the Monitor
exercises.html              graded exercises with solutions
diagrams.html               diagram gallery (+ animated page flipping)
getting-started.html        emulators, disks, cross-development
style.css                   shared retro-terminal theme
site.js                     quiz grading + animation stepper engine
```

Animated diagrams are plain inline SVG driven by a small step engine in
`site.js` (`registerAnim`) — each animation is just a list of
`{description, apply}` steps with PLAY / STEP / RESET controls.
