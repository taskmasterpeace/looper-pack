---
name: loop-builder
description: >-
  Materializes an APPROVED loop design (from /looper-design) into a real, runnable loop-orchestration
  skill plus its memory file — the "abstract all the complexity into one command you just type" step.
  The engine behind /looper-build. Writes a new prefixed skill, wires the chosen trigger (/loop local
  interval, /schedule cloud cron, /goal session-until-done, or a one-shot you invoke), bakes in
  loop-training-mode (pause-and-approve the first N runs), the six-step feedback cycle, named terminal
  states, independent verification, and a markdown run-log for memory. Use after a loop has been
  designed and approved, or when the user says "build the loop", "make it a skill", "turn this loop into
  a command", "wire it up", "/looper-build", or "save this loop so I can just run it". Does NOT activate
  schedules or touch production without an explicit request. Pairs with /looper-design and /looper-audit.
---

# Loop Builder — materialize an approved loop into a command

Turn an approved loop design into a single skill the user invokes by name. The goal: abstract
`/loop`/`/goal`/verification complexity into ONE orchestration skill — type it, hit enter, monitor.
Only build from an **approved** design; if none exists, run `/looper-design` first.

## What you produce

1. **A loop-orchestration skill** at `~/.claude/skills/<family-prefix>-<name>/SKILL.md` (global) or the
   project `.claude/skills/` (project-scoped) — match the user's existing prefix convention.
2. **A run-log / memory file** the loop appends to every pass (default `docs/loops/<name>-runlog.md`).
3. **The trigger wiring** for the primitive chosen in the design.

## The orchestration skill must encode

- **Goal + definition of done**, in the user's own words.
- **The six-step cycle:** observe fresh state → choose one action → act (bounded, reversible) →
  verify with the agreed check → record to the run-log → repeat or stop.
- **Execution skills it calls**, by name — the battle-tested skills the loop stands on. If one is
  missing, stop and say it must be built first; do not fake the step.
- **Verification that bridges abstract→checkable** (rubric / threshold / reviewer verdict / 1–10
  score), with **independent verification via a separate subagent** for high-impact or self-approval-risk output.
- **Named terminal states** — success · clean no-op · blocked · approval-required · exhausted ·
  stagnated. Errors and exhausted budgets are never reported as success. Prefer a no-progress stop to an invented limit.
- **Loop-training-mode block:** for the first N runs, pause at each named checkpoint with
  *"Quick check before I burn the tokens — proceed?"*; include the one-line instruction to turn it off later.
- **Memory contract:** read the run-log at the start of each pass; append action, evidence, outcome,
  and lessons at the end. "The agent forgets, the repo doesn't."
- **Approval boundaries:** destructive, production, financial, privacy-sensitive, or external-message
  actions require explicit approval every time.

## Wire the trigger

- **One-shot skill** → the skill itself runs the whole loop when invoked; nothing else to wire.
- **`/loop`** → provide the exact `/loop <interval> <invoke the skill>` line; warn it stops when the machine sleeps.
- **`/schedule`** → provide the cadence and note it runs in the cloud; do not create the schedule until the user says go.
- **`/goal`** → provide the goal condition for a single session-until-done run.

## Finish

- Confirm the skill's `name:` becomes the expected `/command` and shares the family prefix so it groups in the menu.
- Show the user the file path, the run-log path, and the exact line/command to start it.
- **Do not activate** a schedule, run against production, or send messages on your own. Building ≠ launching.
- Recommend a first **training-mode run** before turning the loop loose, and `/looper-audit` after a few runs.
