// AI Worker Bot: a simple rule-based assistant that runs in the browser.
// Each "skill" checks the message and returns a reply if it matches.
// To teach the bot something new, add another skill to the SKILLS list.

const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");

// Tasks are saved in the browser so they survive a page refresh.
function loadTasks() {
  try { return JSON.parse(localStorage.getItem("tasks") || "[]"); } catch { return []; }
}
function saveTasks(tasks) {
  try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch { /* storage blocked */ }
}

const JOKES = [
  "Why did the AI go to school? To improve its learning rate.",
  "I told my bot a joke about recursion. It told me a joke about recursion.",
  "Why do programmers prefer dark mode? Because light attracts bugs.",
];

const SKILLS = [
  {
    name: "greet",
    match: (t) => /^(hi|hello|hey|salam|assalam)/.test(t),
    reply: () => "Hello! I'm your AI Worker Bot. Type \"help\" to see what I can do.",
  },
  {
    name: "help",
    match: (t) => t === "help" || t.includes("what can you do"),
    reply: () =>
      "Here is what I can do:\n" +
      "• add task <text>: save a to-do\n" +
      "• show tasks: list your to-dos\n" +
      "• done <number>: finish a to-do\n" +
      "• clear tasks: remove all to-dos\n" +
      "• calc <math>: e.g. calc 5 * (2 + 3)\n" +
      "• time / date\n" +
      "• count <text>: count words and letters\n" +
      "• joke",
  },
  {
    name: "add task",
    match: (t) => t.startsWith("add task"),
    reply: (t, raw) => {
      const text = raw.slice(8).trim();
      if (!text) return "Tell me the task, e.g. add task Buy milk";
      const tasks = loadTasks();
      tasks.push(text);
      saveTasks(tasks);
      return `Saved task #${tasks.length}: ${text}`;
    },
  },
  {
    name: "show tasks",
    match: (t) => t === "show tasks" || t === "tasks",
    reply: () => {
      const tasks = loadTasks();
      if (!tasks.length) return "You have no tasks. Add one with: add task <text>";
      return "Your tasks:\n" + tasks.map((x, i) => `${i + 1}. ${x}`).join("\n");
    },
  },
  {
    name: "done",
    match: (t) => /^done \d+$/.test(t),
    reply: (t) => {
      const n = parseInt(t.split(" ")[1], 10);
      const tasks = loadTasks();
      if (n < 1 || n > tasks.length) return `There is no task #${n}.`;
      const [removed] = tasks.splice(n - 1, 1);
      saveTasks(tasks);
      return `Nice work! Finished: ${removed}`;
    },
  },
  {
    name: "clear tasks",
    match: (t) => t === "clear tasks",
    reply: () => { saveTasks([]); return "All tasks cleared."; },
  },
  {
    name: "calc",
    match: (t) => t.startsWith("calc "),
    reply: (t) => {
      const expr = t.slice(5).trim();
      // Only allow numbers and math symbols, so no other code can run.
      if (!/^[0-9+\-*/().%\s]+$/.test(expr)) return "I can only do math with numbers and + - * / ( ) %";
      try {
        const result = Function(`"use strict"; return (${expr});`)();
        return Number.isFinite(result) ? `${expr} = ${result}` : "That doesn't give a number.";
      } catch {
        return "I couldn't read that. Try: calc 12 * (4 + 3)";
      }
    },
  },
  {
    name: "time",
    match: (t) => t === "time" || t === "date" || t.includes("what time"),
    reply: () => `It is ${new Date().toLocaleString()}`,
  },
  {
    name: "count",
    match: (t) => t.startsWith("count "),
    reply: (t, raw) => {
      const text = raw.slice(6).trim();
      const words = text.split(/\s+/).filter(Boolean).length;
      return `${words} words, ${text.length} characters.`;
    },
  },
  {
    name: "joke",
    match: (t) => t.includes("joke"),
    reply: () => JOKES[Math.floor(Math.random() * JOKES.length)],
  },
  {
    name: "thanks",
    match: (t) => /(thanks|thank you|shukriya)/.test(t),
    reply: () => "You're welcome! Anything else?",
  },
];

function think(raw) {
  const t = raw.trim().toLowerCase();
  const skill = SKILLS.find((s) => s.match(t));
  return skill
    ? skill.reply(t, raw.trim())
    : "I don't know that yet. Type \"help\" to see what I can do.";
}

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function send(text) {
  if (!text.trim()) return;
  addMessage(text, "user");
  setTimeout(() => addMessage(think(text), "bot"), 300);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  send(input.value);
  input.value = "";
  input.focus();
});

document.querySelectorAll(".chips button").forEach((b) =>
  b.addEventListener("click", () => send(b.dataset.say))
);

addMessage("Hi! I'm your AI Worker Bot. I can manage tasks, do math, tell the time and more. Type \"help\" to start.", "bot");
