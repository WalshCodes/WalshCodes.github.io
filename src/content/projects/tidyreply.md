---
title: TidyReply
order: 1
kind: Web app
summary: A dashboard that helps local businesses keep up with their Google reviews, with AI-drafted replies that a person approves before anything is posted.
role: Solo — product, design, front end, back end
stack: [Next.js, TypeScript, Supabase (Postgres), Claude API, Vercel]
when: Fall 2026 – present
links:
  - label: Try the demo
    href: /demos/tidyreply/
  - label: tidyreply.ca
    href: https://tidyreply.ca
---
<!-- DRAFT: written by Claude from the repo and our planning chats. Rewrite it in your own words before publishing. -->

## The problem

Small businesses know reviews matter, but answering them is the job that always slides. Owners are busy, a bad review is stressful to reply to, and a careless reply on a public page can do more harm than saying nothing. I wanted a tool that makes replying fast without ever taking the owner's judgement out of the loop.

## What I built

TidyReply pulls a business's Google reviews into one dashboard: average rating, what's waiting for a reply, and what's already been answered. For any review, the owner can ask for an AI-drafted reply, edit it, and then approve it. Only after approval does the reply get posted to Google.

It's live at tidyreply.ca and invite-only. Each business gets its own login with authenticator-app two-factor authentication.

## Decisions worth explaining

**Nothing posts without a human.** This was the first rule and it shaped the whole design. In the codebase, only two functions can change anything on Google (post and delete), both require an explicit approval flag, and both run on the server behind a confirm screen. Background syncs and scheduled jobs can read reviews but can never call them.

**Built against a fake Google first.** Google's Business Profile API needs approval, and that took a while. Instead of waiting, I put every Google call behind one `ReviewsProvider` interface and wrote a fake provider that generates realistic reviews. The whole app was built and tested against the fake, then the real Google provider slotted in behind the same interface.

**Guardrails the AI can't remove.** Every business gets two locked rules (never invent private details, never offer anything in exchange for changing a review) plus editable baseline rules like "never admit fault". The database itself blocks edits to the locked rules. The review text is passed to the model as data, with instructions never to follow anything written inside it, so a review can't hijack the reply.

**Multi-business from day one.** Each business only sees its own data, enforced by Postgres row-level security on every table, not just checks in the UI. AI usage is capped per business per day, counted atomically in SQL so it can't be raced.

## How I know it works

380+ automated tests: unit tests for the logic, database tests that try to read across businesses and must fail, and Playwright end-to-end tests with automated accessibility checks.

## What I'd do next

- A tone/voice setting per business, so replies sound like the owner rather than a generic polite assistant.
- Better reporting: response time and rating trends over months.
