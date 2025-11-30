import { App, TFile, TFolder, FileSystemAdapter } from 'obsidian';
import { PathResolver } from './interfaces';

export class ObsidianPathResolver implements PathResolver {
    app: App;

    constructor(app: App) {
        this.app = app;
    }

    getAbsolutePath(item: TFile | TFolder): string {
        const adapter = this.app.vault.adapter;
        if (adapter instanceof FileSystemAdapter) {
            return adapter.getFullPath(item.path);
        }
        throw new Error("Vault is not a file system adapter");
    }

    async getFileContent(file: TFile): Promise<string> {
        return await this.app.vault.read(file);
    }
}
