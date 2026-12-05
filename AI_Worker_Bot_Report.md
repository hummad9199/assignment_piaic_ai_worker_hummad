# AI Worker Bot

_Project report · PIAIC AI Worker assignment · Hammad (hummad9199) · December 2026_

---

## Overview

AI Worker Bot is a simple chat assistant that runs in the web browser. It helps with small everyday tasks such as keeping a to-do list, doing math and telling the time. It needs no installation and no API key.

## Links

- Live website: https://hummad9199.github.io/assignment_piaic_ai_worker_hummad/
- Source code: https://github.com/hummad9199/assignment_piaic_ai_worker_hummad

## What the bot can do

| Command | What it does |
|---|---|
| `help` | Lists everything the bot can do |
| `add task <text>` | Saves a to-do |
| `show tasks` | Lists your to-dos |
| `done <number>` | Marks a to-do finished |
| `clear tasks` | Removes all to-dos |
| `calc <math>` | Does math, e.g. `calc 12 * (4 + 3)` |
| `time` / `date` | Shows the current date and time |
| `count <text>` | Counts words and letters |
| `joke` | Tells a programming joke |

## How it works

The bot is built with three files:

- `index.html`: the page layout and chat window
- `style.css`: the design, with light and dark mode
- `bot.js`: the bot's brain. Each skill is a small rule that checks the message and returns a reply.

Tasks are saved in the browser, so they are still there after a page refresh. The calculator only accepts numbers and math symbols, so no other code can run.

## Hosting

The code is stored on GitHub and published as a website with GitHub Pages, which is free for public repositories. Every push to the main branch updates the live site.

## Security

A `.gitignore` file keeps secret files such as `.env` and key files out of the repository. No passwords or API keys are stored in the code.

## Next steps

- Connect a real AI model, such as the Claude API, through a small backend so the bot can answer any question.
- Add more skills, such as reminders or note taking.
- Keep any API keys in a `.env` file that is never uploaded.

## A few extra words

The first computer bug was a real moth found stuck inside a machine in 1947. Today, a small bot like this one can be built and shared with the whole world in a single afternoon.

Pakistan hai fauj ka
