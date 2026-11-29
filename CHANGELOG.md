# 更新紀錄 (CHANGELOG)

## v1.0.0 — 2026-11-29

- **初始整合發布**：
  - 整合 `atonnyshen/antigravity2-TW`（`v3.8.2`）台灣繁體中文在地化與 `elviscjn-cjn/antigravity-context-viewer`（`v0.9.3`）右上角儀表，實測相容 Antigravity `v2.36.0`。
  - 在 `antigravity2-TW/src/preload_runtime.js` 的 `CODE_ISOLATION_SELECTOR` 加入 Context Meter DOM 與 Shadow DOM 隔離選擇器，防止兩套介面互相干擾。
  - 實作 `scripts/apply_tw_with_meter.js`：自動尋找乾淨官方英文基準 `app.asar`、於暫存區先套用繁中化、疊加安裝 `meter` 模組並關閉衝突的內建簡中模組、自動將 Context Meter 面板語言切換為 `zh-TW`，並於寫入後進行 `vm.Script` 語法與 ASAR 完整性驗證（失敗自動回滾快照）。
  - 實作 `scripts/restore_official.js` 與 `scripts/run_logger.js`，提供一鍵還原官方原版與執行日誌紀錄（`last_run.log`）。
  - 提供純 ASCII＋`CRLF` 換行的 Windows 一鍵批次檔 `點兩下安裝繁體中文與右上角儀表.bat` 與 `點兩下還原官方原版.bat`，避免繁中 Windows 下 `chcp 65001` 解析錯位。
  - 新增隔離測試模式 `--dry-run` 與 GitHub Actions CI 檢查工作流。

