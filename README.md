<div align="center">

# CC Switch (macOS 10.15 Optimized)

### The All-in-One Manager for Claude Code, Codex, Gemini CLI, OpenCode & OpenClaw

> **This is an optimized fork for macOS 10.15 (Catalina).**

[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![Platform](https://img.shields.io/badge/platform-macOS%2010.15%2B-blue.svg)]()

English | [中文](README_ZH.md) | [日本語](README_JA.md)

</div>

## About This Fork

This is a specially optimized version of [CC Switch](https://github.com/Skit1z/cc-switch-macos10.15) for **macOS 10.15 (Catalina)**. The upstream project requires macOS 12 (Monterey) and above, which leaves users on older macOS versions unable to use it. This fork backports compatibility so CC Switch runs smoothly on Catalina.

### What's Different

- **Safari 13 / WKWebView compatibility** — Fixed JavaScript and CSS issues that break on the older WebKit engine in macOS 10.15
- **Removed platform-exclusive APIs** — Replaced macOS 11+ APIs with compatible alternatives
- **UI deadlock fixes** — Resolved interactivity issues caused by differences in the older WebView runtime
- **Performance tuning** — Optimized environment checks and removed unnecessary platform-specific overhead

For the full feature set of CC Switch, see the [upstream project](https://github.com/Skit1z/cc-switch-macos10.15).

## Why CC Switch?

Modern AI-powered coding relies on CLI tools like Claude Code, Codex, Gemini CLI, OpenCode, and OpenClaw — but each has its own configuration format. Switching API providers means manually editing JSON, TOML, or `.env` files.

**CC Switch** gives you a single desktop app to manage all five CLI tools with a visual interface, 50+ built-in provider presets, unified MCP and Skills management, and system tray quick switching.

- **One App, Five CLI Tools** — Manage Claude Code, Codex, Gemini CLI, OpenCode, and OpenClaw from a single interface
- **No More Manual Editing** — 50+ provider presets; just pick and switch
- **Unified MCP & Skills Management** — One panel to manage MCP servers and Skills across apps with bidirectional sync
- **System Tray Quick Switch** — Switch providers instantly from the tray menu
- **Cloud Sync** — Sync provider data across devices via Dropbox, OneDrive, iCloud, or WebDAV
- **Usage & Cost Tracking** — Track spending, requests, and tokens with trend charts and detailed logs

## Quick Start

1. **Download** the latest release for macOS from the [Releases](../../releases) page
2. **Install** — Open the `.dmg` and drag CC Switch to Applications
3. **First Launch** — On macOS 10.15, you may need to right-click the app and select "Open" to bypass Gatekeeper
4. **Add Provider** — Click "Add Provider" and choose a preset or create custom configuration
5. **Switch Provider** — Select a provider and click "Enable"

> **Note**: Claude Code supports hot-switching without restarting the terminal. Other tools require a terminal restart.

## System Requirements

- **macOS 10.15 (Catalina)** and above

This fork specifically targets macOS 10.15 users. If you're on macOS 12 or newer, consider using the [upstream version](https://github.com/Skit1z/cc-switch-macos10.15) for the latest features and updates.

## Data Storage

- **Database**: `~/.cc-switch/cc-switch.db` (SQLite)
- **Local settings**: `~/.cc-switch/settings.json`
- **Backups**: `~/.cc-switch/backups/` (auto-rotated, keeps 10 most recent)
- **Skills**: `~/.cc-switch/skills/`

## License

This project is licensed under the MIT License.

Original work Copyright (c) 2025 Jason Young — [CC Switch](https://github.com/Skit1z/cc-switch-macos10.15)
