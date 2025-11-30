# Quickstart: AI Agent Launcher Development

## Prerequisites

- Node.js 16+
- Obsidian installed
- Sample Vault for testing

## Setup

1. Clone repo.
2. `npm install`
3. `npm run dev` (starts compiler in watch mode).

## Testing

1. Enable the plugin in Obsidian Settings > Community Plugins (ensure "Debug" mode or manual loading is set up if not in `.obsidian/plugins`).
2. Open "Settings > AI Agent Launcher".
3. Add a test agent:
   - Name: "Test Echo"
   - Command: `cmd`
   - Args: `/k echo Hello World`
4. Right-click a folder in Explorer -> "Launch AI Agent" -> "Test Echo".
5. Verify a CMD window opens saying "Hello World".

## Key Components

- `main.ts`: Entry point, registers Context Menu events.
- `settings.ts`: UI for configuring `AgentProfile`.
- `launcher.ts`: Implementation of `TerminalLauncher` (handles `spawn`).
