'use strict';

/**
 * Antigravity 一鍵還原官方英文原版 app.asar
 *
 * 支援 --dry-run 模式做隔離測試。
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const childProcess = require('child_process');

const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const TW_DIR = path.join(WORKSPACE_ROOT, 'antigravity2-TW');
const CV_DIR = path.join(WORKSPACE_ROOT, 'antigravity-context-viewer');

const { inspectAsarProfile } = require('./apply_tw_with_meter');
const { findAsarPath, getStateDir } = require(path.join(CV_DIR, 'asar-engine.js'));
const { setupRunLogger } = require('./run_logger');

function parseArgs(argv) {
  const args = { dryRun: false, dryRunDir: null, noKill: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') args.dryRun = true;
    else if (a === '--no-kill') args.noKill = true;
    else if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--dry-run-dir' && argv[i + 1]) args.dryRunDir = path.resolve(argv[++i]);
  }
  return args;
}

function isAntigravityRunning() {
  if (process.platform !== 'win32') return false;
  try {
    const out = childProcess.execSync('tasklist /fi "imagename eq Antigravity.exe" /nh', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    return out.toLowerCase().includes('antigravity.exe');
  } catch {
    return false;
  }
}

function closeAntigravityProcesses() {
  console.log('[步驟] 偵測到 Antigravity.exe 正在執行，正在關閉以解除檔案鎖...');
  try { childProcess.execSync('taskkill /im Antigravity.exe >nul 2>nul'); } catch { }
  const buf = new SharedArrayBuffer(4);
  const arr = new Int32Array(buf);
  for (let i = 0; i < 10; i++) {
    Atomics.wait(arr, 0, 0, 300);
    if (!isAntigravityRunning()) break;
  }
  if (isAntigravityRunning()) {
    try { childProcess.execSync('taskkill /f /im Antigravity.exe /t >nul 2>nul'); } catch { }
    for (let i = 0; i < 10; i++) {
      Atomics.wait(arr, 0, 0, 300);
      if (!isAntigravityRunning()) break;
    }
  }
  if (isAntigravityRunning()) {
    throw new Error('無法自動關閉 Antigravity.exe，請手動完全退出後再重試。');
  }
}

function findOfficialBackup(targetAsar, stateDir) {
  const targetInfo = inspectAsarProfile(targetAsar);
  if (!targetInfo.valid) {
    throw new Error(`無法讀取目標 app.asar：${targetInfo.reason}`);
  }
  const targetVersion = targetInfo.version;
  const targetKey = crypto.createHash('sha256').update(path.resolve(targetAsar)).digest('hex').slice(0, 8);
  const resDir = path.dirname(targetAsar);

  const candidates = [
    path.join(resDir, 'app.asar.bak'),
    path.join(stateDir, 'backups', `app-${targetVersion}-${targetKey}-base.asar`),
  ];

  const backupDir = path.join(stateDir, 'backups');
  if (fs.existsSync(backupDir)) {
    for (const f of fs.readdirSync(backupDir)) {
      if (f.startsWith(`app-${targetVersion}-`) && f.endsWith('-base.asar')) {
        candidates.push(path.join(backupDir, f));
      }
    }
  }

  for (const cand of candidates) {
    if (!fs.existsSync(cand)) continue;
    const info = inspectAsarProfile(cand);
    if (info.valid && info.isClean && info.version === targetVersion) {
      return { path: cand, version: info.version };
    }
  }
  throw new Error(`找不到版本 v${targetVersion} 的乾淨官方英文備份檔，無法自動還原。`);
}

function restoreOfficial(args) {
  const isDryRun = Boolean(args.dryRun);
  let targetAsar;
  let stateDir;

  if (isDryRun) {
    if (!args.dryRunDir) {
      throw new Error('--dry-run 模式需指定 --dry-run-dir <dir>');
    }
    targetAsar = path.join(args.dryRunDir, 'app', 'resources', 'app.asar');
    stateDir = path.join(args.dryRunDir, 'state');
  } else {
    targetAsar = findAsarPath();
    stateDir = getStateDir();
  }

  if (!isDryRun && !args.noKill && isAntigravityRunning()) {
    closeAntigravityProcesses();
  }

  const currentInfo = inspectAsarProfile(targetAsar);
  if (currentInfo.valid && currentInfo.isClean) {
    console.log(`[提示] 目前的 app.asar (v${currentInfo.version}) 已經是官方原版英文，無須還原。`);
    return { ok: true, alreadyClean: true };
  }

  const backup = findOfficialBackup(targetAsar, stateDir);
  console.log(`[步驟] 找到官方英文備份 (v${backup.version})：${backup.path}`);

  const resDir = path.dirname(targetAsar);
  const tmpFile = path.join(resDir, `app.asar.restore_${Date.now()}`);
  fs.copyFileSync(backup.path, tmpFile);
  fs.renameSync(tmpFile, targetAsar);

  const afterInfo = inspectAsarProfile(targetAsar);
  if (!afterInfo.valid || !afterInfo.isClean) {
    throw new Error('還原後驗證失敗：目標檔案非乾淨官方原版。');
  }

  if (!isDryRun) {
    try {
      const engine = require(path.join(TW_DIR, 'localization_engine.js'));
      if (typeof engine.cleanElectronCache === 'function') {
        engine.cleanElectronCache();
      }
    } catch { }
  }

  console.log(`[成功] 已還原為官方原版英文 (v${afterInfo.version})：${targetAsar}`);
  return { ok: true, version: afterInfo.version };
}

if (require.main === module) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log('用法: node scripts/restore_official.js [--dry-run --dry-run-dir <dir>] [--no-kill]');
    process.exit(0);
  }
  const logger = setupRunLogger(WORKSPACE_ROOT, 'Antigravity 官方原版英文還原程式', args.dryRun);
  try {
    restoreOfficial(args);
  } catch (err) {
    console.error(`[錯誤] ${err && err.stack ? err.stack : err.message}`);
    if (logger.logPath) {
      console.error(`[日誌] 完整執行紀錄已保存至：${logger.logPath}`);
    }
    process.exit(1);
  }
}

module.exports = { restoreOfficial };

