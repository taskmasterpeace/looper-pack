---
description: Materialize an APPROVED loop design into a one-command orchestration skill + a run-log memory file, wired to the chosen trigger (/loop, /schedule, /goal, or a one-shot you invoke), with loop-training-mode, named terminal states, and independent verification baked in.
argument-hint: "[name for the loop · the approved design · trigger: loop|schedule|goal|skill]"
---

Use the `loop-builder` skill to materialize the approved loop "$ARGUMENTS" for THIS project.
Skills live in `${CLAUDE_PLUGIN_ROOT}/skills`.

- Build only from an **approved** design. If none exists, run **`/looper-design`** first.
- Write the orchestration skill (prefixed, in the right skills dir) + a markdown run-log; encode the
  six-step cycle, the execution skills it calls, abstract→checkable verification, named terminal
  states, loop-training-mode (pause the first N runs), and the memory contract.
- Wire the trigger but **do not activate** it — no schedule creation, production changes, or messages
  without an explicit go. Show the file path, run-log path, and the exact start command.
- Recommend a first training-mode run, then **`/looper-audit`** after a few runs.
