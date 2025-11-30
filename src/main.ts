import { Plugin, Menu, TAbstractFile, TFile, TFolder, Notice } from 'obsidian';
import { LauncherSettings } from './interfaces';
import { LauncherSettingsTab } from './settings';
import { ObsidianPathResolver } from './resolver';
import { DesktopTerminalLauncher } from './launcher';

const DEFAULT_SETTINGS: LauncherSettings = {
	agents: []
}

export default class AiAgentLauncherPlugin extends Plugin {
	settings: LauncherSettings;
    resolver: ObsidianPathResolver;
    launcher: DesktopTerminalLauncher;

	async onload() {
		console.log('Loading AI Agent Launcher plugin');

		await this.loadSettings();

        this.resolver = new ObsidianPathResolver(this.app);
        this.launcher = new DesktopTerminalLauncher();

		this.addSettingTab(new LauncherSettingsTab(this.app, this));

        // User Story 3: Register commands
        this.settings.agents.forEach(agent => {
            this.addCommand({
                id: `launch-agent-${agent.id}`,
                name: `Launch ${agent.name}`,
                checkCallback: (checking: boolean) => {
                    const activeFile = this.app.workspace.getActiveFile();
                    if (activeFile) {
                        if (!checking) {
                            (async () => {
                                const targetFolder = activeFile.parent || activeFile; 
                                // Note: activeFile.parent is TFolder (or null if root?)
                                // If activeFile is at root, parent is likely root folder.
                                
                                if (targetFolder) {
                                    try {
                                        const workingDir = this.resolver.getAbsolutePath(targetFolder);
                                        const context: { content?: string, filePath?: string } = { 
                                            filePath: this.resolver.getAbsolutePath(activeFile) 
                                        };
                                        
                                        if (agent.contextMode === 'clipboard') {
                                            context.content = await this.resolver.getFileContent(activeFile);
                                        }

                                        await this.launcher.launch(agent, workingDir, context);
                                    } catch (e) {
                                        console.error("Launch error:", e);
                                        new Notice(`Failed to launch agent: ${e instanceof Error ? e.message : String(e)}`);
                                    }
                                }
                            })();
                        }
                        return true;
                    }
                    return false;
                }
            });
        });

        // User Story 2: Context Menu
        this.registerEvent(
            this.app.workspace.on("file-menu", (menu: Menu, file: TAbstractFile) => {
                // Only TFile or TFolder
                if (!(file instanceof TFile) && !(file instanceof TFolder)) return;

                const agents = this.settings.agents;
                if (agents.length === 0) return;

                menu.addItem((item: any) => {
                    item.setTitle("Launch AI Agent")
                        .setIcon("terminal")
                        .setSection("open");

                    const submenu = item.setSubmenu() as Menu;

                    agents.forEach((agent) => {
                        submenu.addItem((subItem: any) => {
                            subItem.setTitle(agent.name)
                                .onClick(async () => {
                                    let targetFolder: TFolder | null = null;
                                    
                                    if (file instanceof TFolder) {
                                        targetFolder = file;
                                    } else if (file instanceof TFile) {
                                        targetFolder = file.parent;
                                    }

                                    if (targetFolder) {
                                        try {
                                            const workingDir = this.resolver.getAbsolutePath(targetFolder);
                                            const context: { content?: string, filePath?: string } = {};
                                            
                                            if (file instanceof TFile) {
                                                context.filePath = this.resolver.getAbsolutePath(file);
                                                if (agent.contextMode === 'clipboard') {
                                                    context.content = await this.resolver.getFileContent(file);
                                                }
                                            } else {
                                                // TFolder has no content
                                            }
                                            
                                            await this.launcher.launch(agent, workingDir, context);
                                        } catch (e) {
                                            console.error("Launch error:", e);
                                            new Notice(`Failed to launch agent: ${e instanceof Error ? e.message : String(e)}`);
                                        }
                                    }
                                });
                        });
                    });
                });
            })
        );
	}

	async onunload() {
		console.log('Unloading AI Agent Launcher plugin');
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
