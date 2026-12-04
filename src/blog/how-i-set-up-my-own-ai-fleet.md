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

I didn't set out to build an AI fleet. I wanted somewhere to think out loud and a way to come back to an idea without starting from scratch.

Take teaching. I told Luna it was something I really wanted to do, then asked her to put it on my Kanban as an opportunity. It's a small example, but the distinction matters to me. I hadn't signed up to give a course or asked an agent to go find clients. I'd figured out that something mattered to me and wanted it somewhere I'd see it again.

That was the appeal of a second brain. I use Obsidian for notes I want to return to, Kanban for things I want to keep in view, and conversations with Luna for ideas I'm still forming. If every conversation ended with a list of tasks, I'd stop bringing half-formed ideas to it. I still want to choose when a conversation becomes work.

## From second brain to chief of staff

Once I had a place to put things, the harder question was what deserved my attention. A longer list wasn't going to tell me that. I wanted Luna to come back with a question I could actually answer: does this need my judgment, or can someone else take it from here?

That's what I mean by chief of staff. Luna helps me turn a decision into a brief and comes back when there's something I need to choose. That role started in my regular ChatGPT conversations. I can still have a conversation just to see where it goes.

Meanwhile, coding agents were getting better at finishing sizeable chunks of work. I'd still take a user story, pass it to an agent, look at the pull request and explain the next step. I could put more work through that setup, but every handoff still needed me. At one point I put it less politely: I was the bottleneck.

## Where Hoshiport comes in

Hoshiport gave me somewhere to try a different division of work. I describe it like this: I set the compass, Luna steers the ship, and Kumo makes sure it sails.

When I choose a direction, Luna can help turn it into a GitHub mission: what should be different when we're done, what's out of scope and how we'll know it worked. Kumo coordinates execution through Firstmate and can hand implementation to a worker such as Codex or Claude Code. The pull request is where the result, the checks and the remaining questions come back together. The brief has to stand on its own because a worker reading the issue wasn't there for my conversation with Luna.

![The handoff from the second brain to Roel, Luna, Kumo and the coding agents. GitHub keeps the record, and decisions return to Roel.](/assets/images/ai-fleet-handoff.svg)

*[View the handoff diagram full size](/assets/images/ai-fleet-handoff.svg).*

I use that division for more than game development: it also helps with the studio site, my blog, engineering talks and repository maintenance. What counts as evidence depends on the work. For a recent Reveal.js keynote, Kumo built the deck and Luna flagged two overlapping elements in the rendered slides. For a SoulSlide change, I'd rather get a short list of places to playtest so I can judge how the change feels.

## What came back instead of another green check

For Lorebreak, I wanted to know whether the pipeline behind our first episode could carry a second one. The existing checks passed. They hadn't tried different material.

Luna put the next step on the pull request for Kumo: render two consecutive scenes from another episode from a clean checkout, without changing the shared engine. Then check whether assembly catches picture and audio from different versions of the timing plan. That gave us something to test before claiming the pipeline was reusable. It also spared me from reconstructing the conversation for the person doing the work.

## The Dot came later

I only recently added a ChatGPT Dot, also called Luna. By then Hoshiport and Kumo were already there. The Dot gives Luna's follow-up work another place to happen: a task can stay open while I'm off doing something else, and I can hear back when there's a result or a decision. I'm still working out which things are worth that kind of follow-up.

## What I'd build first today

I'd start with a handoff I keep doing manually. I'd put the relevant decision in the brief, give the worker a clear stopping point and a limit on time and cost, and say what evidence I want back. If it needs my help, it should come back with a decision I can make, rather than a list of everything it tried.

I'm still the one who has to decide whether a level is fun or what I want to teach. Those are the parts I wanted more time for in the first place.
