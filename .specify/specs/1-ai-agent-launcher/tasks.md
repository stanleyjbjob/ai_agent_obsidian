---
description: "Task list for AI Agent Launcher implementation"
---

# Tasks: AI Agent Launcher

**Input**: Design documents from `/specs/1-ai-agent-launcher/`
**Prerequisites**: plan.md, spec.md, data-model.md, interfaces.ts, research.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Obsidian plugin project structure in `src/`
- [x] T002 [P] Create `src/interfaces.ts` with `AgentProfile`, `LauncherSettings`, `PathResolver`, `TerminalLauncher` definitions
- [x] T003 [P] Create `src/settings.ts` with basic SettingsTab skeleton

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Implement `PathResolver` in `src/resolver.ts` using `this.app.vault.adapter`
- [x] T005 [P] Implement `TerminalLauncher` in `src/launcher.ts` using `child_process.spawn` (handling Windows `start cmd /k` logic per research). **CRITICAL**: Include input sanitization to prevent command injection via file paths. Support basic `{path}` substitution.
- [x] T006 Implement `loadData()` and `saveData()` in `src/main.ts` to persist `LauncherSettings`

**Checkpoint**: Foundation ready - resolver and launcher services exist.

---

## Phase 3: User Story 1 - Configure AI Agents (Priority: P1) 🎯 MVP

**Goal**: Allow users to define which AI CLI tools they use (name, command, args)

**Independent Test**: Add/Edit/Remove agents in settings tab and verify persistence in data.json

### Implementation for User Story 1

- [x] T007 [US1] Implement UI for adding new `AgentProfile` in `src/settings.ts`
- [x] T008 [US1] Implement UI for editing existing `AgentProfile` (name, command, args) in `src/settings.ts`
- [x] T009 [US1] Implement UI for deleting `AgentProfile` in `src/settings.ts`
- [x] T010 [US1] Integrate Settings UI updates with `saveData()` in `src/settings.ts`

**Checkpoint**: User can configure agents. Configuration is saved to disk.

---

## Phase 4: User Story 2 - Launch Agent from Explorer Context (Priority: P1)

**Goal**: Right-click folder/file to launch configured agent in that directory

**Independent Test**: Right-click folder -> Launch -> Agent opens in correct CWD

### Implementation for User Story 2

- [x] T011 [US2] Register `file-menu` event in `src/main.ts` to show "Launch AI Agent" submenu
- [x] T012 [US2] Implement logic in `src/main.ts` to populate submenu with configured agents
- [x] T013 [US2] Connect menu click handler to `TerminalLauncher.launch()` with resolved path. Catch errors and show a basic UI notice on failure.

**Checkpoint**: Context menu appears and launches terminal in correct folder.

---

## Phase 5: User Story 3 - Launch via Command Palette (Priority: P2)

**Goal**: Use Command Palette to launch agents for active note

**Independent Test**: Open note -> Command Palette -> Launch -> Terminal opens

### Implementation for User Story 3

- [x] T014 [US3] Register commands in `src/main.ts` for each configured agent ("Launch <Name> in current folder")
- [x] T015 [US3] Implement `src/main.ts` logic to resolve active file path for command palette triggers

**Checkpoint**: Agents can be launched via command palette.

---

## Phase 6: User Story 4 - Context Injection (Priority: P3)

**Goal**: Optionally pass current note content to agent (clipboard/placeholder)

**Independent Test**: Launch agent with context enabled -> Content is available (e.g. in clipboard)

### Implementation for User Story 4

- [x] T016 [US4] Update `src/settings.ts` to include "Context Mode" dropdown (Folder vs Clipboard) per agent
- [x] T017 [US4] Update `src/launcher.ts` to handle `{file_path}` placeholder substitution
- [x] T018 [US4] Update `src/launcher.ts` to handle `clipboard` mode (copying `LaunchContext.noteContent` to system clipboard)
- [x] T019 [US4] Wire up `src/main.ts` to read file content (using `PathResolver`) and pass to `launcher.launch` when context is required

**Checkpoint**: Launching with context copies text or substitutes path variables.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and final validation

- [x] T020 [P] Add error handling notification (Notice API) in `src/main.ts` if launch fails
- [x] T021 [P] Validate path handling with spaces/special chars (Manual Verification)
- [x] T022 Verify `quickstart.md` instructions against final implementation

---

## Dependencies & Execution Order

- **Setup -> Foundational**: Essential infrastructure.
- **Foundational -> US1**: Settings UI needs persistence logic.
- **US1 -> US2**: Context menu needs configured agents.
- **US2 -> US3**: Command palette logic reuses launch logic.
- **US3 -> US4**: Context injection extends the basic launch capability.

## Implementation Strategy

1. **MVP**: Setup + Foundational + US1 + US2 (Configure & Launch from Context Menu).
2. **Enhancement**: US3 (Command Palette).
3. **Advanced**: US4 (Context/Clipboard).
