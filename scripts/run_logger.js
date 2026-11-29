'use strict';

const fs = require('fs');
const path = require('path');

/**
 * 掛載執行紀錄器（僅在非 --dry-run 時寫入工作區 last_run.log），
 * 同時將 console.log / console.warn / console.error 同步寫入檔案以便日後排錯。
 */
function setupRunLogger(workspaceRoot, label, isDryRun) {
  const banner = [
    '==========================================================',
    ` ${label}`,
    ` 執行時間：${new Date().toLocaleString('zh-TW', { hour12: false })}`,
    ` Node.js：v${process.versions.node}`,
    '==========================================================',
  ].join('\n');

  if (isDryRun) {
    console.log(banner);
    return { logPath: null, writeRaw: () => {} };
  }

  const logPath = path.join(workspaceRoot, 'last_run.log');
  try {
    fs.writeFileSync(logPath, banner + '\n', 'utf8');
  } catch { }

  const appendLine = (prefix, args) => {
    try {
      const msg = args.map((a) => (a instanceof Error ? (a.stack || a.message) : (typeof a === 'string' ? a : JSON.stringify(a)))).join(' ');
      fs.appendFileSync(logPath, (prefix ? prefix + ' ' : '') + msg + '\n', 'utf8');
    } catch { }
  };

  const origLog = console.log.bind(console);
  const origWarn = console.warn.bind(console);
  const origError = console.error.bind(console);

  console.log = (...args) => {
    origLog(...args);
    appendLine('', args);
  };
  console.warn = (...args) => {
    origWarn(...args);
    appendLine('[WARN]', args);
  };
  console.error = (...args) => {
    origError(...args);
    appendLine('[ERR]', args);
  };

  origLog(banner);
  return {
    logPath,
    writeRaw: (text) => {
      try { fs.appendFileSync(logPath, String(text) + '\n', 'utf8'); } catch { }
    },
  };
}

module.exports = { setupRunLogger };

