# Implementation Plan: AI Agent Launcher

**Branch**: `1-ai-agent-launcher` | **Date**: 2025-11-30 | **Spec**: [.specify/specs/1-ai-agent-launcher.md](./1-ai-agent-launcher.md)
**Input**: Feature specification from `/specs/1-ai-agent-launcher.md`

## Summary

This feature implements an Obsidian plugin to launch external CLI-based AI agents (like Claude Code, Gemini CLI) directly from the Obsidian file explorer. It resolves the selected folder's absolute system path and spawns a new terminal window rooted in that directory. It supports multiple agent profiles and optional context injection (copying note content to clipboard).

## Technical Context

**Language/Version**: TypeScript (Node.js environment provided by Electron)
**Primary Dependencies**: 
- `obsidian` (Plugin API)
- `child_process` (Node.js built-in for spawning processes)
- `electron` (Implicit, for clipboard access if needed, though `navigator.clipboard` is preferred)
**Storage**: `data.json` via Obsidian `Plugin.saveData()`
**Testing**: Manual testing in Obsidian Vault. Unit tests for path resolution logic.
**Target Platform**: Windows (win32) initially, extensible to Mac/Linux.
**Project Type**: Obsidian Plugin
**Constraints**: Must handle path spaces correctly. Must fail gracefully if command not found.

## Constitution Check

*GATE: Passed. Project aligns with standard plugin architecture.*

## Project Structure

### Documentation (this feature)

```text
specs/1-ai-agent-launcher/
├── plan.md              # This file
├── research.md          # OS process spawning strategies
├── data-model.md        # AgentProfile and Settings definitions
├── quickstart.md        # Dev setup and testing guide
└── contracts/           # Interface definitions
    └── interfaces.ts    # TypeScript interfaces for Launcher and Resolver
```

### Source Code (repository root)

```text
src/
├── main.ts              # Plugin entry point (events, command registration)
├── settings.ts          # Settings Tab UI
├── launcher.ts          # TerminalLauncher implementation (child_process)
├── resolver.ts          # PathResolver implementation (Vault adapter)
└── interfaces.ts        # Shared interfaces
```

**Structure Decision**: Single project structure typical for Obsidian plugins.

## Complexity Tracking

No violations.
