---
title: "How I Set Up My Own AI Fleet"
slug: "how-i-set-up-my-own-ai-fleet"
date: 2026-12-04
description: "How I use Luna, Kumo and coding agents across game development, educational content, websites, talks and repository maintenance."
status: draft
pillar: engineering
relatedTalks: []
tags:
  - post
  - agentic-ai
  - ai-agent
  - software-engineering
---

I started Hoshiport because I wanted to make games. Coding agents helped me get more done, but I was still moving work from one place to the next. I'd take a GitHub issue, explain it to an agent, review the result and explain what needed to happen next. If I stepped away, work could stop at the next handoff.

At first, that mostly meant game development. Now SoulSlide and Lorebreak are two examples of where the fleet helps. I also use it to shape the studio site and my personal blog, prepare technical talks, and keep an eye on pull requests and repository maintenance. A keynote needs a storyboard and a visual review. A game change needs a build and a playtest. What travels between them is the way I hand off the work, not the checklist.

I describe the setup I ended up with like this: I set the compass, Luna steers the ship, and Kumo makes sure it sails. In practice, that means the next person or agent should know what to do without asking me to retell the story.

## The roles and the products behind them

| Role | Who or what | What they own |
| --- | --- | --- |
| Founder and product owner | Me | Direction, trade-offs and judgments that need a human. I still play SoulSlide to decide whether a change feels better. |
| Chief of staff | Luna, my ChatGPT Dot | Turn a rough idea into a mission, make the quality bar explicit and review work when there's a specific question. |
| Orchestrator | Kumo, using Firstmate | Pick up missions, assign scoped work to a worker and bring the result back to GitHub. |
| Implementation | Codex or Claude Code | Work on the change, run the relevant checks and leave enough evidence for the next person to review it. |
| Shared record | GitHub | Keep the issue, branch, pull request and review evidence together. |

Take the keynote work. Kumo built a Reveal.js deck from a brief. Luna reviewed the rendered slides and left a comment where two elements visibly collided. I could review the story I wanted to tell without having to diagnose the layout myself. That uses the same basic handoff as a code change, with different evidence.

I want to be able to change the orchestrator or swap a coding agent without renegotiating how the whole team works. That only works if the handoff lives somewhere the next agent can read. A promise buried in a chat doesn't help much when the worker only sees a pull request.

## A handoff that actually moved work forward

For Lorebreak, our children's learning project, I asked Luna whether the video pipeline behind our first episode could handle a second one. The pilot checks passed, but they told us very little about what would happen with different material.

The review turned that into a specific request: render two consecutive scenes from another episode from a clean checkout, without editing the shared engine. Then check that the assembly rejects picture and audio from different versions of the timing plan. Those are two separate questions: can we reuse the pipeline, and will it catch us if we mix old and new material?

The findings went on the pull request so Kumo could pick them up. The review didn't claim the second episode already worked. It described what would count as evidence that it did.

## Five building blocks I'd keep if I swapped the tools

1. **A mission with an end.** Write down what should exist at the end, what's out of scope and what counts as ready for review.
2. **A bounded workspace.** Give the worker a branch, the relevant context and only the permissions it needs for that task.
3. **A handoff with evidence.** Link the change, name the checks and call out what hasn't been verified. A green check is useful only if you know what it covers.
4. **Escalation with a question.** If the agent needs a decision, it should say what it needs and why. We're trying this on pull requests so a reviewer knows when to step in without checking every open ticket by hand.
5. **A limit on time and cost.** Decide how long the worker can try, then have it hand back what it learned. An unfinished run should still leave something the next person can use.

I still want to open a build and see how a level plays. I want to spend less of that time figuring out which build to open and which parts of the level changed. If I were setting this up again, I'd start with one handoff I repeat every week and write down what the next person needs to take it from there. I'd add another agent only when that transfer works.
