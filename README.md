# LaunchKit Radar

Daily App Builder run for 2026-03-16.

## Chosen trend

**AI-native launch tooling for indie builders and agent workflows**

### Why this looked real, not random

The research pass surfaced the same pattern from multiple source types within the last week:

- **Product Hunt / product sites:** OpenHunt pitched itself as an AI-native launch layer for the post-algorithm internet, and Docket positioned itself around indie devs plus AI agents.
- **Blogs / explainers:** Gumloop and Awesome Agents both highlighted agentic workflow tooling and AI workflow automation as active categories.
- **Open-source / community coverage:** multiple writeups referenced new AI agent and multi-agent projects trending on GitHub, showing sustained interest in AI-native builder tooling.

I filtered out trends that were too broad to ship in a day (general AI agents, multi-agent prediction engines, enterprise workflow automation) and kept the slice that is both timely and buildable fast: **launch planning and messaging for indie builders shipping with AI-heavy workflows**.

## Problem

Builders launch in many places at once (Product Hunt, HN, Reddit, indie communities), and the same positioning work gets rewritten repeatedly.

## Solution

LaunchKit Radar turns a short product description into:

1. A trend-fit score
2. Three launch angles
3. A practical checklist
4. Channel-ready copy for Product Hunt, Hacker News, and Reddit

## Core features

- **Trend-fit scoring:** lightweight heuristic score based on builder / launch / workflow signals
- **Launch angles:** instantly generates three positioning angles
- **Channel copy + checklist:** gives ready-to-edit launch copy and an execution list

## Scope cuts

- No authentication
- No database
- No external LLM or social APIs
- No one-click publishing or analytics sync

## Tech

- React + Vite
- Vitest
- ESLint

## How to run

```bash
npm install
npm run dev
```

## How to test

```bash
npm run test
npm run build
npm run lint
```

## Notes

This is intentionally a fast, local-first MVP optimized for same-day shipping.
