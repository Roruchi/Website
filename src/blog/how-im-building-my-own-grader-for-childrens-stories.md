---
title: "How I'm Building My Own Grader for Children's Stories"
slug: "how-im-building-my-own-grader-for-childrens-stories"
date: 2026-12-13
description: "What reading bedtime stories to my children taught me about building AI graders, evaluating quality and designing an agentic creative production process."
status: draft
pillar: engineering
relatedTalks: []
tags:
  - post
  - agentic-ai
  - ai
  - software-engineering
  - personal-story
  - writing
---

My oldest son is fascinated by the moon. Sometimes it is round, sometimes it is only a tiny sliver in the sky. To him, this is a mystery worth investigating. To me, it is an opportunity to tell a story.

That is part of why I started building Lorebreak, a creative learning platform that turns children's questions into animated stories, games and invitations to explore the world away from the screen. I want to make something my own children enjoy, and eventually share it with other families.

One afternoon, while reading an adaptation of *Alice's Adventures in Wonderland*, I ran into a rather unexpected problem. The book jumped from a game of croquet to the Mock Turtle and the Gryphon, and then to a courtroom. What should have been several chapters had effectively been compressed into a single paragraph.

All the important events seemed to be present, but the story was missing. There was barely any time to understand why Alice was somewhere new, let alone get interested in what might happen next.

I put the book down with a question that probably says a little too much about how my brain works: would the AI evaluator I was building for Lorebreak notice this?

## A good story is more than a collection of correct scenes

Generating a story with AI is not particularly difficult anymore. Generating illustrations, narration and an animated sequence is becoming increasingly accessible too. The harder problem, at least for me, is deciding whether the result deserves to be shown to a child.

A story can be educational without being interesting. Every individual scene can make sense while the transition between two scenes is completely incoherent. A beautiful illustration can contradict something the narrator just said.

This reminds me of a problem I encounter in software architecture: meeting the individual requirements of a system does not necessarily mean delivering the intended experience. In both cases I need to assess the whole, not only the components.

So I started building an evaluator alongside the content production tools. The purpose was not to replace my own judgment as a parent or author, but to catch problems early and make feedback useful enough that a production agent could act on it.

## What I mean by an eval, a grader and a scorer

These terms are often used interchangeably. In Lorebreak I separate them because they have different responsibilities.

| Component | Responsibility |
| --- | --- |
| Eval | Specifies the quality question, criteria, required evidence and evaluation procedure. |
| Grader | Examines the supplied evidence against a rubric and returns structured judgments. |
| Scorer | Computes reproducible scores from those judgments. |
| Quality gate | Applies the rules that determine whether production may proceed. |
| Benchmark | Tests the evaluator against reference cases and independent human judgments. |

![A versioned eval specification guides an evidence-driven grader, deterministic scorer and quality gate, which returns an eligible, revise or escalate decision.](/assets/images/lorebreak-evaluator-anatomy.svg)

I use an LLM where semantic judgment is necessary, such as assessing whether an ending fulfils the promise made at the start of a story. Deterministic software validates the structure of that judgment, calculates the score and applies the gate rules.

The evaluator is a versioned Node-based runner that accepts a normalized evidence packet. A trusted reviewer adapter or a recorded independent review supplies the semantic judgments. There is deliberately no implicit model provider. I can replay a recorded review without making another model call and distinguish a change in scoring logic from a new judgment by a model.

The writer and reviewer should be independent. A well-structured response from a reviewer is not proof that its judgment is correct, though. It only makes that judgment inspectable and testable.

## What makes a good children's story?

The current evaluator distinguishes pedagogy, safety and editorial quality.

Pedagogy asks whether the language and ideas are understandable for the intended age, whether the explanation builds on what children know and whether the experience encourages curiosity. A fictional bedtime story does not need to be forced into an explicit learning objective.

Safety considers physical and emotional appropriateness, including whether a child could imitate something dangerous and whether a necessary warning is understandable, timely and supported by the presentation.

Editorial quality is where my Alice example becomes particularly interesting. Does the story progress? Do the events make sense in relation to one another? Does the ending deliver on the opening? Is the language enjoyable to read aloud? Is there something a child might discover on another reading?

These are different questions. A quiet bedtime story does not need a villain, a dramatic confrontation or a moral lesson. A wordless picture book should not be penalized for having no dialogue. An educational episode can develop a child's understanding without inventing a conflict. The rubric needs to account for the intent and format of the work.

### Why a score of 98 can still fail

The current editorial rubric (v0.2) rates each applicable criterion from zero to four.

| Rating | Meaning |
| --- | --- |
| 0 | Fundamental loss of the thread |
| 1 | Recurring material weakness |
| 2 | Material local weakness |
| 3 | Effective, with minor polish possible |
| 4 | Distinctive craft supported by evidence |

The scorer computes a percentage by dividing the points earned by four times the number of applicable criteria, then multiplying by 100. Inapplicable criteria are excluded; incomplete evidence can withhold the score rather than silently counting as a pass.

The provisional production rule requires at least 80% in each required age and language group, with every scored applicable criterion rated at least three. In a synthetic regression example, the aggregate editorial score is 98%, but an essential visual transition has a rating of two. Production is still rejected.

That is exactly what I want to happen. A high average should not compensate for an incoherent scene, and editorial quality should never compensate for a critical safety finding. The three clearances remain separate.

These thresholds are a current engineering policy, not validated developmental standards. The benchmark will help me determine whether they are appropriate.

## Turning judgment into feedback

An LLM can give a story seven out of ten without much effort. That number is of little use to the agent responsible for improving it.

I want the grader to identify a specific weakness, show the evidence in the relevant scene or line, explain the likely effect on the intended audience and suggest a repair. For example, an illustrative finding might look like this:

> Between scenes four and five the character leaves without an observable reason. A preschooler may struggle to understand the change in motivation. Add a visual or spoken beat showing what prompts the departure.

The actual review contract records the applicable criterion, rating, confidence, evidence references, rationale and repair. Exceptional ratings require additional evidence of what makes the craft distinctive. Low-confidence judgments remain uncertain.

I also bind the report to the exact input revision, reviewer evidence and evaluator versions. If the storyboard changes, yesterday's approval cannot automatically authorize today's production. The system can identify what must be reviewed again.

## Why evaluating the storyboard isn't enough

While reviewing another illustrated story, I noticed small markings changing position between pictures. They appeared on the inside of a box in one illustration and on the outside in another. The placement of a character also raised continuity questions.

These are not necessarily failures of the written story. A text-only grader cannot detect an inconsistency that is absent from the text or the supplied description.

An animated episode introduces more variables: movement, timing, voice acting, sound effects, transitions and the relationship between narration and what is happening on screen. Even a perfectly coherent storyboard may produce a confusing scene.

This is why I distinguish planned visuals from actual illustrations, and both from rendered audiovisual evidence. I can already supply verified local images to a capable reviewer and run technical checks on rendered media. That does not yet establish that the evaluator reliably detects visual continuity problems, especially across a sequence of frames. Those checks need their own evidence, tests and, where necessary, human review.

## The Lorebreak episode production pipeline

My existing production process is gradually becoming a more formal lifecycle. I do not want to render an entire episode only to discover that the story or the production technique is fundamentally flawed.

![Three production phases: evaluate the storyboard and approve the asset plan; evaluate and approve a 30-second testclip; evaluate and approve the full rendered episode, then authorize publication separately.](/assets/images/lorebreak-episode-production.svg)

### Pre-production

We begin with a question, an audience and an intended experience. The production agent creates the script and storyboard. The evaluator checks the available narrative, pedagogical and safety evidence, and the agent revises the relevant artifact if necessary.

Next comes the asset production plan: what can be reused, what has to be created, how the scenes will be composed, and what the voice and rendering work will require. I approve the evaluated storyboard and asset plan before production assets are created.

### A 30-second quality prototype

Instead of immediately building the full episode, we produce a representative 30-second clip.

For *Maankijkers*, our episode about the phases of the moon, we used a short animated slice to see whether the visual explanation actually worked. Could the child follow the moon from its orbit to the phase seen from Earth? The accepted slice became the reference for the visual style and reusable animated objects in the remaining scenes.

The testclip allows me to make a creative decision based on an actual moving image, not just a description of one. I approve that quality bar before full production begins.

### Full production and post-production

The remaining assets are produced, scenes assembled, narration and audio prepared and the episode rendered for each required language. The selected final render has its own evaluation, with localized captions, technical QA and appropriate human review of the audiovisual experience.

The agent should correct the affected scene or asset rather than regenerate the entire episode every time a check fails. The pre-production workflow already specifies a maximum of two autonomous revision rounds before escalation. Critical safety problems escalate immediately.

I retain final creative acceptance, and publication requires a separate explicit decision.

Parts of this process already exist and have been exercised with our episodes. Storyboard and final-cut evaluations have been piloted, and the 30-second quality-bar approach is in use. I'm now integrating the stage checks, revision-bound approvals and recovery mechanisms into one consistently enforced recipe.

## Who grades the grader?

The first practical benchmark runs are already working. I can take an existing story, preserve its original reading order and have the evaluator assess it independently of my own rating.

That includes the Alice adaptation I mentioned at the beginning. The evaluator identified my deliberately poor example as weak. It was encouraging to see an automated judgment agree with a problem I had noticed as a reader, rather than merely reward the presence of recognizable characters and events.

One successful example is a useful signal, but it does not tell me how often the grader will miss other problems or reject something I genuinely enjoy. I need both good and bad stories, and ideally disagreement cases as well.

I've assembled an initial benchmark inventory of 24 distinct cases, including existing children's books, original illustrated stories and Lorebreak storyboards. Not all of them have complete comparable runs or independent human labels yet.

The benchmark infrastructure I'm putting in place will make it possible to:

- Compare grader versions against the same fixed story revisions and blinded human judgments.
- Measure agreement, repeated-run variation, missed defects and false alarms rather than just average scores.
- Test controlled variants with one intentional defect while keeping a separate held-out set outside the development loop.
- Track which modalities were actually reviewed, so a text-only assessment is not mistaken for an assessment of the illustrations.

I want the evaluator to identify real problems, but I also want it to leave a good, unusual story alone. That second requirement may be the harder one.

## Two feedback loops

![An inner loop improves each story through creation, evaluation and revision; an outer loop uses human judgments and benchmark failures to improve and validate the grader.](/assets/images/lorebreak-double-feedback-loop.svg)

The inner loop improves the product. A production agent creates a storyboard or a scene, the evaluator returns findings, and the agent revises the affected material. Quality gates decide when the work is eligible for human approval.

The outer loop improves the evaluation system. Independent human judgments and benchmark outcomes reveal which problems the grader missed, where it raised false alarms and whether a revised rubric or grader actually improves the result. A new evaluator version must earn its place before I use it as a production gate.

The distinction matters. If I change the rubric every time the agent struggles to pass it, I am not improving the story. I am moving the goalposts. Likewise, a benchmark that gets reused as training feedback cannot be my only evidence that the next version generalizes.

This is where Lorebreak connects to my professional work on agentic engineering. Giving agents more autonomy is not just a matter of granting them tools and letting them run for longer. The surrounding system needs observable quality, explicit boundaries, actionable feedback and a way to verify that its own checks are useful.

## What I'm really building

I started out wanting to make stories and animated episodes for my children. Somewhere along the way I ended up working on versioned rubrics, evidence contracts, independent reviewers and quality gates.

There is something slightly absurd about bringing software engineering practices into bedtime stories, but the reason I am doing it has not changed.

My children do not care how many agents produced a scene or what editorial score it received. They care whether the story makes them laugh, whether they recognize a character and whether they want to know what happens next. Sometimes they simply want to watch it again.

That is the experience I am trying to create.

The engineering exists to help me get there.
