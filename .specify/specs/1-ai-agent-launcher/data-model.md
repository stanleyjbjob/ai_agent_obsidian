# Data Model: AI Agent Launcher

## Settings Data Structure

The plugin persists a single settings object.

```typescript
interface PluginSettings {
  /**
   * List of configured AI agent profiles.
   */
  agents: AgentProfile[];
  
  /**
   * Default terminal command template (optional global override).
   * e.g. "start powershell -NoExit -Command"
   */
  terminalCommand?: string;
}
```

## Entity: AgentProfile

Represents a single configured tool (e.g., "Claude", "Copilot").

```typescript
interface AgentProfile {
  /**
   * Unique identifier (UUID v4 recommended).
   */
  id: string;

  /**
   * Display name in context menu.
   * e.g. "Launch Claude Code"
   */
  name: string;

  /**
   * The executable command.
   * e.g. "claude"
   */
  command: string;

  /**
   * Arguments to pass to the command.
   * e.g. "--theme dark"
   */
  args: string;

  /**
   * How context is handled.
   * "folder": Just open in folder (default).
   * "clipboard": Copy note content to clipboard.
   */
  contextMode: 'folder' | 'clipboard';
}
```

## Runtime: LaunchContext

Ephemeral object created when user triggers an action.

```typescript
interface LaunchContext {
  /**
   * Absolute path to the working directory.
   */
  workingDir: string;

  /**
   * Content of the selected note (if applicable/requested).
   */
  noteContent?: string;

  /**
   * Absolute path to the specific file (if selected).
   */
  filePath?: string;
}
```
