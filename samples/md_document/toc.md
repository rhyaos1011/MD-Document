# 目次（左メニューの構成）

目次HTML（`viewer/index.html`）の左メニューは、このファイルの表から作られます。
設計書フォルダーを選択すると、フォルダー内の `toc.md` を読み込みます（複数ある場合は一番浅い階層のもの）。
`toc.md` が無い場合、メニューは表示されません。

## 書き方

- 1行が左メニューの1項目です。表の行の順番どおりに表示されます。
- 工程・分類が空欄の場合は、上の行と同じ値になります。
- ビューア列に、開くビューアの名前を書きます。空欄または `-` は「準備中」になります。
- 使えるビューア名: `feature`（機能一覧）、`function_doc`（機能定義書）、`process_doc`（処理設計書）、`screen`（画面設計書）、`crud`（CRUD図）、`er`（ER図）、`screen_list`（画面一覧）、`api_list`（API一覧）、`message_list`（メッセージ一覧）、`batch_list`（バッチ一覧）、`table_list`（テーブル一覧）、`table_doc`（テーブル定義書）、`view_list`（View一覧）、`view_doc`（View定義書）。新しいビューアを作ったときは `viewer-map.md` に行を追加します。

| 工程 | 分類 | 設計書名 | ビューア |
|---|---|---|---|
| 要件定義 | 業務機能定義 | 機能一覧 | feature |
| | | 機能定義書 | function_doc |
| | 画面定義 | 画面一覧 | screen_list |
| | | 画面レイアウト定義書 | screen |
| | | ロール定義書 | - |
| 基本設計 | 全体 | API一覧 | api_list |
| | | バッチ一覧 | batch_list |
| | 処理設計 | 処理設計書 | process_doc |
| | DB | テーブル一覧 | table_list |
| | | テーブル定義書 | table_doc |
| | | View一覧 | view_list |
| | | View定義書 | view_doc |
| | | ER図 | er |
| | | CRUD図 | crud |
| | 共通 | メッセージ一覧 | message_list |
| | | コード定義 | - |
| 詳細設計 | 帳票 | 帳票設計書 | - |
| | 外部IF | API詳細設計書 | - |
| | | バッチ詳細設計書 | - |
