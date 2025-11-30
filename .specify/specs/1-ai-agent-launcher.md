# Feature Specification: AI Agent Launcher

**Feature Branch**: `1-ai-agent-launcher`  
**Created**: 2025-11-30  
**Status**: Draft  
**Input**: User description: "我要建立一個obsidian的擴充模組，用來在筆記所屬的資料夾啟動指定的ai agent，如claude code,copilot cli,gemini cli等，以利啟動ai在對應的目錄中，也可以建議我這樣的應用有無其他有趣的用法或是功能"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Configure AI Agents (Priority: P1)

As a user, I want to define which AI CLI tools I use and how to launch them, so that I can easily access my preferred tools like Claude Code, GitHub Copilot CLI, or Gemini CLI.

**Why this priority**: Foundation for the plugin; without configuration, the plugin doesn't know what to launch.

**Independent Test**: Can be tested by adding, editing, and removing agent configurations in settings without launching them.

**Acceptance Scenarios**:

1. **Given** a fresh installation, **When** I open settings, **Then** I see an option to add a new agent.
2. **Given** the "Add Agent" form, **When** I enter "Claude" as name and `claude` as command, **Then** the agent is saved to the list.
3. **Given** a saved agent, **When** I edit its command to include arguments (e.g. `--theme dark`), **Then** the updates are persisted.

---

### User Story 2 - Launch Agent from Explorer Context (Priority: P1)

As a user, I want to right-click a folder or file in the Obsidian file explorer to launch a specific AI agent in that directory, so that the AI has immediate access to the relevant project files.

**Why this priority**: Core functionality requested. Enables the primary workflow of "AI in the folder".

**Independent Test**: Can be tested by triggering the context menu item and verifying the terminal launch command is issued with the correct path.

**Acceptance Scenarios**:

1. **Given** a folder "Project X", **When** I right-click it and select "Launch AI Agent" > "Claude", **Then** a terminal window opens with "Project X" as the working directory running `claude`.
2. **Given** a file "Note.md" in "Folder Y", **When** I right-click it and select "Launch AI Agent" > "Copilot", **Then** a terminal window opens in "Folder Y" running `copilot`.

---

### User Story 3 - Launch via Command Palette (Priority: P2)

As a power user, I want to use the Command Palette to launch agents for the currently active note, so that I don't have to use the mouse.

**Why this priority**: Enhances usability and speed for keyboard-centric users.

**Independent Test**: Open a note, trigger command palette, verify launch.

**Acceptance Scenarios**:

1. **Given** I am editing "MyScript.py", **When** I run command "Launch Claude in current folder", **Then** the terminal opens in the folder containing "MyScript.py".

---

### User Story 4 - Context Injection (Priority: P3)

As a user, I want to optionally pass the content of my current note to the AI agent as context, so that I don't have to copy-paste it manually.

**Why this priority**: Adds significant value by bridging Obsidian content with the CLI tool (requested "interesting usage").

**Independent Test**: Launch agent with a test note active and verify the agent receives the text.

**Acceptance Scenarios**:

1. **Given** a note with text "Explain this code", **When** I launch "Gemini" with context enabled, **Then** the agent starts and receives "Explain this code" (method depends on clarification).

### Edge Cases

- What happens when the folder path contains spaces or special characters? (System must escape paths correctly).
- What happens if the CLI command is not found in the system PATH? (Show error notification to user).
- What happens if the target folder has been deleted? (Show error notification).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to define multiple "Agents", each with a Display Name and Command Template.
- **FR-002**: System MUST provide a Context Menu entry on File Explorer items (Files and Folders) to select and launch a configured agent.
- **FR-003**: System MUST resolve the absolute system path of the target folder (or parent folder of a file).
- **FR-004**: System MUST launch an external terminal process setting the resolved path as the Working Directory.
- **FR-005**: System MUST support parameter substitution in commands (e.g., `{path}` placeholder if needed, though CWD is usually sufficient).
- **FR-006**: System MUST persist agent configurations in plugin settings.
- **FR-007**: System MUST launch the terminal interface as an **external system window** (e.g., PowerShell, CMD, Terminal.app). This ensures better compatibility with TUI-based agents (like Claude Code) compared to integrated panels.
- **FR-008**: System MUST support context injection via command placeholders to handle the user's two requested modes:
    1. **Folder Context**: Launching in the directory (default behavior via Working Directory).
    2. **Note Context**: Passing current note details via placeholders like `{file_path}` (absolute path) and `{content}` (copied to clipboard or temp file), allowing the agent to "read" the specific note for interaction.

### Key Entities *(include if feature involves data)*

- **AgentProfile**: Name (string), Command (string), Arguments (string/list), ContextEnabled (boolean).
- **LaunchRequest**: TargetPath (string), Agent (AgentProfile).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can launch a configured agent from the context menu in under 3 seconds (time from click to terminal appearance).
- **SC-002**: System successfully handles paths with spaces and non-ASCII characters (e.g., Chinese folder names) in 100% of test cases.
- **SC-003**: Users can configure at least 5 distinct agent profiles.
