#!/bin/bash
# Antigravity 台灣繁體中文＋右上角儀表：macOS 套用腳本
#
# Windows 版的 .bat 只做第 1 步；macOS 另外需要第 2、3 步，否則 App 會因完整性檢查無法啟動。
#   1. 執行整合腳本（--force-mac-asar 讓儀表安裝器放行 macOS 完整性檢查）
#   2. 更新 Info.plist 的 ElectronAsarIntegrity 雜湊，並以本機 ad-hoc 簽章重新簽署 App
#   3. 獨立驗證雜湊與簽章
#
# 官方更新後介面變回英文時：按 Cmd+Q 結束 Antigravity，再執行一次這個腳本。
# 需要「系統設定 → 隱私權與安全性 → App 管理」允許執行這個腳本的 App（例如「終端機」）。

set -euo pipefail
cd "$(dirname "$0")"

APP="${ANTIGRAVITY_APP:-/Applications/Antigravity.app}"
ASAR="$APP/Contents/Resources/app.asar"
PLIST="$APP/Contents/Info.plist"
BACKUP_HINT="$HOME/Library/Application Support/AntigravityTW-backup"

on_error() {
  echo ""
  echo "[失敗] 套用沒有完成。若 Antigravity 無法開啟，可用完整備份還原：$BACKUP_HINT"
  echo "       執行紀錄：$(pwd)/last_run.log"
}
trap on_error ERR

if [ ! -f "$ASAR" ]; then
  echo "[停止] 找不到 $ASAR"
  exit 1
fi

if pgrep -f "$APP/Contents/MacOS/" >/dev/null; then
  echo "[停止] Antigravity 仍在執行，請先按 Cmd+Q 完全結束後再執行。"
  exit 1
fi

PROBE="$APP/Contents/Resources/.agy-tw-write-test"
if ! touch "$PROBE" 2>/dev/null; then
  echo "[停止] 沒有修改 $APP 的權限。"
  echo "       請到「系統設定 → 隱私權與安全性 → App 管理」允許執行這個腳本的 App，再重新執行。"
  exit 1
fi
rm -f "$PROBE"

echo "== 1/3 套用台灣繁體中文與右上角儀表 =="
node scripts/apply_tw_with_meter.js --force-mac-asar

echo ""
echo "== 2/3 更新 Info.plist 雜湊並重新簽章 =="
node -e '
const path = require("path");
const engine = require(path.resolve("antigravity2-TW/localization_engine.js"));
if (!engine.resignAppOnMac(process.argv[1])) process.exit(1);
' "$ASAR"

echo ""
echo "== 3/3 驗證 =="
EXPECTED="$(/usr/libexec/PlistBuddy -c 'Print :ElectronAsarIntegrity:Resources/app.asar:hash' "$PLIST")"
ACTUAL="$(node -e '
const fs = require("fs"), crypto = require("crypto");
const buf = fs.readFileSync(process.argv[1]);
const size = buf.readUInt32LE(12);
process.stdout.write(crypto.createHash("sha256").update(buf.subarray(16, 16 + size)).digest("hex"));
' "$ASAR")"
if [ "$EXPECTED" != "$ACTUAL" ]; then
  echo "[失敗] Info.plist 的 app.asar 雜湊 ($EXPECTED) 與實際檔案 ($ACTUAL) 不符，App 會無法啟動。"
  false
fi
echo "Info.plist 雜湊與 app.asar 相符：$ACTUAL"
codesign --verify --deep --strict "$APP"
echo "App 簽章驗證通過（本機 ad-hoc 簽章）"

echo ""
echo "[成功] 已完成。請重新開啟 Antigravity。"
echo "       第一次開啟若跳出鑰匙圈「Antigravity Safe Storage」存取提示，請按「永遠允許」。"
