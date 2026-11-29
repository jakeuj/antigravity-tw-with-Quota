# 第三方開源許可與致謝聲明 (Third-Party Notices)

本專案整合以下兩個開源專案並遵循其 MIT License 條款隨附授權聲明。

---

## 1. `atonnyshen/antigravity2-TW`（台灣繁體中文在地化引擎與詞庫）

> 🙏 繁中翻譯來自臺灣開源社群專案 [atonnyshen/antigravity2-TW](https://github.com/atonnyshen/antigravity2-TW)。感謝作者維護！這是社群提供的非官方中文化方案。

- **上游倉庫**：<https://github.com/atonnyshen/antigravity2-TW>
- **採用版本**：`v3.8.2`
- **底層架構溯源**：`qqxpee/antigravity2-cn`（<https://github.com/qqxpee/antigravity2-cn>）
- **本專案所做整合調整**：於 `antigravity2-TW/src/preload_runtime.js` 之 `CODE_ISOLATION_SELECTOR` 新增 Context Meter DOM 容器隔離選擇器，防止重複翻譯儀表介面。

### MIT License 原文（`antigravity2-TW`）

```text
MIT License

Copyright (c) 2026 Atonny Shen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 2. `elviscjn-cjn/antigravity-context-viewer`（右上角上下文、速度與 Token 用量儀表）

- **上游倉庫**：<https://github.com/elviscjn-cjn/antigravity-context-viewer>
- **採用版本**：`v0.9.3`
- **本專案整合方式**：保留完整 `meter` 儀表與設定面板功能（內建 `zh-TW` 面板語系），停用衝突的宿主簡中漢化模組（`chinese`）。
- **其他下游第三方聲明**：`antigravity-context-viewer` 自身所含之第三方授權聲明，請同步參閱 [antigravity-context-viewer/THIRD_PARTY_NOTICES.md](./antigravity-context-viewer/THIRD_PARTY_NOTICES.md)。

### MIT License 原文（`antigravity-context-viewer`）

```text
MIT License

Copyright (c) 2026 Antigravity Context Viewer Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

