import { TFile, TFolder } from "obsidian";

/**
 * Represents the configuration for a single AI agent.
 */
export interface AgentProfile {
    id: string;
    name: string;
    command: string;
    args: string;
    /**
     * 'folder': Launch in directory, no context passing.
     * 'clipboard': Copy current note content to clipboard before launch.
     */
    contextMode: 'folder' | 'clipboard';
}

/**
 * Persisted plugin settings.
 */
export interface LauncherSettings {
    agents: AgentProfile[];
}

/**
 * Service responsible for resolving Obsidian filesystem items to system paths.
 */
export interface PathResolver {
    /**
     * Returns the absolute system path for a file or folder.
     */
    getAbsolutePath(item: TFile | TFolder): string;
    
    /**
     * Returns the content of a file if it's a TFile.
     */
    getFileContent(file: TFile): Promise<string>;
}

/**
 * Service responsible for spawning the external terminal.
 */
export interface TerminalLauncher {
    /**
     * Launches the agent in the specified directory.
     * @param profile The agent profile to launch.
     * @param workingDir The absolute path to the working directory.
     * @param context Optional context data (content, file path).
     */
    launch(profile: AgentProfile, workingDir: string, context?: { content?: string, filePath?: string }): Promise<void>;
}
