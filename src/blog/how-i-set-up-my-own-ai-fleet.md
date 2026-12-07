---
title: "How My AI Fleet Evolved"
slug: "how-i-set-up-my-own-ai-fleet"
date: 2026-12-04
description: "Going from one coding agent to six taught me that delegating work is easier than reviewing it. Here is what I changed."
status: draft
pillar: engineering
cover: "/assets/images/ai-fleet-evolved-cover.webp"
coverAlt: "An open notebook is connected by a copper line to a crescent compass and three paper sailboats."
relatedTalks: []
tags:
  - post
  - agentic-ai
  - ai-agent
  - software-engineering
---

The first version of my AI fleet was one ChatGPT conversation. I wanted somewhere to think out loud and a way to come back to an idea without starting from scratch. I wasn't trying to automate my day.

Take teaching. I told my assistant it was something I really wanted to do, then asked it to put teaching on my Kanban as an opportunity. I hadn't asked it to find clients, and I hadn't committed to giving a course. I just wanted the idea to survive the conversation. I still wanted to decide when it became work.

I keep that longer-term context in an Obsidian vault backed by GitHub. Notes hold the reasoning behind decisions; the board makes commitments visible. That's what I mean by a second brain. I can pick up a thread later without treating everything I ever said as something I promised to do.

## I could start six jobs. I still had to review six jobs.

I started with one Codex worker. I'd give it a task, check the diff and clarify anything that surprised me. At that scale I could write the brief, decide what happened next and review the result myself.

Then I started giving workers longer assignments with a written spec. I had to describe the outcome, what they could touch and what I expected to see when the work came back. That last bit turned out to be harder than describing the change itself. “Make it better” is easy to say. It doesn't tell a worker what would convince me.

Eventually I could run six workers at once. Even when all six did reasonable work, I still had six threads to reconstruct. I had to figure out which changes fit together, which one needed another attempt and which one needed a decision from me. Starting work had got easier. Knowing what to do with the results had become a job of its own.

At one point I put it less politely: I was the bottleneck.

I tried building an organizing layer around the workers. Then I tried a dashboard. If I could see all six workers but still had to tell each of them what to do next, I was managing six workers with a better screen. What I kept from those experiments was simpler: issues to describe the work, pull requests to inspect the result and repository files to hold decisions that needed to outlast a session.

## Choosing the work and getting it done

I eventually needed two different kinds of help. One is figuring out what I want to do. The other is getting something delivered once I've decided.

My **chief of staff** (Luna) helps with the first. Strategy and chief of staff happen to be roles I give to the same assistant. The vault gives it the long view; calendar and email give it the current one. A note explains why I want to teach more. A workshop on the calendar gives us a reason to decide what I want people to take away this week. We can work that out and turn it into a brief.

My **delivery manager** (Kumo) picks up after that. When I say “take care of the presentation,” I don't mean “help me think of another outline.” Someone needs to get the draft made, check it against the brief and bring it back in a form I can review. That role needs to know what it can decide, where work is stuck and when to ask me a question.

The **workers** do the research, build the slide deck or change the code. They weren't in the conversation where I decided what I wanted. They get the brief, the relevant repository and enough context to do and check the job. A skill is a reusable method for doing part of that work. A browser review needs the project's rules and a way to test it in a browser. It doesn't need my whole second brain.

![I set the goal with the chief of staff in ChatGPT, drawing on Obsidian, calendar and email. The chief of staff brings opportunities and trade-offs back to me. Once I choose what to do, the chief of staff puts the brief in a shared mission inbox in GitHub Issues and can follow the status there. The delivery manager uses Firstmate to pick up missions, post updates or questions back and brief workers such as Codex, Claude or Gemini. Workers return a PR and checks. The delivery manager sends me a preview or question in Telegram and I reply directly. GitHub keeps the mission, evidence and decisions.](/assets/images/ai-fleet-handoff.svg)

## A shared home base, not another worker

The ship metaphor finally made sense to me when I stopped trying to give every part of the system a name. I choose the destination. The navigator helps me work out the route. The first mate directs the crew. The ship is the shared place they work from: it holds the assignments, the direction behind them and the decisions we expect people and agents to refer back to.

In practice that's a shared repository alongside the project repos. The issue records what we asked for. The pull request records what changed. The evidence belongs with the change, where someone can inspect it after the chat is gone. I want a record of whom a decision came from, too. When agents share a GitHub account, the account name can't tell me who wrote a note. We label handoffs with the role and actor. That helps me follow who did what without mistaking an agent's comment for my approval.

![A paper ship sails by moonlight, with a tiny crew gathered around a lamplit chart table.](/assets/images/fleet-at-sea.webp)

At first I thought everything should go through the chief of staff. Then I'd see a preview, know what needed changing and have to relay that correction through someone who wasn't coordinating the work. Now the delivery manager can send me a short clip or a decision on Telegram. I can reply from my phone whenever I have time, and the delivery manager deals with the workers. I don't have to be at my PC or reopen six sessions.

The delivery manager also chooses which worker to use. Research, code and visual work need different tools and access. I used Hermes for that coordination earlier; now I use [Firstmate](https://github.com/kunchenguid/firstmate). The tool can change without rewriting who owns delivery or losing the decisions we've already made.

## A finished run isn't a finished review

When I asked the delivery manager what changed when she took on the role, she started with the brief. She keeps my words next to her own implementation notes so the worker can tell what I asked for and what she decided about the approach. When it comes back, I want the PR or the preview and one concrete question I can answer. I don't want to read the whole conversation that produced it.

Her example was a render. It can finish without anyone watching it or listening to it. That's a useful thing to know before I accept it. Likewise, if a worker looks stuck, she checks whether it's still rendering before starting it again.

I saw a version of that with a video pipeline. The first episode passed its pilot checks. That told me we could make one episode. To find out whether we could make another without changing the engine, we needed to render consecutive scenes from different material and check that assembly rejected picture and audio from mismatched timing plans. It was still an open test. The useful part of the review was that I could see what would answer the question.

Once delivery had an owner, I needed a view of what was waiting for me. I use a read-only dashboard that points to the issue, PR or evidence instead of asking me to update the same work in two places. We once had decisions already recorded in GitHub that still showed up as open cards. The work was still waiting in the orchestration tool. Hiding those cards would have improved the dashboard without unblocking anything.

A preview video can show me where to look before I open a build. If the question is how a game level feels, I still play it. That's the judgment I wanted to keep doing. I just don't want to spend the first half of a playtest figuring out what changed.

## Add the next piece when you need it

If I were starting again, I'd pick one handoff I already do manually. I'd write down what I want, what the worker may touch and what I want to see when it comes back. With one worker, that might be enough for a long time. I'd add an orchestrator when routing and following up became a job of its own, and a review view when I could no longer tell what was waiting for me.

Each part of my fleet came from hitting one of those limits. If I'd built the whole thing on day one, I would have spent a lot of time guessing what to put on a dashboard. What I needed from the fleet only became obvious once there was work I couldn't keep in my head.
