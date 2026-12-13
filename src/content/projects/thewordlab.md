---
title: TheWordLab
order: 3
kind: Android app
summary: An Android app with three word games, built by a team of three. I built the Wordle-style game and the shared results and high-score screens.
role: Team of 3 — Wordle game, Results and High Scores screens
stack: [Java, Android Studio, XML layouts, SharedPreferences]
when: Fall 2026 · COMP 2610 Mobile Application Development
links:
  - label: Code
    href: https://github.com/WalshCodes/TheWordLab
---
<!-- DRAFT: written by Claude from the repo. Rewrite it in your own words before publishing. -->

## The project

TheWordLab bundles three word games into one Android app: Wordle, Hangman and Word Unscramble. Each of us owned one game, and the app shares a home screen, a player profile, a results screen and high scores.

## My part

I set up the repo, built the Wordle game, and built the Results and High Scores screens that all three games hand off to when a round ends.

## The interesting bit: scoring duplicate letters

Wordle's colouring looks simple until a guess has repeated letters. If the answer is `PLANT` and you guess `APPLE`, only one `P` can be marked as "in the word": the answer only has one.

I kept the game logic in a plain Java class (`WordleGame`), separate from the Android screen, and scored each guess in two passes:

1. Mark exact matches (green) and count every letter of the answer that wasn't matched.
2. For the rest, mark a letter yellow only if there's still an unmatched copy of it left in that count, and use the copy up.

Keeping it out of the Activity meant I could construct a game with a chosen answer and test tricky guesses directly.

## Other details

- Answers come from a list of real past Wordle words, and guesses are checked against a separate list of valid words, both loaded once from raw resources.
- Scores and player preferences are saved on the device with SharedPreferences, so high scores survive closing the app.

## What I'd do next

Turn the hand-run checks into proper JUnit tests for `WordleGame`, especially the duplicate-letter cases.
