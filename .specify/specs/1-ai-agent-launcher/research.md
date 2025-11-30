# Phase 0: Research & Technical Approach

**Feature**: AI Agent Launcher
**Date**: 2025-11-30

## 1. Process Launching (Terminal)

**Requirement**: Launch an external terminal window running a specific command in a specific directory.

**Approach**: Use Node.js `child_process.spawn` or `exec` which is available in Obsidian's Electron environment.

**Platform Specifics**:
- **Windows**: Use `start` command to open a new window.
  - CMD: `start cmd.exe /k "command"`
  - PowerShell: `start powershell.exe -NoExit -Command "command"`
  - *Decision*: We will default to `start cmd.exe /k` for compatibility, or allow user to configure the "terminal emulator" command template.
- **MacOS** (Future proofing): `open -a Terminal path` or AppleScript.
- **Linux** (Future proofing): `x-terminal-emulator`.

**Decision**:
Implement a `TerminalLauncher` service that detects the OS and constructs the appropriate shell command to spawn a new window.
For Windows (current target), we will use `child_process.spawn` with `shell: true`.

## 2. Path Resolution

**Requirement**: Get absolute path of `TFile` or `TFolder`.

**Approach**:
Obsidian's `Vault` API provides `adapter`.
- `this.app.vault.adapter` is usually a `FileSystemAdapter`.
- `this.app.vault.adapter.getBasePath()` returns the absolute path to the vault root.
- Join `basePath` with the resource's relative `path`.

## 3. Context Injection (Clipboard)

**Requirement**: Copy note content to clipboard.

**Approach**:
- Use standard `navigator.clipboard.writeText(text)`.
- Verify if `electron` clipboard module is exposed/needed? `navigator.clipboard` is standard and preferred in recent Obsidian versions.

## 4. Data Persistence

**Requirement**: Save Agent Profiles.

**Approach**:
- Use `Plugin.loadData()` and `Plugin.saveData()`.
- Data structure: `interface AgentSettings { agents: AgentProfile[] }`.

## 5. Validation

**Unknowns Resolved**:
- **Terminal Launch**: Feasible via `child_process`.
- **Paths**: Feasible via `adapter.getBasePath()`.
- **Context**: Feasible via `navigator.clipboard`.

**Remaining Risks**:
- **Quoting/Escaping**: CLI arguments with spaces (common in Windows paths) need careful escaping. We will use a robust substitution strategy.
