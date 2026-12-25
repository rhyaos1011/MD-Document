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
| `samples/md_document/` | 設計書の正本（MD・JSON・PNG）。`工程/タスク/成果物` の階層のフォルダーと、目次の `toc.md`、対応表の `viewer-map.md` |
| `samples/viewer/` | 目次（`index.html`）と、設計書の種類ごとのHTML・CSS・JavaScript |
| `docs/` | 規約・移行ルール・未解決事項・依頼プロンプト |

## 設計書を手動で追加する

### 一覧形式（表）の設計書

例として「コード定義」を追加します。

1. MDを作ります（`samples/md_document/03.基本設計/3.2.a-2 コード定義/03_10_コード定義書/code-list.md`）。

   ```markdown
   # コード定義

   | コードID | コード名 | 値 | 表示名 |
   |---|---|---|---|
   | C001 | 受注状態 | 1 | 受付済 |
   ```

2. `samples/viewer/api_list/api-list-viewer.html` を `samples/viewer/code_list/code-list-viewer.html` にコピーし、コピー先で次の3つをすべて置換します。

   | 置換前 | 置換後 |
   |---|---|
   | `api-list` | `code-list` |
   | `api_list` | `code_list` |
   | `API一覧` | `コード定義` |

3. `samples/md_document/viewer-map.md` に1行足します。

   ```markdown
   | code_list | 03.基本設計/3.2.a-2 コード定義/03_10_コード定義書 | code-list.md | code_list/code-list-viewer.html |
   ```

4. `samples/md_document/toc.md` の「コード定義」の行で、ビューア列を `-` から `code_list` に変えます（行が無ければ足します）。

5. `samples/viewer/index.html` を再読み込みして、フォルダーを選び直します。「コード定義」の件数が `1` になれば完了です。

目次から開くには、設計書フォルダーに `toc.md`（メニュー）と `viewer-map.md`（対応表）の両方が必要です。

### そのほかの場合

| 追加するもの | 手順 |
|---|---|
| 既存の一覧の行や列 | MDを直すだけ |
| 機能定義書（1件につき1フォルダー） | `02.要件定義/2.2.a-1 業務機能定義/02_04_業務機能定義書/01_MasterData/MST03_XXX/` を作り、MD（名前は任意）を置く |
| 処理設計書（1件につき1フォルダー） | `03.基本設計/3.2.b-2 イベント設計/03_18_更新処理設計書/01_MasterData/MST03_XXX/` を作り、MD（名前は任意）を置く |
| テーブル定義書・View定義書 | `02.要件定義/2.2.c-3 テーブル定義/02_21_テーブル設計書/` などの直下に、`物理名.md` を置く |
| 画面設計書の画面 | `02.要件定義/2.2.a-2 画面定義/02_07_画面レイアウト定義書/01_Master/MST01/MST01S003/` のように画面IDのフォルダーを作り、MD・JSON・PNGを置く（分類フォルダーは自由。画面IDは重複させない） |
| 準備中のメニュー項目 | `toc.md` に行を足し、ビューア列を `-` にする |
| 新しい種類の設計書 | 下の「新しい種類の設計書」を参照 |

### 新しい種類の設計書

見せ方によって、新しいHTMLが要るかどうかが変わります。

| 設計書の形 | 新しいHTML | `viewer-map.md` の対象ファイル | `viewer-map.md` のビューアHTML |
|---|---|---|---|
| 表の一覧 | 既存の一覧用HTMLをコピーする（上の「コード定義」の例） | MDのファイル名 | コピーしたHTML |
| 文章中心（1件につき1フォルダー） | 不要 | `*/*.md` | `doc/doc-viewer.html` |
| 文章中心（直下にMDを並べる） | 不要 | `*.md` | `doc/doc-viewer.html` |
| 図やマトリクスなど、独自の見せ方 | 作る | MDのファイル名 | 作ったHTML |

手順は次のとおりです。

1. 設計書フォルダー（`工程/タスク/成果物`）にMDを作ります。必要に応じて、PNGやJSONも置きます
2. 新しいHTMLが要る場合は、そのMDを読んで表示するHTMLを `samples/viewer/` に作ります（依頼プロンプトは [docs/prompts/new-viewer.md](docs/prompts/new-viewer.md)）
3. `samples/md_document/viewer-map.md` に1行足します
4. `samples/md_document/toc.md` の該当行のビューア列に、ビューア名を書きます

文章中心の設計書で使える書き方は、[docs/conventions.md](docs/conventions.md) を参照してください。

### うまくいかないとき

| 症状 | 確認すること |
|---|---|
| 「準備中」のまま | `toc.md` と `viewer-map.md` のビューア名が一致しているか |
| 件数が `−` | フォルダー名とファイル名が、対応表と一致しているか |
| 開くと「ありません」と出る | HTML内の置換漏れがないか |

## ドキュメント

- [docs/conventions.md](docs/conventions.md): MD・JSONの記述規約
- [docs/migration-rules.md](docs/migration-rules.md): Word・Excelからの移行ルール
- [docs/open-issues.md](docs/open-issues.md): 未解決事項
