# To-Do App

A small to-do list web app built with plain HTML, CSS and JavaScript, as a practice project for Claude Code.
It started from the configuration skeleton in the "Claude Code Architecture" cheat sheet.

## Features

- Add a task
- Mark a task complete or incomplete
- Delete a task (immediately, with no undo)
- Filter by All, Active or Completed
- Tasks are saved in your browser, so they survive a page refresh

## How to run

Double-click `src/index.html` to open it in your browser. There is nothing to install.

Or use a local server (needs Python), then open http://localhost:8000:

```powershell
python -m http.server 8000 --directory src
```

## Where your tasks are saved

Tasks are saved in the browser's `localStorage`, not in a file or online.

- Each browser has its own list. So do the double-clicked file and the `http://localhost:8000` version.
- Clearing your browser's site data deletes your tasks. Private (Incognito) windows lose them when closed.
- Using the app in two tabs at once can overwrite changes, because each tab keeps its own copy.

### Tasks disappear when you close Chrome?

Chrome may be set to delete saved site data on closing. To check, open `chrome://settings/content/siteData`.
If "Delete data sites have saved to your device when you close all windows" is selected, either:

- select "Allow sites to save data on your device" (this applies to all websites), or
- keep that setting, add `http://localhost:8000` to the sites allowed to save data, and use the local server above.

## What each file does

| File | Layer | Shared via Git? |
|---|---|---|
| `src/index.html` | App: page structure | Yes |
| `src/style.css` | App: styling | Yes |
| `src/app.js` | App: behavior and saving | Yes |
| `CLAUDE.md` | Instructions: project context and working style | Yes |
| `CLAUDE.local.md` | Instructions: your personal notes | No (gitignored) |
| `.claude/rules/frontend.md` | Instructions: path-scoped rules (applies to `src/`) | Yes |
| `.claude/rules/testing.md` | Instructions: testing rules | Yes |
| `.claude/settings.json` | Settings: shared permissions | Yes |
| `.claude/settings.local.json` | Settings: your personal overrides | No (gitignored) |
| `.mcp.json` | MCP: shared external tool connections | Yes |

Not included on purpose: `MEMORY.md` (Claude writes it itself) and managed or org-level files (for IT teams).

## Setup on Windows (PowerShell)

1. Unzip this folder somewhere simple, for example `C:\Users\<you>\projects\todo-app`.
2. Open a regular PowerShell window and run:
   ```powershell
   cd C:\Users\<you>\projects\todo-app
   git init
   claude
   ```
3. Log in with your other email in the browser when prompted.
4. Claude Code will ask whether to trust this folder and whether to approve the project MCP server from `.mcp.json`. Approve both if you are happy to try it.

## About the MCP example

`.mcp.json` adds the "filesystem" MCP server. It needs Node.js (https://nodejs.org, LTS version) because it runs through `npx`.
The `cmd /c` wrapper is there because you are on native Windows.
`${TODO_APP_DIR:-.}` means "use the TODO_APP_DIR environment variable, or the current folder if it is not set".
Claude Code already has its own file tools, so this server is just a safe, simple example to see MCP working.
If you do not want to install Node.js, delete `.mcp.json` and continue. Nothing else depends on it.

## Starter prompts (used to build this app, in this order)

1. `Read CLAUDE.md and the rules in .claude/rules. Summarize what you understand in 5 bullets, then propose a build plan. Do not write code yet.`
2. `Looks good. Build feature 1 (add a task) only, then tell me how to test it.`
3. Continue one feature at a time: complete/incomplete, delete, filters, saving.

## Experiments to see the config files in action

1. **Rules:** edit `.claude/rules/frontend.md` (for example, "Use a dark color theme"), then ask Claude to add a new feature. Watch it follow the rule.
2. **Permissions:** type `/permissions` in Claude Code to see what is allowed, asked or denied. Add `"Bash(git status)"` to `deny` in `.claude/settings.json`, restart, and ask Claude to run it.
3. **Local notes:** add a line to `CLAUDE.local.md` such as "End every answer with a one-line summary", then check that Claude does it.
4. **Memory:** after a few sessions, run `/memory` to see what Claude has noted.

## Useful commands inside Claude Code

- `/login` switch account
- `/permissions` view permission rules
- `/memory` view and edit memory files
- `/help` list all commands
