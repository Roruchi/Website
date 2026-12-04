---
title: "How My AI Fleet Evolved"
slug: "how-i-set-up-my-own-ai-fleet"
date: 2026-12-04
description: "From thinking out loud with Luna to running a small AI fleet, and why the hardest part was getting myself out of the handoffs."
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

The first version of my AI fleet was one ChatGPT conversation. I wanted somewhere to think out loud and a way to come back to an idea without starting from scratch.

Take teaching. I told Luna it was something I really wanted to do, then asked her to put it on my Kanban as an opportunity. I hadn't asked her to find clients or signed up to give a course. I'd figured out that something mattered to me and wanted it somewhere I'd see it again.

That was the appeal of a second brain. I keep notes and the reasoning behind decisions in an Obsidian vault backed by a GitHub repo. Kanban keeps commitments in view. In a conversation with Luna I can still change my mind. I want to decide when an idea becomes work.

## From one worker to six

The first time I delegated coding work, I gave one Codex worker a task and checked what came back. If the task was unclear, I clarified it. If a change surprised me, I opened the diff. At that scale I could give the brief, decide what's next and do the review myself.

Then I started giving Codex longer, spec-driven missions. Instead of explaining the next step every time, I wrote down the outcome, the constraints and what I expected to see when the work came back. That gave the worker more room, and forced me to distinguish specifying a change from specifying how I'd know it was good enough.

Codex orchestration let me spin up six workers at once. Even when each worker did a reasonable job, I still had six threads of work to reconstruct. I had to figure out how the results fit together, which one needed another attempt, and which one needed me. Starting more work had become easier. Figuring out what to check had become a job of its own.

At one point I put it less politely: I was the bottleneck.

## What I kept from Luna OS

Luna OS was my first attempt to put an organizing layer around that. It didn't get me out of the follow-up. Luna OS v2 explored using GitHub issues as the inbox, pull requests as the review gate and repository files as memory that could outlast a session. I stopped developing that version, but I kept those ideas. A decision needs somewhere to live when the chat ends, and a result needs somewhere it can be inspected later.

I also went through a Mission Control phase. I wanted to see what was running or waiting. But if I could see all six workers and still had to tell each of them what to do next, I was managing six workers with a better screen.

By the time I started Hoshiport, I wanted to go back to basics: a place to record the mission, a way to inspect what came back and someone other than me to own getting it there.

## Hoshiport is the ship

Hoshiport became the fleet's shared home base. The GitHub repo holds the missions, the direction behind them and the architecture decisions we expect agents to work from. The project repos keep the actual changes and checks. The dashboard gives me a view of the work without becoming a second place to edit it.

I'm the captain: I decide where we're going and when to change course. Luna is the navigator. Kumo is the first mate and leads the crew. If work in flight needs to change, I talk to Kumo. She figures out which worker needs to do what.

Our first idea was that I'd only talk to Luna. She'd pass work to Kumo and bring the result back. It looked tidy until I could see from a preview what needed changing and found myself relaying the correction through Luna. Now Kumo can send a short clip or a decision on Telegram while I'm away from my PC. I can reply when I have time, from my phone, without opening a worker session. Luna is still where I go to talk through what I want to do next.

![A paper ship sails by moonlight, with a tiny crew gathered around a lamplit chart table.](/assets/images/hoshiport-at-sea.webp)

### What each role needs

- **Chief of staff and strategy.** Luna does both today. A role doesn't have to mean a separate agent. She needs a second brain for the long-term context and connectors like calendar and email for what is happening now. A note explains why I want to teach more; an upcoming workshop tells her why it matters this week. She can help me decide what the audience should take away and turn that into a brief.
- **Delivery manager.** When I say “take care of the presentation,” someone has to get it built, checked and back to me. Kumo needs authority to route the work, a view of each attempt and a way to return a decision to me. Firstmate owns that live work, including what happens when an attempt stops or resumes.
- **Workers.** A worker needs the brief, the relevant repository and skills, tools it can actually use and a way to check the result. It wasn't in my conversation with Luna. The brief needs to stand on its own.

I have Gemini, Codex, Claude and GitHub Copilot available to me. I don't want to choose between them every time I delegate. A deck, a research pass and a code change need different capabilities. I'd rather have Kumo pick a route based on the job, what the worker can reach and what it can prove. Kumo ran on Hermes earlier, then moved to Firstmate. If we switch again, I want the delivery responsibility and the record of decisions to survive the move.

When agents share a GitHub account, the account name can't tell me who wrote a note. We declare the actor and role on handoffs so I can tell what came from Luna, what Kumo decided about delivery and what a worker actually checked. It makes the collaboration traceable without treating an agent's comment as my approval.

![The handoff from the second brain to Roel, Luna, Kumo and the coding agents. GitHub keeps the record, and decisions return to Roel.](/assets/images/ai-fleet-handoff.svg)

*[View the handoff diagram full size](/assets/images/ai-fleet-handoff.svg).*

## What comes back with the work

When I asked Kumo what changed when she took on delivery, she started with the brief. She keeps my words next to her own implementation notes so the worker can tell which part is my intent and which part is her approach. She aims to return a PR or a piece of evidence with one question I can answer, rather than a chat I have to reconstruct.

Her hardest call is telling a finished run from something I can accept. A render can finish without anyone watching or listening to it. She calls that out separately. And if a worker looks stuck, she checks whether it's still rendering before restarting it.

For Lorebreak, our first episode passed its pilot checks. I wanted to know whether the same pipeline could handle a second episode. Luna put a concrete request on the PR: render two consecutive scenes from different material without changing the shared engine, and check that assembly rejects picture and audio from different versions of the timing plan. Passing the pilot and knowing the pipeline is reusable are two different things. The review made it clear what would count as evidence for the second.

A useful skill describes a method you can reuse, not something every worker should load. The workpackage skill helps turn a request into an outcome, a boundary and a way to verify it. A browser review needs the project rules and browser checks, not my entire second brain. For work I want to see before it gets built, a prototype can be the right handoff. The plan for the SoulSlide Studio editor was to export a real slice of a level and then explore the interface in Lavish before committing to the browser editor. That was a proposed design checkpoint, not a feature I can say shipped.

## What needs me today?

Once Kumo was coordinating the work, I ran into a different problem: I didn't know what was waiting for me to review. The current Hoshiport Mission Control keeps the Living World, where projects have districts and you can see workers moving through the fleet. The part I need when I'm short on time is **For Roel today**. I can start with one decision and open the issue, PR or evidence from there.

Mission Control is read-only. We saw why that matters when decisions already recorded in GitHub still showed up as open cards. They reflected live holds in Firstmate. Hiding them in the dashboard would have made it look tidier without resolving the work.

A short preview video can make that review faster. On a dashboard change, I can see the affected screen and where Kumo wants my judgment before I start the app myself. If the interaction needs testing, I still open the build. And in SoulSlide I still play the level to decide if it feels better. A report that says “done” doesn't answer either of those questions.

There are two loops I care about. Kumo uses checks and review to correct the work in flight. Luna and I use what came back to decide whether to change direction or try a different kind of mission next time. I care more about what I can accept and what needed rework than how many tasks went green.

## The Dot came later

I only recently added a ChatGPT Dot, also called Luna. By then Hoshiport and Kumo were already there. I can talk through a draft and get on with something else while Luna puts the result in a PR. This article is one example: I talked through the story, Luna asked Kumo for her account of delivery and both perspectives came back into the draft. I still decide what gets published.

## Build the next piece when you need it

My fleet evolved because each version made a new problem visible. With one worker a brief and a PR were enough. With six I needed someone to own delivery. Once that worked I needed a review view and enough evidence to decide what was ready. I couldn't have designed that progression before doing the first job.

I'd start with one handoff I keep doing manually. Write down what I want, what the worker may touch, where it should stop and what I want to see when it comes back. Add an orchestrator when routing work becomes a job in itself. [Firstmate](https://github.com/kunchenguid/firstmate) is one option to try on a real mission; use whatever fits the problem you have. Add a review view when good work starts sitting in a queue because you can't tell what needs you.

As captain I still decide where we're going. I can change course through Kumo instead of opening six worker sessions. That leaves me more time for the parts I wanted to keep doing: playing the level and deciding what to teach.
