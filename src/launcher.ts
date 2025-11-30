import { spawn } from 'child_process';
import { Platform } from 'obsidian';
import { TerminalLauncher, AgentProfile } from './interfaces';

export class DesktopTerminalLauncher implements TerminalLauncher {
    async launch(profile: AgentProfile, workingDir: string, context?: { content?: string, filePath?: string }): Promise<void> {
        if (Platform.isWin) {
            await this.launchWindows(profile, workingDir, context);
        } else {
            console.warn("Platform not supported yet");
        }
    }

    private async launchWindows(profile: AgentProfile, workingDir: string, context?: { content?: string, filePath?: string }): Promise<void> {
        let args = profile.args || "";
        
        // T017: Handle {file_path} substitution
        if (context?.filePath) {
            const safeFilePath = `"${context.filePath}"`;
            args = args.replace(/{file_path}/g, safeFilePath);
        } else {
            args = args.replace(/{file_path}/g, "");
        }
        
        // Basic variable substitution for {path} -> workingDir
        const safePath = `"${workingDir}"`;
        args = args.replace(/{path}/g, safePath);

        // T018: Clipboard mode
        if (profile.contextMode === 'clipboard' && context?.content) {
            try {
                // Use navigator.clipboard if available (Obsidian environment)
                if (navigator.clipboard) {
                    await navigator.clipboard.writeText(context.content);
                } else {
                    console.warn("Clipboard API not available");
                }
            } catch (e) {
                console.error("Failed to write to clipboard", e);
            }
        }

        const fullCommand = `${profile.command} ${args}`;
        
        const child = spawn('start', ['"AI Agent"', 'cmd.exe', '/k', fullCommand], {
            cwd: workingDir,
            shell: true,
            detached: true
        });

        child.unref();
    }
}