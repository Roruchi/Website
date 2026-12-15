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
I could start six coding agents at once. Even when all six did reasonable work, I still had six threads to reconstruct. I had to figure out which changes fit together, which one needed another attempt and which one needed a decision from me. Starting work had got easier. Knowing what to do with the results had become a job of its own.

## How it started

The first version of my fleet was a ChatGPT conversation I used as an interactive journal. I could think out loud, talk an idea through and return to it later without starting from scratch. Over time, I started keeping the useful parts of those conversations in an Obsidian vault backed by GitHub. That's my second brain: notes I can come back to when I want to remember why I made a decision or what I was considering at the time. When I decide to act on an idea, it goes on my Kanban board.

Then I started giving one Codex worker small tasks. I'd check the diff and clarify anything that surprised me. When those tasks grew into longer assignments, I started writing down what I wanted, what the worker could touch and what I needed to see when the work came back. That last bit turned out to be harder than describing the change itself. “Make it better” is easy to say. It doesn't tell a worker what would convince me.

Once I had six workers, I was spending enough time putting their results back into context that I could no longer manage the whole process in my head.

I tried building an organizing layer around the workers. Then I tried a dashboard. If I could see all six workers but still had to tell each of them what to do next, I was managing six workers with a better screen. What I kept from those experiments was simpler: issues to describe the work, pull requests to inspect the result and repository files to hold decisions that needed to outlast a session.

## Choosing the work and getting it done

I eventually needed two different kinds of help. One is figuring out what I want to do. The other is getting something delivered once I've decided.

My **chief of staff** (Luna) helps with the first. Strategy and chief of staff happen to be roles I give to the same assistant. The vault gives it the long view; calendar and email give it the current one. My next goal is to work as a solution architect close to the engineers implementing the design. Keeping that in the vault gives us something to come back to when I weigh a new assignment or decide what to learn next.

My **delivery manager** (Kumo) picks up after that. When I say “take care of the presentation,” I don't mean “help me think of another outline.” Someone needs to get the draft made, check it against the brief and bring it back in a form I can review. That role needs to know what it can decide, where work is stuck and when to ask me a question.

The **workers** do the research, build the slide deck or change the code. They weren't in the conversation where I decided what I wanted. They get the brief, the relevant repository and enough context to do and check the job. A skill is a reusable method for doing part of that work. A browser review needs the project's rules and a way to test it in a browser. It doesn't need my whole second brain.

![I set the goal with the chief of staff in ChatGPT, drawing on Obsidian, calendar and email. The chief of staff brings opportunities and trade-offs back to me. Once I choose what to do, the chief of staff puts the brief in a shared mission inbox in GitHub Issues and can follow the status there. The delivery manager uses Firstmate to pick up missions, post updates or questions back and brief workers such as Codex, Claude or Gemini. Workers return a PR and checks. The delivery manager sends me a preview or question in Telegram and I reply directly. GitHub keeps the mission, evidence and decisions.](/assets/images/ai-fleet-handoff.svg)

The first version of this diagram showed an arrow from me to the chief of staff, but none coming back. I asked for a return arrow because I want to hear what’s worth doing and what I’d be trading off before I commit to a mission.

## What lives in the shared home base

The home base is a repository the agents share. It holds the mission inbox, the decisions that apply across projects and pointers to the repos where the work happens. The code stays in the project repo. The mission links to the PR, preview or checks I need to decide what happens next. That means the next agent can pick up a mission without asking me to reconstruct the chat that started it.

[Matt Pocock's Home Repo video](https://www.youtube.com/watch?v=hWe-j78vNpc) shows a similar starting point: a shared repo for agent instructions, skills and links to other repos. In my setup it's also where a brief goes from the chief of staff to the delivery manager and where a decision comes back. We record who made each handoff because several agents can show up under the same GitHub account.

I borrowed the captain and crew metaphor from the [Firstmate repo](https://github.com/kunchenguid/firstmate). In my version, the chief of staff helps me choose a route and the delivery manager coordinates the crew. The shared home base is the ship they work from.

![A paper ship sails by moonlight, with a tiny crew gathered around a lamplit chart table.](/assets/images/fleet-at-sea.webp)

At first I thought everything should go through the chief of staff. Then I'd see a preview, know what needed changing and have to relay that correction through someone who wasn't coordinating the work. Now the delivery manager can send me a short clip or a decision on Telegram. I can reply from my phone whenever I have time, and the delivery manager deals with the workers. I don't have to be at my PC or reopen six sessions.

The delivery manager also chooses which worker to use. Research, code and visual work need different tools and access. I used Hermes for that coordination earlier; now I use Firstmate. The tool can change without rewriting who owns delivery or losing the decisions we've already made.

## Design the handoff so I can review it

I used to get a pull request and have to work out what to open, build or look at before I could give useful feedback. Now I decide what I want to see at two points: when the plan is ready and when there's something working to try.

What I review before the build depends on the change. For a change to how the software behaves, the plan might be an [OpenSpec](https://github.com/Fission-AI/OpenSpec) artifact. A short video can show me how a proposed interaction would feel, and a [Lavish](https://github.com/kunchenguid/lavish-axi) page lets me leave feedback right on the HTML. If I can point to the wrong step in a mockup, we can fix it before a worker writes the code.

After the build, I ask for a short demo of what changed, the evidence behind it and the decision I'm being asked to make. A clip can show me whether a sequence reads clearly without my having to build the project. If the question is how a game level feels at speed, I still play it. The demo gets me to the right part of the level. I open the diff when the decision is about the implementation.

I use a read-only dashboard to see which decisions are waiting for me. Each entry takes me back to the issue, PR or preview.

## Start with one handoff

If I were starting again, I'd skip the architecture diagram and give one worker a real task. I'd write down what it can touch and ask for the smallest thing that would let me judge the result. I'd add an orchestrator once passing work around took enough of my time to justify one, and a review view once I started missing decisions.

Next time an agent says it’s done, notice what you still have to do before you can decide whether to accept the work. If you have to build the project just to see what changed, ask for a short recording in your next brief. I’d love to hear what still lands back on your desk and what you’ve found worth asking the agent to bring back.
