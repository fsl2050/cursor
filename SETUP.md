# Roommate Arbiter: set up on another laptop

Written so a person or an AI coding agent can follow it top to bottom. Every step has a check.
Target: Windows 10/11 (macOS/Linux at the end).

## 0. Facts an agent needs

| Item | Value |
|---|---|
| Repo | `https://github.com/fsl2050/cursor` (PUBLIC) |
| Stack | Static HTML/JS front end plus a small proxy for the xAI Grok API |
| Port | http://localhost:**3001** |
| Runs with | `start.ps1` / `start.bat` (PowerShell only, no Node needed) or `npm start` (Node 18+) |
| Secret | `XAI_API_KEY` in `.env` (git-ignored). Optional: without it the offline demo judge works |

Rules for an agent: this repo is **public**. Never commit `.env` or paste the key anywhere else;
scan for secrets before every push.

## 1. Get the code

```powershell
winget install -e --id Git.Git
git clone https://github.com/fsl2050/cursor roommate-arbiter
cd roommate-arbiter
```

Check: `Test-Path start.ps1` is `True`.

## 2. Optional: live Grok

```powershell
Copy-Item .env.example .env
notepad .env          # set XAI_API_KEY (from https://console.x.ai/); GROK_MODEL defaults to grok-4.3
```

The xAI account needs credits, otherwise calls return 403 and the app falls back to the demo judge.
Check (optional): `powershell -ExecutionPolicy Bypass -File .\scripts\test-grok.ps1`.

## 3. Run

```powershell
powershell -ExecutionPolicy Bypass -File .\start.ps1      # or double-click start.bat
```

It opens http://localhost:3001. Alternative with Node: `npm start`.
No server at all: open `index.html` directly (demo judge only).

Check: the page loads with no errors in the browser console.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Port 3001 in use | `$env:PORT=3002; .\start.ps1` |
| Verdicts say demo mode | `.env` missing or key has no credits (403) |
| Scripts blocked | Use `powershell -ExecutionPolicy Bypass -File ...` as shown |

## macOS / Linux

`cp .env.example .env`, then `npm start` (Node 18+), open http://localhost:3001.
