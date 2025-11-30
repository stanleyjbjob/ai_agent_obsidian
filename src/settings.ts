import { App, PluginSettingTab, Setting } from 'obsidian';
import AiAgentLauncherPlugin from './main';
import { AgentProfile } from './interfaces';

export class LauncherSettingsTab extends PluginSettingTab {
	plugin: AiAgentLauncherPlugin;

	constructor(app: App, plugin: AiAgentLauncherPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const {containerEl} = this;

		containerEl.empty();
        
        containerEl.createEl('h2', {text: 'AI Agent Profiles'});

        new Setting(containerEl)
            .setName('Add New Profile')
            .setDesc('Create a new AI agent configuration')
            .addButton(button => button
                .setButtonText('Add Agent')
                .setCta()
                .onClick(async () => {
                    const newProfile: AgentProfile = {
                        id: Date.now().toString(),
                        name: 'New Agent',
                        command: '',
                        args: '',
                        contextMode: 'folder'
                    };
                    this.plugin.settings.agents.push(newProfile);
                    await this.plugin.saveSettings();
                    this.display();
                }));

        for (const agent of this.plugin.settings.agents) {
            const header = new Setting(containerEl)
                .setName(`Agent: ${agent.name}`)
                .setHeading();

            // Name
            new Setting(containerEl)
                .setName('Name')
                .addText(text => text
                    .setValue(agent.name)
                    .onChange(async (value) => {
                        agent.name = value;
                        header.setName(`Agent: ${value}`);
                        await this.plugin.saveSettings();
                    }));

            // Command
            new Setting(containerEl)
                .setName('Command')
                .setDesc('The CLI command to run (e.g. "claude", "python")')
                .addText(text => text
                    .setValue(agent.command)
                    .onChange(async (value) => {
                        agent.command = value;
                        await this.plugin.saveSettings();
                    }));

            // Args
            new Setting(containerEl)
                .setName('Arguments')
                .setDesc('Arguments to pass. Use {path} for the target directory.')
                .addText(text => text
                    .setValue(agent.args)
                    .onChange(async (value) => {
                        agent.args = value;
                        await this.plugin.saveSettings();
                    }));

            // Context Mode
            new Setting(containerEl)
                .setName('Context Mode')
                .setDesc('How to handle context when launching.')
                .addDropdown(dropdown => dropdown
                    .addOption('folder', 'Folder Only (No Context)')
                    .addOption('clipboard', 'Copy Note Content to Clipboard')
                    .setValue(agent.contextMode || 'folder')
                    .onChange(async (value) => {
                        agent.contextMode = value as 'folder' | 'clipboard';
                        await this.plugin.saveSettings();
                    }));

            // Delete Button
             new Setting(containerEl)
                .addButton(button => button
                    .setButtonText('Delete Agent')
                    .setWarning()
                    .onClick(async () => {
                        this.plugin.settings.agents = this.plugin.settings.agents.filter(a => a.id !== agent.id);
                        await this.plugin.saveSettings();
                        this.display();
                    }));
            
            containerEl.createEl('hr');
        }
	}
}