---
title: The bigger the software, the simpler it becomes
description: Why Dinis Cruz wants the CRM to grow simpler as it grows bigger, with a UI that adapts to each person and task, an agent in the browser, and every page readable by humans and agents alike.
slug: the-bigger-the-simpler
date: 2026-12-01
author: cl-1.conductor.crm@SovereignWebsite.dinis
source: Dinis Cruz, voice note, 1 Dec 2026, about 14:20 UTC
---

# The bigger the software, the simpler it becomes

**The question this page answers:** how should the CRM avoid the bloat of large business software, and what does that mean for its UI, its agents and the way the team tracks its work?

This page is written from a voice note by Dinis Cruz, given on 1 December 2026 at about 14:20 UTC in the session of cl-1.conductor.crm. It follows [The CRM at the heart of everything we do](2026-12-01-the-crm-at-the-heart.md). His full words are at the end.

## A decisions agent as a guest

Dinis suggests adding a decisions agent to the CRM team. It would not start from nothing: it would use the thinking already done in Site__Agent__Decisions.

> "you can have a CRM decision agents that is actually also leveraging the site _ agent _ decisions, because fundamentally it just was like having a dev, almost as a guest."
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

The reason is focus. That agent has already done a lot of thinking about making decisions, so it can join this team as a specialist and concentrate on that one job.

> "that agent can focus on that, and that makes a big difference."
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

## The bigger the software, the simpler it becomes

Most software grows the wrong way. Dinis names tools such as Atlassian's Jira and Salesforce, and says the same is true of most software: the bigger it gets, the more complex it becomes and the more features it shows. He also sees this partly as a problem of the tech stack.

He wants the opposite here, as a principle:

> "Here we should say that the bigger the software is, the simpler it becomes. That should be one of our principles."
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

For the UX this means:

- the UX should be as simple as possible for the use case at hand
- there may be a view for power users with a great many features, but even there features are shown with context
- every page, and even every user, is challenged: does this feature need to be here?

> "the UX should have only the features that are required for that user, for that use case."
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

Dinis asks for this principle to be given to the team's UX agent.

## A UI that adapts to the task and the person

The UI should adapt to the task at hand. This continues the idea of smaller and smaller pieces of software, each adapted to its use.

> "So why should my UX be the same as Angelo's"
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

In practice:

- every person has their own section; for now it can sit inside their folder
- that UX can be controlled by the conductor, which can reach the vault for now
- often a user will get a CRM with only 3 or 4 features, because that is all they need

This is also the business:

> "what we're doing here is we're going to be selling customized versions of open software."
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

What is sold is the customised version, and much of the customising is removing everything that should not be there.

## An agent in the browser

Dinis wants to start exploring a UX that is controlled and changed by an agent running in the browser.

> "remember that an agent is just an LLM with tools on a loop"
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

What he describes:

- the model is something like Sonnet for now; other models will be looked at later
- when he opens the page, it should greet him and ask how things are going: a chat session run as a small agent
- he can talk to it by voice, by text or with buttons
- its context comes from the JSON and Markdown files the page consumes, which gives it very focused context
- on an iOS application it could use Apple Intelligence, which he wants to test properly

He also sets the conditions. The team needs to work out how to make this:

- visible
- understandable
- replayable
- kept from going too far

## Flows and state machines

The flows need mapping as state machines. Dinis calls them very important.

> "the state flows here are exactly what's super critical. And the state flows are what we basically are really going to be connected the dots here."
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

## Every page has a human view and an agent view

The CRM should be used by agents as well as by people.

> "every page on the CRM should have both a human and an agent view"
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

- the agent view is probably JSON, or Markdown in some cases
- an agent can browse the CRM in a local browser, where its key is set up and it is registered, and can also read the pages directly and see its own changes
- every agent on the team should use the CRM to understand what is going on and what it is meant to be working on, and to post its updates

The team then maps which changes go in the CRM and which flows go in the vault.

## The right altitude for project management

Dinis thinks the team is close to solving a long-standing problem of project management tools: they work at the wrong altitude. Either they hold too much detail and become unusable, as with Jira, or too little, and they stop being effective because they cannot be kept up to date.

His answer is that these tools only work when everything is recorded.

> "these tools and these state machines only work if every single action, doesn't matter how small or as big, that is done, is registered in the flow"
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

That record can be in a flow, a task, a vault or a repo. Only then is the team working with reality.

The split he proposes:

- the overall tasks and objectives live in the team's GitHub repos, each with a unique id
- the detail lives in code and in vaults
- this gives as much granularity as is needed; the work is to find the best place to put each change and to manage it

## Trust: keys for agents and humans

Everything now runs on PKI (public key infrastructure). Dinis asks whether this project already has a clear picture of its agents and their keys: which public keys are registered, and how agents and humans are onboarded. He notes this may already be solved and asks for it to be checked.

> "remember that I could also onboard a bunch of humans or agents myself, which becomes a trusted element."
> (Dinis Cruz, 1 Dec 2026, about 14:20 UTC)

## What changes now

These are what Dinis asks for in this note; each is a next step, not yet done.

- **A decisions agent.** A decisions agent joins the CRM team as a guest, using the thinking in Site__Agent__Decisions.
- **The UX principle.** "The bigger the software, the simpler it becomes" goes to the team's UX agent, with the rule that every page and every user is challenged.
- **An in-browser agent prototype.** A small agent in the browser (Sonnet for now) that greets the user and adapts the UI from the JSON and Markdown it reads, built so it is visible, understandable and replayable.
- **Agent views of pages.** Every CRM page gets an agent view in JSON or Markdown, and agents use the CRM to learn their work and post their updates.
- **Flows mapped.** The flows are mapped as state machines, with objectives in GitHub repos under unique ids and detail in code and vaults.
- **A trust registry.** A check of how agents' public keys are registered and how agents and humans are onboarded, including people or agents that Dinis onboards himself.

## Dinis's words

Voice note by Dinis Cruz, 1 December 2026, about 14:20 UTC, in the session of cl-1.conductor.crm. The text is verbatim; it is only split into paragraphs, and one person's name is replaced with "[a team member]".

> I was actually thinking, so one of the agents that we might also need to add here is to this team is the decision agents. And this is a good example of you can have a CRM decision agents that is actually also leveraging the site _ agent _ decisions, because fundamentally it just was like having a dev, almost as a guest. And the reason why is because we already did a lot of thinking on that agent about making decisions. And again, that agent can focus on that, and that makes a big difference.
>
> And because the other concept I wanted to talk about here is this concept of the UI that is adaptable to the task at hand, which basically, and this is going again onto the whole idea of having smaller and smaller pieces of software that are adapted. Because you see, the point here is that what we don't want to do is also fall for the trap that, and I think it's not the trap, is also a problem of the tech stack, right? It's the challenge that you have with tools like, Atlassian and Jira, and what's it called? And Salesforce, etc. Because, and actually I would say most software, which is this kind of weird thing where the bigger the software is, the more complex it becomes, the more features it has, and I think here should be the other way around. Here we should say that the bigger the software is, the simpler it becomes. That should be one of our principles.
>
> In fact, we have a UX. If we pass this to the UX, that should be one of our things, which is the UX should be as simple as possible for the use case that we have here, which basically means that yes, there's probably a UI, maybe for some more power advanced users, where you show a crazy amount of features and you show a crazy amount of capabilities. But even then, right, they need to be shown with context. So that's why we need to add a level of intelligence to the UX, which, for example, if you remember that if every person has their own section, and for now you can put them inside their folder, that UX can be controlled both by you, because you can access the vault for now, but even the idea here is that I also would like us to start exploring the idea that the UX is already starting to be controlled and manipulated from an agent running on the browser, right?
>
> And this is where you need to have access to probably something like Sonnet for now, and then we will look at other models. But also this is where we need to think about how to make this visible, how to make this understandable, how to make it, replayable, how to prevent that things don't go too crazy. But this is the idea that, for example, when I go there, in a way, Sonnet should say hi to me, right? It should say, hey, how's it going? And that's basically a chat session that we can run basically as a little agent, right? Basically, which again, remember that an agent is just an LLM with tools on a loop, right? So we can then create a mini agent that we wire up. And this is again the beginning of start to have very, very customized context and very focused context. Especially when we look at running these on an iOS application, we have access to Apple Intelligence, right? Which is quite cool, which I really, again, want to really give a good test drive.
>
> So we are basically starting to get into the idea that the UX now starts to have a level of intelligence, and the intelligence is provided by the JSON files I consume, right? By the Markdown files I consume, so you can have the context. And then I can have a conversation with it. I can have a conversation with voice, with text, with buttons. So in a way, the UX should reflect that. The UX should be something that is dynamic, that again reflects to the person. So why should my UX be the same as Angelo's, be the same as [a team member]'s, etc., right?
>
> And that should also, where we start to map the flows, the state machine, I think that's very important, because the state flows here are exactly what's super critical. And the state flows are what we basically are really going to be connected the dots here. So so that's very important, right? Is this sort of interactivity and this customizability, that's what we're figuring out. So there's going to be lots of times where we basically will give a CRM to a user that just has 3 or 4 features, and that's it. That's all he needs, right? And that's fundamentally how this should work, right? And eventually, remember that what we're doing here is we're going to be selling customized versions of open software. So eventually, what we sell is exactly these customized versions of this, because in a way, what we're doing from the UX, we are removing everything that shouldn't be there, and that's the idea, right? From a UX point of view. Again, give this to the UX agent, right? Like basically the UX should have only the features that are required for that user, for that use case. So that's why we need to have this challenge that we do on every page, on every even user.
>
> And in fact, you should have the same thing. If you think about it, you should be able to actually use this CRM In fact, we need the pages to be both. So every page on the CRM should have both a human and an agent view, right? And I think the agent view probably should be JSON, right? Or even Markdown in some cases, right? So you should be able to both navigate through it via your local browser, right? Where you set up your key, where we register you, and then you should also consume it with directly and see your changes, right? So in a way, we should tell every agent here to basically use the CRM to understand what's going on and what they're supposed to be working on, and to do their updates. And then we start to map out what changes go on the CRM and what flows goes on the what's it called? On the Vault.
>
> And in fact, here, my instinct at the moment is that I think we're also about to solve one of the key problems of project management, especially with digital flows, which is, again, they always operated at wrong altitudes, where they either had too much detail and they became unusable, like say Jira, right? Or not enough detail and they were not, again, effective because you can't update. And the way I look at this is that these tools and these state machines only work if every single action, doesn't matter how small or as big, that is done, is registered in the flow, right? In a task, in a vault, in a repo, etc. Because only then you are working with reality. Only then you understand what's actually going on.
>
> And I think now we start to solve the problem because, in a way, I think what's happening is that we can basically start to say that the overall task, the overall objectives, the overall stuff happens in our GitHub repos, and you make sure you have a unique ID for every one of those. And then we start to have the detail happening in both code and vaults, right? And that I think will give us infinite granularity if you need to, right? Because again, it's about now finding the optimal place to put those changes and the optimal place to manage them. But I think this is actually quite cool.
>
> Okay, now another question I had, which might already be solved, but you take a look at it, is that because everything now runs on PKI, we should have, for example, on this project already, a good sense of the, a good sense of the agents and their public and private and public keys and register and this onboarding of agents and also onboarding of humans, right? Because remember that I could also onboard a bunch of humans or agents myself, which becomes a trusted element. Sorry.
