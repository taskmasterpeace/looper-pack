<p align="center"><img src="assets/looper-pack-hero.svg" alt="looper-pack — turn any request into a bounded, self-verifying agent loop" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Claude_Code-plugin-34d399" alt="Claude Code plugin">
  <img src="https://img.shields.io/badge/commands-4-ffc24b" alt="4 commands">
  <img src="https://img.shields.io/badge/skills-4-48b6ff" alt="4 skills">
  <img src="https://img.shields.io/badge/license-MIT-46d39a" alt="MIT license">
</p>

<h1 align="center">looper-pack</h1>
<p align="center">Loop engineering for Claude Code. Stop prompting an agent a hundred times — design a loop that prompts it. Turn any request into a bounded, self-verifying loop, build it into one command, discover what's worth looping, and audit the loops you already have.</p>

## ⚡ Install

```
/plugin marketplace add taskmasterpeace/looper-pack
/plugin install looper-pack@looper-pack-marketplace
```

That's it — all **4 commands** and **4 skills** load in every project. Prefer not to use a marketplace? See [drop-in install](#-drop-in-install-no-marketplace).

## 🧭 How it works

A **prompt** runs once and stops. A **loop** runs the smallest useful step over and over, learning from each result, until a clear finish line — *"find the slowest page, make one fix, measure again; keep it only if it helped; stop when every page passes or a pass stops helping."*

looper-pack never hands you a black box. `/looper-design` ingests any request, proves it's actually a loop (not a one-shot), and **reflects the whole plan back** — what it loops, how it checks itself, where it stops, and where it pauses for your approval — before a single token is burned. Then `/looper-build` turns the approved plan into one command you just type.

<img src="assets/looper-pack-flow.svg" alt="discover what to loop, design it, build it into one command, run it — and audit it back into shape" width="100%">

## 🧩 Commands

### 🧠 Design & build

| Command | What it does | You get |
|---|---|---|
| `/looper-design` `your request · "make this a loop"` | Turn ANY request — however big or vague — into a bounded, self-verifying loop, or get told honestly it's a one-shot. Runs the loop-vs-prompt + 4-condition tests, checks which battle-tested skills it stands on, asks only the questions that change the design, then reflects the plan back. | A loop plan + a copy-ready prompt |
| `/looper-build` `name · trigger` | Materialize an approved design into a one-command orchestration skill + a run-log memory file, wired to `/loop`, `/schedule`, `/goal`, or a one-shot — with loop-training-mode, named terminal states, and independent verification baked in. | A runnable loop skill + run-log |

### 🔍 Discover & repair

| Command | What it does | You get |
|---|---|---|
| `/looper-discover` `this repo · my history · both` | Mine a codebase and/or your session history for work done more than once and rank the strongest loop candidates. Requires ≥2 occurrences before calling work repeated; prefers candidates you already have skills for. | A ranked candidate slate → `/looper-design` |
| `/looper-audit` `paste or name a loop` | Loop Doctor — trace one cycle, report only material weaknesses (weak verification, overfitting, errors-as-success, missing approval boundaries, stale state, no memory, unclear stops), repair only what's broken. | A verdict + the repaired loop |

## 🔁 From a request to a loop that runs itself

```
/looper-design "every PR, run my security checklist on changed API routes"
  ✓ it's a loop          fresh feedback (new findings) changes the next step
  ✓ stands on            /security-check
  → loops                scan changed routes → fix one → re-check
  → stops                0 findings, or a pass makes no progress
  ‖ pauses for you       before each fix (training mode, first runs)
  → bounded · self-verifying · remembers in docs/loops/pr-security-runlog.md
```

Approve it, then `/looper-build` makes it a single command and wires the trigger.

## 🛡️ What makes a looper-pack loop solid

Most "just keep improving this" loops drift, overfit, or quietly call an error a success. Every loop here is built on a six-step cycle — **observe → choose → act → verify → record → repeat-or-stop** — with guardrails that don't bend:

- **Named terminal states** — success · clean no-op · blocked · approval-required · exhausted · stagnated. An error or an exhausted budget is **never** reported as success.
- **No-progress stop**, not an invented limit — it stops when a pass stops helping, instead of guessing a token/iteration cap.
- **Independent verification** — when the same actor shouldn't both create and approve, a separate subagent checks the work; the acceptance gate is kept separate from the signal being optimized (no overfitting).
- **Loop-training-mode** — the first few runs pause at every high-leverage checkpoint (*"quick check before I burn the tokens"*) until you trust it.
- **Memory** — the agent forgets; the repo doesn't. Every loop writes a markdown run-log so the next pass learns instead of repeating mistakes.
- **Skill-driven** — a loop only stands on battle-tested skills; missing ones are flagged to build first, never faked.

## 🧰 The triggers it wires

| Trigger | Runs | Survives a closed laptop |
|---|---|---|
| a one-shot orchestration skill | when you invoke it | n/a (you start it) |
| `/loop` | on a local interval | no |
| `/schedule` | on a cloud cron | yes |
| `/goal` | this session, until a condition holds | n/a (session-scoped) |

## 📦 Drop-in install (no marketplace)

Copy `skills/*` into `~/.claude/skills/` and `commands/*` into `~/.claude/commands/`. Done.

## 🙏 Credits

looper-pack fuses two sources of loop wisdom:

- The **"write loops, not prompts"** shift popularized by the people building these agents — your job moves up a level: you design the loop, the loop prompts the agent.
- The rigor of **[Loop Library](https://github.com/Forward-Future/loop-library)** by Forward Future (MIT) — the six-step feedback cycle, named terminal states, no-progress stops, anti-overfitting and independent verification. Want a hosted catalog of ready-made loops to browse? Install theirs alongside: `npx skills add Forward-Future/loop-library --agent claude-code -g -y`.

## 🔄 Update

Edit any skill, then re-pack and push:

```bash
node tools/pack.mjs --out . --repo taskmasterpeace/looper-pack --version 1.1.0
git commit -am "v1.1.0" && git push
```

## 📄 License

MIT © Machine King Labs
