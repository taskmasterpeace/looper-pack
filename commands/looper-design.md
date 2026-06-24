---
description: The loop architect — turn ANY request (however big or vague) into a bounded, self-verifying loop, or get told honestly it's a one-shot. Runs the loop-vs-prompt + 4-condition tests, checks which battle-tested skills it stands on, asks only the questions that change the design, then reflects the whole plan back with a copy-ready prompt.
argument-hint: "[your request · \"make this a loop\" · \"should this be a loop?\"]"
---

Use the `loop-architect` skill to turn "$ARGUMENTS" into a bounded, self-verifying loop for THIS project.
Skills live in `${CLAUDE_PLUGIN_ROOT}/skills`.

- If "$ARGUMENTS" is empty, ask: **"What would you like the agent to get done?"**
- Apply the loop-vs-prompt test first — if fresh feedback can't change the next action, say it's a
  one-shot and stop. Don't manufacture a loop.
- Run the design: 4-condition test → skill-driven check (flag missing skills) → plain-language
  interview (one question at a time) → **reflect the plan back** (what it loops, how it checks itself,
  named terminal states, where it pauses for approval) → a copy-ready prompt → a trigger pick
  (`/loop` · `/schedule` · `/goal` · one-shot skill).
- Designing a loop never activates it. When approved, hand off to **`/looper-build`**.
