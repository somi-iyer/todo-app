# To-Do App (Claude Code practice project)

## What this project is
A small, beginner-friendly to-do list web app used to practice vibe coding with Claude Code.

## Tech stack
- Plain HTML, CSS and JavaScript. No frameworks, no build tools, no npm packages.
- All app files live in `src/` (`index.html`, `style.css`, `app.js`).
- Tasks are saved in the browser using `localStorage`.

## How to run
- Simplest: double-click `src/index.html` to open it in a browser.
- Optional local server: `python -m http.server 8000 --directory src`, then open http://localhost:8000

## Features to build (in this order)
1. Add a task
2. Mark a task complete / incomplete
3. Delete a task
4. Filter: All / Active / Completed
5. Save tasks so they survive a page refresh

## Working style
- Plan first: before writing code, explain the plan in a few bullet points and wait for approval.
- Build one feature at a time. After each one, tell me how to test it in the browser.
- Keep code simple and well commented. Prefer clear names over clever tricks.
- Do not add libraries or tools without asking me first.
- Detailed conventions are in `.claude/rules/`.
