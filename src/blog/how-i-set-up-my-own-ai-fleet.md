---
title: "How My AI Fleet Evolved"
slug: "how-i-set-up-my-own-ai-fleet"
date: 2026-12-04
description: "My AI fleet began with a second brain. Here's how Luna became my chief of staff, where Kumo fits, and what I still do myself."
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

My AI fleet started with a second brain. I wanted to be able to pick up an idea a week later and remember why it mattered. These days the same setup helps me prepare talks, build games, run a studio and keep several repositories in shape. I didn't design it all upfront. Each new role came out of a handoff I was still doing myself.

## First I wanted somewhere to think

My second brain is a mix of Obsidian notes, a Kanban board and conversations with Luna. They do different jobs. A note lets me revisit a choice and the reasoning behind it. The board keeps a commitment visible. In a conversation I can still change my mind. I want to be able to talk through a half-formed idea without it turning into an assignment.

The useful thing about these records is that I can pick up the thread without relying on a chat remembering everything. When something actually becomes work for another person or agent, I write the decision and the relevant context into the place they'll look for it.

## Then I needed a chief of staff

Remembering an idea is useful. It doesn't tell me which of twelve open things needs my attention today. That's the role Luna grew into. In ChatGPT I use Luna to think things through; as a Dot, she can follow up on work, keep watch for decisions and turn an agreed direction into a brief. I want her to tell me when I need to choose, and give me enough context to choose well.

For a recent engineering talk, that meant turning our discussion into a storyboard with a specific visual direction: a single timeline that the deck actually zooms into, instead of slides that say “zoom.” Kumo built the Reveal.js deck. Luna then reviewed the rendered slides and flagged a visual collision on the pull request. My time went into deciding what I wanted to tell the audience.

## Then the work needed somewhere to go

I describe the division like this: I set the compass, Luna steers the ship, and Kumo makes sure it sails. Kumo coordinates execution through Firstmate. Codex and Claude Code can take scoped implementation work. GitHub is where the mission, branch, pull request and evidence come together.

![A handoff diagram showing the second brain, Roel, Luna, Kumo and the coding agents. GitHub keeps the record, and decisions return to Roel.](/assets/images/ai-fleet-handoff.svg)

*The second brain keeps context; GitHub records agreed work and the evidence it produces. [View the handoff diagram full size](/assets/images/ai-fleet-handoff.svg).*

That setup serves more than SoulSlide and Lorebreak. I use it across the studio site, my own blog, talks, content production and repository maintenance. The evidence looks different for each. A screenshot tells me more about a slide layout than a green build. In SoulSlide I still need to play a level to decide whether it feels right.

For Lorebreak, I asked whether the video pipeline behind our first episode could handle a second one. The pilot checks were green, but they hadn't tested different material. Luna put a concrete request on the PR for Kumo: render two consecutive scenes from another episode from a clean checkout, without editing the shared engine. Then check whether assembly rejects picture and audio from different versions of the timing plan. We could agree what would count as evidence before anyone claimed the pipeline was reusable.

## What I'd keep if the products changed

1. **A place for context and a place for commitments.** Keep exploratory notes separate from agreed work. Carry the relevant decision into the mission.
2. **A bounded mission.** Name the outcome, what's out of scope, what the worker can access and when it should stop. Set a limit on time and cost.
3. **A handoff with evidence.** Link the change, name the checks and call out what hasn't been verified. Pick evidence that fits the kind of work.
4. **An escalation with a decision attached.** If the agent needs help, I want to know what it needs decided and why. A queue of items to reread puts me back where I started.

When I add another agent, the question I ask is which handoff will get easier. If the answer is that I'll have one more chat to keep up with, I probably don't need that agent yet.
