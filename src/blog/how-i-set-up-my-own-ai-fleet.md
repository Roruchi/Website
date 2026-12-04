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

The first version of my AI fleet was one ChatGPT conversation. There was no fleet, of course. I wanted somewhere to think out loud and a way to come back to an idea without starting from scratch.

Take teaching. I told Luna it was something I really wanted to do, then asked her to put it on my Kanban as an opportunity. It's a small example, but the distinction matters to me. I hadn't signed up to give a course or asked an agent to go find clients. I'd figured out that something mattered to me and wanted it somewhere I'd see it again.

That was the appeal of a second brain. My Obsidian vault lives in a GitHub repository. That's where I keep notes I want to return to, including the reasoning behind decisions. Kanban keeps commitments in view, and conversations with Luna are where I can try out an idea before it belongs in either. If every conversation ended with a list of tasks, I'd stop bringing half-formed ideas to it. I still want to choose when a conversation becomes work.

## From second brain to chief of staff

Once I had a place to put things, the harder question was what deserved my attention. A longer list wasn't going to tell me that. I wanted Luna to come back with a question I could actually answer: does this need my judgment, or can someone else take it from here?

That's what I mean by chief of staff. Luna helps me turn a decision into a brief and comes back when there's something I need to choose. That role started in my regular ChatGPT conversations. I can still have a conversation just to see where it goes. The chief-of-staff role needs both that long-term context and a way to see what's happening now. My calendar and email connectors supply the second part: an old note might explain why I want to teach more; an upcoming workshop tells Luna why it matters this week.

## One Codex worker was easy to follow

The first time I delegated coding work, the setup was straightforward: I gave one Codex worker a task and checked what came back. I could still hold the whole story in my head. If the task was unclear, I clarified it. If a change surprised me, I opened the diff. At that scale I could be the person giving the brief, the person deciding what to do next, and the person doing the review.

I started giving Codex longer, spec-driven missions. Instead of explaining the next step every time, I could write down the outcome, the constraints and what I expected to see when the work came back. That gave the worker more room, which was useful even before I started running things in parallel. It also exposed the difference between specifying a change and specifying how I would know it was good enough.

## Then I had six workers to check

Codex orchestration let me spin up six workers at once. I could give each one a piece of work, let them make progress and come back to their results. The actual change was that I no longer had one result and one decision in front of me. I had six threads of work to reconstruct. Even if each worker had done a reasonable job, I still had to understand how their outputs fit together and decide which one needed my attention first.

In the one-worker version, checking the work was part of doing the work. With six workers, figuring out what to check became a job of its own. I could make the builders faster and still finish the day with more to look at. At one point I put it less politely: I was the bottleneck.

I wanted someone to own the delivery across those workers. That meant being able to say which result was verified, which needed another attempt, and which couldn't move without a decision from me. Spawning workers had looked like the hard part. Knowing what to do with six answers turned out to matter more.

## Luna OS, take two, and Mission Control

Luna OS was my first attempt to put an organizing layer around that. It didn't work for me as a way out of the follow-up. I went at it again with Luna OS v2. That version explored an operating model built around GitHub: issues as the inbox, pull requests as the review gate, and files in the repo as memory that could outlast a session. I stopped developing that version, but I kept those ideas. A decision needs somewhere to live when the chat ends, and a result needs somewhere it can be inspected later.

I also went through a Mission Control phase. Once work is spread across agents, it makes sense to want one view of what is running or waiting. I still wanted that view, but it couldn't substitute for someone owning the next move. If I could see all six workers and still had to tell each of them what to do next, I was managing six workers with a better screen.

By the time I started Hoshiport, I wanted to go back to basics. I needed a place to record the mission, a way to inspect what came back, and someone other than me to own getting it there. I didn't have to throw everything away. I had to be more selective about what each piece was for.

## Where Hoshiport comes in

Hoshiport became my mission control and the fleet's shared home base. The same GitHub repo holds the missions, the direction behind them and the architecture decisions we expect agents to work from. The dashboard gives me a view of that work without becoming a second place to edit it. Hoshiport is the ship. I'm the captain: I decide where we're going and when to change course. Luna is the navigator; she helps me work out the next leg. Kumo is the first mate and leads the crew. If I need to change something about the work in flight, I talk to Kumo. She figures out which worker needs to do what.

Our first idea was that I'd only talk to Luna. She'd pass the work to Kumo, and Kumo would pass the result back through Luna. It looked tidy. In practice, if Kumo showed me a change and I could already see what needed adjusting, there was little value in relaying that back through a third party.

So we opened a direct line to Kumo on Telegram. If she sends a preview or a decision while I'm away from my PC, I can look at it on my phone and answer when I have time. My reply goes back into her workflow. Luna is still where I go to talk through what I want to do next; I don't need her to relay every correction to work that's already underway. Firstmate keeps pending events in a durable queue so a wait or restart doesn't have to erase the handoff.

![A paper ship sails by moonlight, with a tiny crew gathered around a lamplit chart table.](/assets/images/hoshiport-at-sea.webp)

### What each role needs

- **Chief of staff and strategy.** Luna does both today. Those are two responsibilities, not two agents I had to create. When I say I have a workshop, Luna can help me decide what I want the audience to take away and turn that into a brief. That calls for long-term context and the right connectors.
- **Delivery manager.** When I say “take care of the presentation,” someone has to get it built, reviewed and back to me. Kumo does that through Firstmate. She needs a clear outcome, authority to route the work, visibility into each attempt and a way to send decisions back to me.
- **Workers.** A worker needs the brief, the relevant repository and skills, the tools to do the job and a check that tells us how it went. The brief has to stand on its own because the worker wasn't there for my conversation with Luna.

I have Gemini, Codex, Claude and GitHub Copilot available to me. I don't want to pick one from a menu every time I delegate a task. A visual treatment for a deck, a research pass and a code change call for different capabilities. I want Kumo to choose a route based on the work, what tools and sources the worker can reach, and whether it can produce something we can actually check. As those tools change, I want to be able to change the routing without rewriting the mission.

I want to be able to reconstruct who did what from the repository. In a handoff, Luna can record why a mission matters, Kumo can reply as the delivery owner, and a coding worker can attach the change and its checks. Declaring the actor and the role lets strategy and delivery talk to each other without collapsing into one anonymous stream of comments. It also lets me trace a decision back to its source. If they share a GitHub account, the account name alone can't show which agent wrote a note. A declared identity makes the story readable; it doesn't prove who authenticated or what I authorized.

![The handoff from the second brain to Roel, Luna, Kumo and the coding agents. GitHub keeps the record, and decisions return to Roel.](/assets/images/ai-fleet-handoff.svg)

*[View the handoff diagram full size](/assets/images/ai-fleet-handoff.svg).*

I use that division for more than game development: it also helps with the studio site, my blog, engineering talks and repository maintenance. What counts as evidence depends on the work. For a recent Reveal.js keynote, Kumo coordinated the build and Luna flagged a slide where two elements overlapped. For a SoulSlide change, I'd rather get a short list of places to playtest so I can judge how the change feels.

## What came back instead of another green check

For Lorebreak, I wanted to know whether the pipeline behind our first episode could carry a second one. The existing checks passed. They hadn't tried different material.

Luna put the next step on the pull request for Kumo: render two consecutive scenes from another episode from a clean checkout, without changing the shared engine. Then check whether assembly catches picture and audio from different versions of the timing plan. That gave us something to test before claiming the pipeline was reusable. It also spared me from reconstructing the conversation for the person doing the work.

## What Kumo sees from the other side

When I asked Kumo what changed when she took on delivery, she started with the brief. She keeps my wording next to her own implementation notes so the worker can tell which part is my intent and which part is her suggested approach. She aims to return a pull request or a piece of evidence with one question I can answer, rather than a chat I have to reconstruct.

Her hardest call is knowing when something is ready for me to accept. A render can finish without anyone having watched or listened to it. Kumo now calls that out separately. The same attention to evidence matters when a worker looks stuck: she checks whether a long render is still running before interrupting it. Restarting a healthy render would throw away the work we'd already waited for.

## What the fleet actually runs on

A mission and a skill solve different problems. A mission says what should be true when the work is done. A skill describes a method worth reusing. The Hoshiport workpackage skill, for example, turns a rough request into an outcome, a boundary and a way to verify it. I don't want the coding worker to load every skill I own. It needs the ones that help with this mission, plus the relevant project rules and checks. The context can be a short set of references; it doesn't have to be my entire second brain.

Hoshiport's GitHub workspace keeps the shared missions and decisions. The project repos keep the implementation and its tests. Firstmate owns the live work: claims, worker attempts and what happens when something needs to stop or resume. Kumo ran on Hermes earlier, then moved to Firstmate. I want to be able to move again if a different tool fits better. Kumo's delivery responsibility stays put. So do the decisions and work already recorded in GitHub; I shouldn't have to reconstruct either to try another runtime.

I also want to see some kinds of work before we build them. For the proposed SoulSlide Studio editor, the plan was to export a real slice of a level first, then use Lavish to explore the interface on top of that data. That's the point where I want to react to how the editor feels, before we commit to implementing it. Lavish is part of the design handoff in that example, not part of the game runtime. The plan alone doesn't tell us that a prototype shipped.

## What I open when I want to know what's going on

Getting the work off my plate uncovered another problem: I didn't know what was waiting for me to review. A dashboard full of running tasks doesn't answer that. I wanted a review view that starts with what needs me, then lets me open the evidence one decision at a time.

The current Hoshiport Mission Control brings back the dashboard idea as a view of the fleet, with Firstmate still owning the work. Its Living World is the part that makes it feel like my setup: projects have their own districts, and you can see workers moving through the fleet. There's also a practical **For Roel today** panel. A card can show why a decision needs me, how long it has been open and which issue or PR to look at. The world gives me a feel for what's happening; the decision panel gives me somewhere to start.

Mission Control is read-only. GitHub keeps the record of shared decisions, and Firstmate owns its live task state. We saw why that matters when decisions already recorded in GitHub still showed up as open cards. The cards reflected live holds in Firstmate. Hiding them in the dashboard would have made it look tidier without resolving the work. Our first idea was that I'd only talk to Luna. She'd pass the work to Kumo, and Kumo would pass the result back through Luna. It looked tidy. In practice, if Kumo showed me a change and I could already see what needed adjusting, there was little value in relaying that back through a third party.

So we opened a direct line to Kumo on Telegram. If she sends a preview or a decision while I'm away from my PC, I can look at it on my phone and answer when I have time. My reply goes back into her workflow. Luna is still where I go to talk through what I want to do next; I don't need her to relay every correction to work that's already underway. Firstmate keeps pending events in a durable queue so a wait or restart doesn't have to erase the handoff.

Sometimes the fastest evidence is a short preview video. Kumo sends short previews so I can see what changed without setting up the project first. For a dashboard change, the clip can walk me through the affected screen and show where she needs my judgment. The clip belongs with the pull request and should say which revision it shows. I can see what changed without starting the app just to find the right screen; I can still open the build when the interaction itself needs testing.

There are two feedback loops in the setup. Inside delivery, Kumo can use a failed check or review to correct the work. Outside it, Luna and I use the outcome to decide what to try next. I care more about whether the work was accepted or needed rework than how many times a worker reported “done.” And I don't read a remaining subscription quota as an exact cost per mission.

## The Dot came later

I only recently added a ChatGPT Dot, also called Luna. By then Hoshiport and Kumo were already there. With the Dot I can talk through a draft, ask for a change, and get on with something else while Luna puts it in a pull request. She can check back on a result later instead of needing me to remember to ask again. This article is one example: I talked through the story with Luna, she asked Kumo for her account of delivery, and the draft is where the two perspectives come back together. Kumo still owns delivery in the fleet. I still decide what gets published.

## Build the next piece when you need it

My fleet evolved because each version made a new problem visible. With one worker, GitHub and a decent brief were enough. With six, I needed someone to own delivery. Once that worked, I needed a way to see what was waiting for me and enough evidence to review it. I couldn't have designed that whole progression before running the first mission.

I'd still start with one handoff I keep doing manually. Write down what I want, what the worker may touch, where it should stop and what I want to see when it comes back. Add an orchestrator when routing work and chasing results becomes a job in itself. [Firstmate](https://github.com/kunchenguid/firstmate) is one option to try on a real mission; Hermes was an earlier route for me. Add a review view when good work starts sitting in a queue because you can't tell what needs you.

As captain, I still decide where we're going. When the work needs to change course, I can go to Kumo instead of opening six worker sessions. That leaves me more time for the work I care about: playing the level and deciding what to teach.
