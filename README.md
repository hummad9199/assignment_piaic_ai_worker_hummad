# AI Worker Bot 🤖

A simple AI worker assistant that runs in the browser. Built for the PIAIC AI Worker assignment.

**Live site:** https://hummad9199.github.io/assignment_piaic_ai_worker_hummad/

## What it can do

| Command | What happens |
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

## Files

- `index.html`: the page layout
- `style.css`: the look (supports light and dark mode)
- `bot.js`: the bot's brain. Each skill is a small rule in the `SKILLS` list.
- `AI_Worker_Bot_Report.docx`: a one-page Word report about the project
- [`AI_Worker_Bot_Report.md`](AI_Worker_Bot_Report.md): the same report in Markdown

## Run it on your computer

Just double-click `index.html` to open it in your browser. No install or API key needed.

## Teach the bot a new skill

Open `bot.js` and add an entry to the `SKILLS` list:

```js
{
  name: "weather",
  match: (t) => t.includes("weather"),
  reply: () => "I can't check the weather yet, but it's always sunny in code!",
},
```

## Next steps

- Connect a real AI model (such as the Claude API) through a small backend so the bot can answer anything.
- Keep API keys in a `.env` file, which `.gitignore` already keeps out of GitHub.
