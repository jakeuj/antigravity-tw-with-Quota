# 貢獻指南 (CONTRIBUTING)

感謝協助維護與改進本整合專案！

## 開發與測試規範

1. **測試環境需求**：Node.js `>= 22.12.0`（Windows）。
2. **禁止直接修改執行中的宿主檔案進行測試**：
   所有安裝與還原流程修改，請一律先透過 `--dry-run` 在隔離暫存目錄測試：
   ```powershell
   npm run check
   npm run dry-run
   ```
3. **修改 `.bat` 檔案注意事項**：
   - 本專案的 Windows `.bat` 啟動器必須嚴格維持 **純 ASCII 字元** 與 **Windows `CRLF` (`\r\n`) 換行**，否則在繁體中文 Windows 下配合 `chcp 65001` 與 `goto` 標籤時容易發生解析錯位。
   - 所有中文提示訊息應放在 `scripts/*.js` 由 Node.js 輸出。
4. **上游詞庫與功能更新**：
   - 繁體中文翻譯詞條若屬普遍性修正，建議同步回饋至上游專案 [`atonnyshen/antigravity2-TW`](https://github.com/atonnyshen/antigravity2-TW)。
   - 儀表核心功能與面板改進，建議同步回饋至 [`elviscjn-cjn/antigravity-context-viewer`](https://github.com/elviscjn-cjn/antigravity-context-viewer)。
   - 若更新 `antigravity2-TW/src/preload_runtime.js`，請務必保留 `CODE_ISOLATION_SELECTOR` 末尾的 Context Meter 隔離選擇器。

