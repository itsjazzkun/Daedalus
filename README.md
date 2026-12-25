# Daedalus

[![Bun](https://img.shields.io/badge/runtime-Bun-8FFAE7?logo=bun&logoColor=black)](https://bun.com)
[![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-000000?logo=appveyor&logoColor=white)](LICENSE)

## 🤖 AI‑Powered Local Assistant

**Daedalus** is a cross‑platform local AI assistant that bridges the gap between natural‑language commands and concrete actions on your codebase. It provides a CLI (with multiple interactive modes) and a Telegram bot integration, all wrapped in a cyber‑punk themed UI.

> **Current status (as of v0.0.1):** Daedalus can **interpret user goals, orchestrate AI‑driven actions, stage file modifications for review, and execute them under an approval flow**. It supports CLI sub‑modes (Agent, Plan, Ask) and a Telegram bot pathway, and it visualises operations with a terminal‑ready markdown renderer.

---

## ✨ Features

| Capability | Description |
|------------|-------------|
| **CLI Multi‑Mode Interface** | Choose between **Agent Mode** (AI‑driven task execution), **Plan Mode** (task planning), and **Ask Mode** (direct Q&A). |
| **Agent‑Driven Automation** | An AI loop (`ToolLoopAgent`) can read/write files, run shell commands, and explore the codebase, all **staged until explicit approval**. |
| **Action Tracking & Approval** | Every mutation is logged in an `ActionTracker`; a post‑run approval flow lets you accept or reject changes before they are applied. |
| **Telegram Bot Mode** | Interact with Daedalus from Telegram – start the bot from the wakeup menu and receive replies in chat. |
| **Cyber‑punk Terminal UI** | A stylised ASCII banner and colour‑coded prompts (thanks to `chalk`, `figlet`, and `marked‑terminal`). |
| **AI Provider Flexibility** | Powered by the `ai` SDK and `@openrouter/ai-sdk-provider` – swap models via OpenRouter API keys. |
| **Extensible Toolset** | Built‑in tools: file create/modify/delete, folder creation, shell execution, and custom “agent tools” for code‑base queries. |
| **Type‑Safety** | Written in TypeScript with strict checks (`bun check`) and full `tsconfig` compliance. |

---

## 🚀 Quick Start

```bash
# 1️⃣ Install dependencies
bun install

# 2️⃣ Launch the welcome screen (choose CLI or Telegram)
bun run index.ts wakeup
```

### CLI Sub‑modes

```bash
# Agent Mode – AI performs a task you describe
bun run index.ts wakeup   # select "Agent Mode"

# Plan Mode – AI outlines a plan (placeholder for future logic)
bun run index.ts wakeup   # select "Plan Mode"

# Ask Mode – Direct Q&A with the AI
bun run index.ts wakeup   # select "Ask Mode"
```

### Telegram Bot

```bash
# From the wakeup menu choose "Telegram Bot Mode"
# Follow the on‑screen instructions to register the bot with @BotFather.
```

---

## 🛠️ Under the Hood

- **Entry point:** `index.ts` – parses CLI commands via `commander`.
- **Wakeup flow:** `tui/wakeup.ts` – shows the cyber‑punk banner and prompts for mode selection.
- **Agent orchestration:** `modes/agent/orchestrator.ts` – creates a `ToolLoopAgent` with a configurable model, stop‑after‑N‑steps guard, and a suite of tools (file I/O, shell, approval flow).
- **Action lifecycle:** 
  1. AI proposes actions (create/modify/delete files, run commands).
  2. Actions are **staged** in `ActionTracker`.
  3. User reviews via `runApprovalFlow`.
  4. Approved actions are **applied** by `ToolExecutor`; otherwise they are discarded.
- **Telemetry:** All actions are logged (`id`, `timestamp`, `type`, `path`, `details`, `status`) for audit and debugging.

---

## 📦 Project Structure (High‑level)

```
daedalus/
├─ ai/                # AI configuration & model wrappers
├─ modes/             # CLI sub‑modes (cli.ts, agent/)
├─ tui/               # Terminal UI (banner, markdown renderer)
├─ modes/agent/       # Agent tools, tracker, executor, orchestrator
├─ .gitignore
├─ bun.lock
├─ tsconfig.json
├─ package.json
└─ README.md
```

---

## 🛤️ Roadmap (future)

- **Plan Mode** full implementation with Gantt‑style output.
- **Persistent memory** across runs (JSON store or SQLite).
- **More tooling** – git integration, Docker commands, remote SSH execution.
- **Graphical UI** (Web UI or Electron wrapper).
- **Open‑source model hosting** – self‑hosted Llama / Mistral back‑ends.

---

## 📜 License

MIT – feel free to fork, extend, and share! See the `LICENSE` file for details.

---

*Built with ❤️ using [Bun](https://bun.com), [TypeScript](https://www.typescriptlang.org), and the [ai](https://github.com/ai-sdk/ai-sdk) framework.*