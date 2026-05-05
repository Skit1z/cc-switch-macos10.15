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

## 5. Safari 13 (macOS 10.15) 深度渲染与交互修复

### 问题一：点击按钮无响应（后台崩溃）
*   **原因**：应用内部深度依赖了大量现代 JavaScript API，而 Safari 13 并不支持这些 API。尤其是 `zod` 初始化时对 `BigInt` 的全局检查、旧版 `matchMedia` 不支持 `addEventListener`，以及核心 Hook 依赖了 `Object.fromEntries` 和 `Promise.allSettled`。导致组件渲染时在 React 内部静默崩溃。
*   **解决**：在 `src/polyfills.ts` 中手写了针对 Safari 13 的“硬核补丁”（Hardening Polyfills），完全 Mock 补齐了 `BigInt`（转 Number）、`Object.fromEntries`、`Promise.allSettled`、`String.prototype.replaceAll` 和 `Array.prototype.at`，并重写了 `matchMedia` 以兼容现代事件监听，同时完善了 Safari 13 的 WebView 内核指纹检测。

### 问题二：二级界面（Dialog/Panel）透明不可见
*   **原因 1**：现代 CSS 缩写属性 `inset: 0` 在 Safari 13 中完全不被识别，导致绝对定位的全屏弹窗失去宽高。
*   **原因 2**：`framer-motion` 动画库的 `AnimatePresence` 和 `<motion.div>` 在旧版 WebKit 的 Portal 传送门中极易发生渲染层级错乱或透明度卡在 0 的问题。
*   **解决**：修改 `FullScreenPanel.tsx`，对 Safari 13 用户彻底禁用 Framer Motion 动画，直接进行 DOM 渲染。并将所有 `inset: 0` 拆解为 `top: 0; bottom: 0; left: 0; right: 0;`。

### 问题三：UI 排版错乱与“全灰”按钮
*   **原因 1**：Safari 13 的 Flexbox 不支持 `gap` 属性，导致组件挤在一起引发点击穿透。
*   **原因 2**：Tailwind v3 生成了带有斜杠透明度的现代颜色语法 `hsla(var(--primary) / 0.5)`，Safari 13 无法解析该语法，直接将整个背景色规则丢弃。
*   **原因 3**：Tauri 在 macOS 上会自动为原生的 `<button>` 标签渲染古老的系统立体灰色按钮样式。
*   **解决**：
    *   **颜色修复**：将 `tailwind.config.cjs` 和 `index.css` 中的全局变量改为传统的逗号分隔格式，并重写 Tailwind 解析逻辑输出兼容的 `hsla(R, G, B, A)` 语法。使用 `sed` 批量清除了代码中残留的斜杠颜色。
    *   **排版修复**：在全局 CSS 中添加了针对 `.is-safari-13` 的后代选择器伪类后备样式，用 `margin` 模拟出了 `gap` 效果，而无需引入会导致布局崩溃的第三方 Polyfill 插件。
    *   **原生按钮干掉**：在 Tailwind 的 `@layer base` 极低权重层中，给所有 `button` 添加了 `-webkit-appearance: none !important; background-color: transparent;`，完美洗掉了系统灰色底座，同时允许 Tailwind 的 `.bg-blue-500` 等业务样式正常覆盖。

### 问题四：React 嵌套警告与点击拦截
*   **原因**：`ProviderAdvancedConfig.tsx` 中使用了 `<button>` 包裹 Radix 的 `Switch` 组件（本质也是 button），非法的 HTML 嵌套在旧内核下引发了事件冒泡丢失，导致点击不生效。
*   **解决**：将外层容器重构为具有 `role="button"` 和键盘事件支持的 `<div>` 标签。

---
**最终状态**：所有兼容性卡点已被逐一攻破，应用已可在 macOS 10.15 (Safari 13 WKWebView) 环境下流畅运行、正常渲染及交互。
