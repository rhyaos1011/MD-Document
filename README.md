# MD-Document（設計書Markdown移行プロジェクト）

既存のWord・Excel形式の設計書を、AIが読み取り・作成・修正しやすい形式へ移行するためのリポジトリです。

## 目的

- **AI向け**: Markdownを中心とした構造化データ
- **人間向け**: HTMLによる見やすい閲覧・操作画面
- **変更管理**: GitHub
- **編集環境**: VS Code・AIエージェント
- **実行環境**: Microsoft Edge

最重要方針は **設計情報と表示用UIの分離** です。HTMLは閲覧用の仕組みであり、設計情報の正本をHTML内に持ちません。

## 基本方針

| 項目 | 方針 |
|---|---|
| 設計書の正本 | Markdown中心（複雑な構造は JSON、画面キャプチャは PNG） |
| 閲覧UI | HTML・CSS・JavaScript（ローカルで動作） |
| 実行環境 | Microsoft Edge |
| Webサーバー / Python / Nginx | 使用しない |
| インターネット接続 | 不要 |

## 使い方

1. GitHubからこのリポジトリを取得してローカルに配置する
2. `samples/viewer/index.html` をEdgeで開く
3. 画面上の「設計書フォルダーを選択」ボタンで、設計書のフォルダーを選択する（MD・JSON・PNGを読み込みます）
4. 編集結果はJSON/MDとしてダウンロードされる。元ファイルは自動上書きされないため、ダウンロードしたファイルで正本を差し替える

## フォルダー構成

| パス | 内容 |
|---|---|
| `samples/md_document/` | 設計書の正本（MD・JSON・PNG）。設計書の種類ごとのフォルダーと、目次の `toc.md`、対応表の `viewer-map.md` |
| `samples/viewer/` | 目次（`index.html`）と、設計書の種類ごとのHTML・CSS・JavaScript |
| `docs/` | 規約・移行ルール・未解決事項・依頼プロンプト |

## ドキュメント

- [docs/conventions.md](docs/conventions.md): MD・JSONの記述規約
- [docs/migration-rules.md](docs/migration-rules.md): Word・Excelからの移行ルール
- [docs/open-issues.md](docs/open-issues.md): 未解決事項
