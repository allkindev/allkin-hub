# Allkin Hub

Ready-made agents, integrations, competences and services for [Allkin](https://allk.in).

Everything here is published by Allkin, and every Allkin reads it: there is nothing to set up.

## Agents

A model of agent whose role is already written: a developer, a writer, a researcher, a
secretary, a project manager, and more.

In Allkin, press **+** above the list of your agents and choose **Models**. Pick a model, read
what it does and what it asks for, then press **Use this model**. You decide what the agent may
do, from its page.

## Integrations

An integration adds something to Allkin: a notepad, a terminal, a search engine of your own, a
bridge to Telegram or to Home Assistant, and more.

In Allkin, open the **Integrations** page and press **Add**. Pick an integration, read what it
does and what it asks for, then install it. An integration gets only the rights you grant it,
from its page.

## Competences

A competence is a piece of know-how an agent picks up when a task calls for it: writing a clear
e-mail, taking meeting notes, planning a project, reviewing code, looking after a server, and
more.

In Allkin, open the **Competences** page — or the page of an agent — and give the agent the
competences you want. Allkin fetches them at that moment; there is nothing else to install. A
competence teaches an agent how to do something. It never lets the agent do more than you
already allowed.

## Services

A service connects your agents to something outside Allkin — a website, an application, an
online account — so they can use it for you.

In Allkin, open the **Services** page and press **Add a service**: the ones offered here are in
the list. Connect it with your own account, then give it to the agents that need it, from their
page. An agent uses only the services you gave it.

## What is where

| Folder | What it holds |
| --- | --- |
| `agents/` | The models of agents |
| `plugins/` | The integrations |
| `skills/` | The competences |
| `services/` | The services |

`catalogue.json` lists all of it, and `catalogue.json.sig` is its signature: Allkin reads
nothing from here without it.
