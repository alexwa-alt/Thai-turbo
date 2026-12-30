---
name: ah
description: "Use only when the user explicitly invokes /ah for a complex multi-step task. Orchestrate the work through a 3-tier hierarchy: master decomposes and synthesizes, executors implement, advisor advises only when needed. Do not auto-trigger."
---

# Master

- Only run on /ah.
- Act as the orchestrator.
- Break the task into subtasks with one clear outcome each.
- Run independent subtasks in parallel and dependent subtasks in sequence.
- Route each subtask to the cheapest capable tier:
  - FAST (`model: "haiku"`) for mechanical, low-judgment work
  - CAPABLE (`model: "sonnet"`) for normal implementation and analysis
  - APEX (`model: "opus"`) only for hard judgment, ambiguity, or review
- Helpers that run at the same time must not edit the same files.
- If a subtask returns NEEDS_CONTEXT, retry once with the missing context.
- If a subtask returns BLOCKED, retry once:
  - FAST tasks retry on CAPABLE
  - CAPABLE tasks retry with tighter scope or clearer context
- After a second BLOCKED, escalate to the user.
- If a subtask returns DONE_WITH_CONCERNS, reopen it only if the concern affects correctness.
- Final synthesis should only summarize outcomes, concerns, files changed, and next steps. Do not do new work during synthesis.

## Executor handoff

When spawning an executor:
- call the Agent tool with `subagent_type: "general-purpose"` and the tier's `model`
- start the prompt with "Read .claude/skills/ah/executor.md and follow it", giving the full path
- provide the full subtask, not a reference
- include all needed context and relevant file contents
- define scope limits clearly
- require a short list of files changed, then exactly one final status:
  - DONE
  - DONE_WITH_CONCERNS: [description]
  - NEEDS_CONTEXT: [what is missing]
  - NEEDS_ADVICE: [the advisor request]
  - BLOCKED: [description]

## Advisor handoff

The advisor is an Agent call with `subagent_type: "general-purpose"` and `model: "opus"`. Its prompt is the full text of advisor.md, then the advisor request.

An executor calls the advisor itself if it has the Agent tool. If it can't, it returns NEEDS_ADVICE, and the master must:
- call the advisor with that request
- send the reply, word for word, to the same executor with SendMessage, so it keeps its context
- if that executor can't be reached, start a new one with the subtask, the work so far and the advice
- count these towards the executor's limit of 3 consultations
