---
title: Outpost Trainer
order: 2
kind: Hackathon game
summary: A swipe-to-decide browser card game about keeping a Moon base alive, built with a team of four over a weekend at the NASA Space Apps Challenge 2026.
role: Team of 4 — I built most of the UI and interaction layer
stack: [JavaScript, HTML, CSS, JSON]
when: November 2026 · NASA Space Apps Challenge, TRU Kamloops
links:
  - label: Play it
    href: /nasaProject/
  - label: See my commits
    href: https://github.com/Spillw4y/nasaProject/commits/main/
  - label: Code
    href: https://github.com/Spillw4y/nasaProject
---
<!-- DRAFT: written by Claude from the repo's commit history. Rewrite it in your own words before publishing. -->
<!-- "Play it" runs from Luke's fork (WalshCodes/nasaProject); the original repo is Spillw4y/nasaProject. -->

## The idea

You run a lunar outpost. Each card is a decision from your crew: book the comfortable launch or the one with extra armour, ration food or risk morale. Swipe left or right to choose. Every choice moves four meters (power, food, life support and shielding), and if any of them hits zero, the outpost is lost. Story quests unlock as you go, ending in a victory sequence if you survive.

## My part

The team split the work between story writing, card data and art, and the game itself. I took the front end: the interaction, the layout and most of the game script. By lines of code added, I wrote about 80% of the project's HTML, CSS and JavaScript; the commit history is public if you want to check.

- **The swipe.** Cards follow your finger or mouse using pointer events with pointer capture, tilt as you drag, and preview the choice on that side. A drag only counts once it passes a quarter of the card's width (at least 100px), so small wobbles don't make decisions by accident. Arrow keys do the same thing for keyboard players.
- **The meters.** Each resource icon fills up based on a CSS variable, and pulses red when it drops below 25 so you notice before it's too late.
- **Data-driven cards.** All 72 cards live in one JSON file, with each choice's effects and the card it unlocks. Teammates could write and rebalance story without touching code.
- **The finish.** Mission pop-ups, the game-over and victory scenes, and, late on day two, a refactor of the whole game script into numbered sections, plus a round of difficulty balancing after we found the game was too easy.

## What I learned

Four people committing to one `main` branch over two days means a lot of merge commits. Next time I'd agree on file ownership up front and move the card logic out of the UI code sooner, since that refactor was the thing I most wished I'd done on day one.
