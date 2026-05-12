<div align="center">

# CC Switch (macOS 10.15 最適化版)

### Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw のオールインワン管理ツール

> **macOS 10.15 (Catalina) 向けに最適化されたバージョンです。**

[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![Platform](https://img.shields.io/badge/platform-macOS%2010.15%2B-blue.svg)]()

[English](README.md) | [中文](README_ZH.md) | 日本語

</div>

## このフォークについて

これは [CC Switch](https://github.com/Skit1z/cc-switch-macos10.15) の **macOS 10.15 (Catalina)** 向け最適化版です。オリジナルプロジェクトは macOS 12 (Monterey) 以降を要件としており、古い macOS バージョンのユーザーは利用できませんでした。このフォークは互換性をバックポートし、Catalina でスムーズに動作するようにしています。

### オリジナルとの違い

- **Safari 13 / WKWebView 互換性** — macOS 10.15 の古い WebKit エンジンで発生する JavaScript・CSS の問題を修正
- **プラットフォーム専用 API の削除** — macOS 11+ の API を互換性のある代替手段に置き換え
- **UI デッドロック修正** — 古い WebView ランタイムの違いによるインタラクティビティ問題を解決
- **パフォーマンスチューニング** — 環境チェックの最適化と不要なプラットフォーム固有オーバーヘッドの削減

完全な機能一覧は[オリジナルプロジェクト](https://github.com/Skit1z/cc-switch-macos10.15)をご覧ください。

## CC Switch を選ぶ理由

最新の AI コーディングは Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw などの CLI ツールに依存していますが、各ツールの設定形式はバラバラです。

**CC Switch** は、5 つの CLI ツールを 1 つのデスクトップアプリで一元管理できます。50 以上の組み込みプリセット、統一 MCP・Skills 管理、システムトレイからの即時切り替え機能を搭載しています。

- **1 つのアプリで 5 つの CLI ツール** — Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw を単一インターフェースで管理
- **手動編集は不要** — 50 以上のプロバイダプリセットを内蔵。選んで切り替えるだけ
- **統一 MCP・Skills 管理** — 1 つのパネルで全アプリの MCP と Skills を双方向同期で管理
- **システムトレイでクイック切り替え** — トレイメニューから即座にプロバイダを切り替え
- **クラウド同期** — Dropbox、OneDrive、iCloud、WebDAV 経由でデバイス間同期
- **使用量・コストトラッキング** — トレンドチャート、詳細リクエストログ、カスタムモデル価格設定

## クイックスタート

1. **ダウンロード** — [Releases](../../releases) ページから最新の macOS 版をダウンロード
2. **インストール** — `.dmg` を開き、CC Switch をアプリケーションフォルダにドラッグ
3. **初回起動** — macOS 10.15 では、右クリックして「開く」を選択して Gatekeeper をバイパスする必要がある場合があります
4. **プロバイダ追加** — 「Add Provider」をクリックし、プリセットまたはカスタム設定を選択
5. **プロバイダ切り替え** — プロバイダを選択して「Enable」をクリック

> **注意**：Claude Code は再起動なしでホットスイッチに対応しています。他のツールはターミナルの再起動が必要です。

## 動作要件

- **macOS 10.15 (Catalina)** 以上

このフォークは macOS 10.15 ユーザー向けです。macOS 12 以降をお使いの場合は、最新機能とアップデートのために[オリジナル版](https://github.com/Skit1z/cc-switch-macos10.15)の使用を推奨します。

## データ保存場所

- **データベース**: `~/.cc-switch/cc-switch.db`（SQLite）
- **ローカル設定**: `~/.cc-switch/settings.json`
- **バックアップ**: `~/.cc-switch/backups/`（自動ローテーション、最新 10 件を保持）
- **Skills**: `~/.cc-switch/skills/`

## ライセンス

このプロジェクトは MIT ライセンスの下で公開されています。

オリジナル著作権 (c) 2025 Jason Young — [CC Switch](https://github.com/Skit1z/cc-switch-macos10.15)
