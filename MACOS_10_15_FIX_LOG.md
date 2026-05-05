# macOS 10.15 (Catalina) 兼容性修复日志

本文档记录了为使 CC Switch 在 macOS 10.15 版本上正常运行所做的所有尝试与代码改动。

## 1. 渲染进程 (Webview) 兼容性修复

### 问题：应用启动后白屏
*   **原因 1：ES2020 语法不支持**
    *   macOS 10.15 的 WKWebView 基于 Safari 13 内核，不支持可选链 (`?.`)、空值合并 (`??`) 等 ES2020 特性。
    *   **解决**：在 `vite.config.ts` 中将 `build.target` 设为 `["es2019", "safari13"]`，强制 esbuild 进行语法降级。同时引入 `@vitejs/plugin-legacy` 生成兼容性代码块。
*   **原因 2：BigInt 字面量导致的解析错误**
    *   `smol-toml` 库在 1.4.0 版本后使用了 `0n` 等 BigInt 字面量。Safari 13 无法解析该语法且 esbuild 无法将其降级。
    *   **解决**：将 `smol-toml` 降级并锁定在 `~1.3.4` 版本。
*   **原因 3：缺失核心 Web API**
    *   Safari 13 缺失 `globalThis` 和 `ResizeObserver` (后者常用于 UI 库)。
    *   **解决**：创建 `src/polyfills.ts` 手动注入垫片，并在 `index.html` 中确保其在所有业务模块前加载。

## 2. 后端 (Rust/Tauri) 原生崩溃修复

### 问题：应用启动时直接闪退
*   **报错信息**：`failed overriding protocol method -[WKNavigationDelegate webView:navigationAction:didBecomeDownload:]: method not found`
*   **原因**：Tauri 底层的 `objc2` 库在初始化时执行了严格的协议方法检查。而 `didBecomeDownload` 仅在 macOS 11.3+ 中存在，10.15 系统中找不到此方法，导致 `objc2` 触发调试断言并 panic。
*   **尝试 1**：执行 `cargo update` 将 `tauri` (2.11.0) 和 `wry` (0.55.0) 更新至最新版，尝试利用上游已有的兼容性修补。
*   **尝试 2 (生效方案)**：在 `src-tauri/Cargo.toml` 中为 `objc2` 包单独配置 `debug-assertions = false`。这是 Tauri 社区推荐的绕过方案，能够跳过那个会导致 panic 的检查。

## 3. 构建配置调整

*   **deployment-target**：在 `src-tauri/tauri.conf.json` 和 `src-tauri/Info.plist` 中明确将最小支持版本设为 `10.15`。
*   **CI 流程**：在 `.github/workflows/release.yml` 中注入 `MACOSX_DEPLOYMENT_TARGET: "10.15"` 环境变量，确保云端打包产物也符合兼容性要求。
*   **本地构建优化**：在 `tauri.conf.json` 中禁用了 `createUpdaterArtifacts` 和更新公钥校验，以便在没有私钥的环境下也能完成本地打包测试。

## 4. 辅助工具

*   **错误捕获器**：在 `src/index.html` 顶部注入了 `window.onerror` 捕获器。如果未来发生 JS 层面的崩溃，错误信息会直接以红色横幅形式显示在屏幕上，方便调试。

---
**状态**：目前原生崩溃已修复，语法层面的 Polyfill 已就绪。等待用户反馈预览界面的渲染情况。
