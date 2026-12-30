---
name: ah
description: Run only when the user types /ah or asks for the handoff skill by name. The main chat plans a large job, gives each piece to the cheapest model that can do it well, and checks what comes back.
---

# Handing work to cheaper models

The aim is to spend fewer tokens without lowering the quality. The main chat keeps the plan, the decisions and the final check. Helpers do the pieces.

## Who does what

| Work | Model for the Agent tool |
| --- | --- |
| Finding, counting, listing, renaming: anything with one right answer | `haiku` |
| Building to a clear brief, writing tests, fixing a known fault | `sonnet` |
| Judging quality, new Thai, a hard bug, a design with several good answers | `opus` |

If the main chat could finish a piece in about three tool calls, it does that piece itself. A helper starts from nothing, so a small piece costs more to hand over than to do.

## Before handing over

1. Split the job so that no two helpers edit the same file. Put any shared changes in first, and commit them.
2. Give each helper that edits code its own git worktree, so that half-finished work can't break another helper's tests.
3. Write the brief from `helper.md`. Give file paths and line numbers instead of pasting whole files.
4. Start helpers whose pieces don't depend on each other in the same message.

## Hard questions

Helpers can't start an Opus adviser themselves. When one is stuck on a decision, it stops and asks. The main chat then answers, or asks an `opus` helper using `adviser.md`, and sends the answer back to the same helper with SendMessage. Never start a new helper for this, because it would have to read everything again.

## When a helper comes back

- **Finished:** read the diff, run the tests it named, and look at a screenshot of anything visible. A helper's word is not a check.
- **Finished, with a worry:** settle the worry before merging.
- **Stuck, or needs something:** help once. If it is stuck again, the main chat takes the piece over.

Helpers never push, update the live game or change saved keys. At the end, tell the user what was built, what was checked and what is still open.
