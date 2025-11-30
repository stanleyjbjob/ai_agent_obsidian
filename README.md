# Obsidian AI 代理啟動器 (AI Agent Launcher for Obsidian)

這是一個 Obsidian 插件，讓你可以直接從檔案總管啟動外部基於命令列介面 (CLI) 的 AI 代理程式（例如 Claude Code、Gemini CLI、Python 腳本），它支援上下文相關的路徑和可選的剪貼簿注入。

## 功能特色

- 🚀 **上下文選單啟動**：在 Obsidian 中右鍵點擊任何資料夾或檔案，即可在該目錄中啟動 AI 代理程式。
- ⌨️ **命令面板支援**：透過 `Ctrl/Cmd + P` 快速為當前活動的檔案啟動代理程式。
- 📋 **上下文注入 (Context Injection)**：
  - 自動將目標**資料夾路徑** (`{path}`) 或**檔案路徑** (`{file_path}`) 傳遞給你的 CLI 工具。
  - **剪貼簿模式 (Clipboard Mode)**：啟動前可選地將活動筆記的內容複製到系統剪貼簿，以便貼入 AI 代理程式。
- ⚙️ **可配置的設定檔 (Configurable Profiles)**：為不同的工具建立多個設定檔（例如：「Claude Code」、「Python 分析」、「Git Bash」）。

## 安裝

### 手動安裝 (側載)

1.  從 Releases 頁面下載最新版本（特別是 `main.js`、`manifest.json` 和 `styles.css`）。
2.  前往你的 Obsidian Vault 資料夾：`.obsidian/plugins/`。
3.  建立一個名為 `ai-agent-launcher` 的新資料夾。
4.  將下載的檔案貼到此資料夾中。
5.  重新啟動 Obsidian 或重新載入插件。
6.  在 **設定 (Settings)** > **社群插件 (Community Plugins)** 中啟用「AI Agent Launcher」。

### 開發版本建置

1.  複製 (Clone) 儲存庫。
2.  執行 `npm install`。
3.  執行 `npm run build`。
4.  將 `main.js` 和 `manifest.json` 複製到你的 Vault 的插件資料夾中 (如上所述)。

## 使用指南

### 1. 配置

前往 **設定 (Settings)** > **AI Agent Launcher** 來管理你的代理程式設定檔。

**變數參考：**
- `{path}`：目標資料夾的絕對路徑 (或目標檔案的父資料夾路徑)。
- `{file_path}`：目標檔案的絕對路徑 (如果從資料夾啟動，則為空字串)。

#### 範例設定檔

**範例 1：基本終端機**
- **名稱 (Name)**：`終端機`
- **指令 (Command)**：`start` (Windows) 或 `open` (Mac)
- **參數 (Args)**：`cmd /k "echo 工作目錄：{path}"`

**範例 2：在檔案上執行 Python 腳本**
- **名稱 (Name)**：`分析筆記`
- **指令 (Command)**：`python`
- **參數 (Args)**：`C:/Scripts/analyze.py "{file_path}"`
- **上下文模式 (Context Mode)**：`僅資料夾 (Folder Only)`

**範例 3：帶有剪貼簿上下文的 AI 聊天**
- **名稱 (Name)**：`Claude Code`
- **指令 (Command)**：`claude`
- **參數 (Args)**：`{path}`
- **上下文模式 (Context Mode)**：`複製筆記內容到剪貼簿 (Copy Note Content to Clipboard)`
- *效果*：在專案資料夾中開啟 Claude，並將你右鍵點擊的筆記文本複製到剪貼簿。

### 2. 啟動

**方法 A：檔案總管**
1.  在 Obsidian 側邊欄中右鍵點擊任何資料夾或檔案。
2.  選擇 **啟動 AI 代理 (Launch AI Agent)** > **[你的代理程式名稱]**。

**方法 B：命令面板**
1.  開啟一個筆記。
2.  按下 `Ctrl + P` (或 `Cmd + P`)。
3.  輸入 `Launch` 並選擇你的代理程式。

---

## 發佈到社群插件

要將此插件發佈到官方的 Obsidian 社群插件列表，請遵循以下步驟：

### 先決條件
- 包含你的插件程式碼的 GitHub 儲存庫。
- `LICENSE` 檔案（例如 MIT 授權）。
- 包含截圖/演示的 `README.md`。

### 步驟 1：建立 Release
1.  使用正確的版本號更新 `manifest.json`（例如 `1.0.0`）。
2.  提交 (Commit) 並推送 (Push) 你的更改。
3.  在 GitHub 上，前往 **Releases (發行版)** > **Draft a new release (發布新版本)**。
4.  標籤版本 (Tag version)：`1.0.0`。
5.  **上傳資產 (Upload Assets)**：你**必須**將 `main.js`、`manifest.json` 和 `styles.css` 作為二進制資產上傳到該 Release。
6.  發佈 Release。

### 步驟 2：提交給 Obsidian 官方
1.  Fork [obsidian-releases](https://github.com/obsidianmd/obsidian-releases) 儲存庫。
2.  在你 Fork 的儲存庫中編輯 `community-plugins.json`。
3.  將你的插件加入到列表的末尾（如果當前指南要求按字母順序，請確認）：
    ```json
    {
      "id": "ai-agent-launcher",
      "name": "AI Agent Launcher",
      "author": "你的名字",
      "description": "從 Obsidian 啟動外部 AI 代理程式",
      "repo": "你的GitHub使用者名稱/你的儲存庫名稱"
    }
    ```
4.  向官方儲存庫建立一個 **Pull Request**。
5.  遵循 Obsidian 團隊提供的 PR 檢查表。

### 步驟 3：審核
- Obsidian 團隊將審查你的程式碼（特別是安全性方面）。
- 一旦獲得批准並合併，你的插件將會出現在社群插件瀏覽器中。