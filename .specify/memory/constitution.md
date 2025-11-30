<!--
Sync Impact Report
Version Change: Template → 1.0.0
Status: Initial Ratification

Modified Principles:
- Defined I. 遵循慣例 (Conventions First)
- Defined II. 安全至上 (Security First)
- Defined III. 用戶價值與品質 (User Value & Quality)
- Defined IV. 架構完整性 (Architectural Integrity)

Added Sections:
- 技術標準 (Technical Standards)
- 開發流程 (Development Workflow)
- 治理 (Governance)

Templates Verification:
- plan-template.md: ✅ Aligned (Constitution Check section exists)
- spec-template.md: ✅ Aligned (Security requirements covered)
- tasks-template.md: ✅ Aligned
-->

# AI Agent Obsidian 專案章程

## 核心原則 (Core Principles)

### I. 遵循慣例 (Conventions First)
嚴格遵守現有的專案慣例、目錄結構及編碼風格。在修改程式碼時，先分析周圍的程式碼、測試與設定檔。除非絕對必要並經過驗證，否則不隨意引入新的函式庫或框架。對於 Obsidian 插件開發，遵循官方 API 文件與最佳實踐。

### II. 安全至上 (Security First)
由於本專案涉及在使用者系統上執行外部 Shell 指令與存取檔案系統，安全性為最高指導原則。
- **輸入驗證**：嚴格驗證所有路徑與參數，防止惡意指令注入。
- **權限透明**：在執行任何可能修改系統狀態或檔案系統的關鍵指令前，必須向使用者清楚說明（透過 UI 或日誌）。
- **資料保護**：絕不將敏感資訊（如 API Key、憑證）寫入日誌或提交至版本控制系統。

### III. 用戶價值與品質 (User Value & Quality)
每一個功能或變更都必須能對應到具體的用戶需求（WHAT & WHY）。
- **測試驗證**：新功能必須包含測試（單元測試或明確的手動驗證步驟）。
- **無錯誤編譯**：交付的程式碼必須通過 TypeScript 編譯、Linting 檢查，且無執行期錯誤。
- **完整性**：不留半成品，除非標記為實驗性功能。

### IV. 架構完整性 (Architectural Integrity)
保持關注點分離（Separation of Concerns）。
- **邏輯分離**：將核心業務邏輯（如路徑解析、指令生成）與 UI 層（React 元件、Obsidian Views）分離，以利於單元測試與維護。
- **介面定義**：模組間的互動應透過清晰的介面（Interface）定義。

## 技術標準 (Technical Standards)

### 技術堆疊
- **語言**: TypeScript (嚴格模式)
- **核心框架**: Obsidian Plugin API
- **執行環境**: Node.js / Electron (Obsidian 內建環境)
- **樣式**: CSS / SCSS (遵循 Obsidian 主題變數)

### 相容性
- **平台**: Windows (Win32) 優先，並考慮 macOS/Linux 的跨平台相容性。
- **路徑處理**: 必須正確處理包含空格與特殊字元的檔案路徑。

## 開發流程 (Development Workflow)

1.  **規格 (Specify)**: 使用 `/speckit.specify` 定義功能需求與用戶場景。
2.  **規劃 (Plan)**: 使用 `/speckit.plan` 進行技術調研與架構設計。
3.  **實作 (Implement)**: 依據計畫進行開發，並遵循核心原則。
4.  **驗證 (Verify)**: 執行編譯檢查 (`npm run build`) 與功能驗證。

## 治理 (Governance)

本章程為專案最高指導原則。所有程式碼審查與架構決策均需符合本文件規範。
- **變更程序**: 修改本章程需經過專案維護者同意，並更新版本號。
- **版本策略**: 採用語意化版本控制 (Semantic Versioning)。

**Version**: 1.0.0 | **Ratified**: 2025-11-30 | **Last Amended**: 2025-11-30