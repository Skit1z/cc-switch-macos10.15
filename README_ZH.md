<div align="center">

# CC Switch (macOS 10.15 优化版)

### Claude Code、Codex、Gemini CLI、OpenCode 和 OpenClaw 的全方位管理工具

> **这是专门为 macOS 10.15 (Catalina) 优化的版本。**

[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![Platform](https://img.shields.io/badge/platform-macOS%2010.15%2B-blue.svg)]()

[English](README.md) | 中文 | [日本語](README_JA.md)

</div>

## 关于此分支

这是 [CC Switch](https://github.com/Skit1z/cc-switch-macos10.15) 针对 **macOS 10.15 (Catalina)** 的优化版本。原版项目要求 macOS 12 (Monterey) 及以上，导致旧版 macOS 用户无法使用。本分支将兼容性回移，使 CC Switch 可以在 Catalina 上正常运行。

### 与原版的区别

- **Safari 13 / WKWebView 兼容性修复** — 修复了在 macOS 10.15 较旧 WebKit 引擎上出现的 JavaScript 和 CSS 问题
- **移除了平台独占 API** — 用兼容方案替换了 macOS 11+ 才有的 API
- **UI 死锁修复** — 解决了旧版 WebView 运行时差异导致的交互无响应问题
- **性能调优** — 优化了环境检测逻辑，去除了不必要的平台特定开销

完整功能介绍请查看[原版项目](https://github.com/Skit1z/cc-switch-macos10.15)。

## 为什么选择 CC Switch？

现代 AI 编程依赖于 Claude Code、Codex、Gemini CLI、OpenCode 和 OpenClaw 等 CLI 工具，但每个工具的配置格式各不相同。切换 API 供应商意味着手动编辑 JSON、TOML 或 `.env` 文件。

**CC Switch** 提供一个桌面应用来管理所有五个 CLI 工具，包含可视化界面、50+ 供应商预设、统一的 MCP 和 Skills 管理以及系统托盘快速切换功能。

- **一个应用，五个 CLI 工具** — 在单一界面中管理 Claude Code、Codex、Gemini CLI、OpenCode 和 OpenClaw
- **告别手动编辑** — 50+ 供应商预设，选择即切换
- **统一 MCP 和 Skills 管理** — 一个面板管理所有应用的 MCP 服务器和 Skills，支持双向同步
- **系统托盘快速切换** — 从托盘菜单即时切换供应商
- **云同步** — 通过 Dropbox、OneDrive、iCloud 或 WebDAV 在不同设备间同步数据
- **用量与成本追踪** — 趋势图表、详细请求日志、自定义模型定价

## 快速开始

1. **下载** — 从 [Releases](../../releases) 页面下载最新版 macOS 安装包
2. **安装** — 打开 `.dmg` 文件，将 CC Switch 拖入应用程序文件夹
3. **首次启动** — 在 macOS 10.15 上，可能需要右键点击应用并选择"打开"以绕过 Gatekeeper
4. **添加供应商** — 点击"添加供应商"，选择预设或创建自定义配置
5. **切换供应商** — 选择供应商，点击"启用"

> **注意**：Claude Code 支持热切换，无需重启终端。其他工具需要重启终端才能生效。

## 系统要求

- **macOS 10.15 (Catalina)** 及以上

本分支专门面向 macOS 10.15 用户。如果你使用的是 macOS 12 或更新版本，建议使用[原版](https://github.com/Skit1z/cc-switch-macos10.15)以获取最新功能和更新。

## 数据存储位置

- **数据库**：`~/.cc-switch/cc-switch.db`（SQLite）
- **本地设置**：`~/.cc-switch/settings.json`
- **备份**：`~/.cc-switch/backups/`（自动轮换，保留最近 10 个）
- **Skills**：`~/.cc-switch/skills/`

## 许可证

本项目采用 MIT 许可证。

原作者版权所有 (c) 2025 Jason Young — [CC Switch](https://github.com/Skit1z/cc-switch-macos10.15)
