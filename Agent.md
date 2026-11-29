# Agent.md — Antigravity 台灣繁體中文與右上角儀表共存整合專案

## 1. 專案目標
整合兩個開源專案於同一個 Antigravity 桌面版 (`resources/app.asar`) 中穩定共存：
- **`antigravity2-TW/`**（`atonnyshen/antigravity2-TW` v3.8.2）：負責 Antigravity 宿主介面、設定頁、原生選單 (`dist/menu.js`)、系統匣 (`dist/tray.js`)、Sidecar 面板 (`dist/utils.js`) 等台灣繁體中文在地化。
- **`antigravity-context-viewer/`**（`elviscjn-cjn/antigravity-context-viewer` v0.9.3）：僅啟用 `meter`（右上角對話上下文、速度、Token 儀表與設定面板），停用其內建簡體漢化模組 (`chinese`)，並將面板語言 (`panelLanguage`) 設定為內建的 `zh-TW`。

## 2. 目錄與架構概觀
- `antigravity2-TW/`：已在 `antigravity2-TW/src/preload_runtime.js` 的 `CODE_ISOLATION_SELECTOR` 加入 Context Meter DOM 隔離選擇器（`#ag-context-meter`, `#ag-context-meter-radial-host`, `#ag-context-meter-modal-host`, `#ag-composer-status-bar`, `.ag-cm-turn-footer`, `#ag-cm-host-settings-nav`, `#ag-cm-host-settings-page`, `#ag-cm-settings-workspace`, `#ag-ns-root`, `[data-ag-radial-top-layer]`, `[data-ag-modal-top-layer]`）。
- `antigravity-context-viewer/`：Context Meter（v0.9.3），透過 `install.js` 掛載 `meter` 模組。
- `scripts/apply_tw_with_meter.js`：核心整合腳本（先套用 `antigravity2-TW --tw`，再疊加 `antigravity-context-viewer` 並設定 `panelLanguage: 'zh-TW'`，支援 `--dry-run` 隔離測試）。
- `scripts/restore_official.js`：一鍵還原乾淨官方英文原版 `app.asar`。
- `scripts/run_logger.js`：啟動橫幅與非 `--dry-run` 時寫入 `last_run.log` 的共用記錄器。
- `點兩下安裝繁體中文與右上角儀表.bat` / `點兩下還原官方原版.bat`：Windows 使用者一鍵執行入口（純 ASCII + CRLF）。

## 3. 開發與驗證規範
- **環境需求**：Node.js `>= 22.12.0`。
- **禁止於 Antigravity 執行中直接改寫 live `app.asar`**：若在 Antigravity 對話內開發或驗證，請務必使用 `--dry-run`：
  ```powershell
  npm run dry-run
  ```
- **語法檢查**：
  ```powershell
  npm run check
  ```

## 4. 維護注意事項
1. **切勿啟用 `antigravity2-TW` 的 Windows 背景守護**：背景守護會每 5 分鐘重編覆寫 `app.asar`，進而洗掉 Context Meter 儀表。Antigravity 官方升級後，請關閉 Antigravity 並重新點兩下 `點兩下安裝繁體中文與右上角儀表.bat`。
2. **切勿在 Context Meter 設定中啟用內建的簡體「中文漢化」開關或執行「線上更新」**：若在面板中點擊線上更新或重新啟用 `chinese` 模組，會覆蓋繁中化或導致簡繁引擎衝突。
3. **保留原版備份**：腳本依賴乾淨官方英文 `app.asar` 作為基準（`resources\app.asar.bak` 或 `%LOCALAPPDATA%\AntigravityContextMeter\backups\app-<ver>-*-base.asar`）。

