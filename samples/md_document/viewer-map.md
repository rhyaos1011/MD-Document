# ビューア対応表

設計書フォルダーと、表示に使うビューアの対応です。目次（`viewer/index.html`）と各ビューアがこの表を読みます。
フォルダー名を変える場合は、この表の「設計書フォルダー」も同じ名前にしてください。

- ビューア名: `toc.md` のビューア列に書く名前
- 設計書フォルダー: このファイルがあるフォルダーからの相対パス
- 対象ファイル: 設計書フォルダー内のファイル名（画面設計書は `screens/`）
- ビューアHTML: `viewer/` フォルダーからの相対パス
- CRUD図とER図は、`table_list` の行のテーブル一覧も読みます

| ビューア名 | 設計書フォルダー | 対象ファイル | ビューアHTML |
|---|---|---|---|
| feature | 機能一覧 | feature-list.md | feature_list/feature-list-viewer.html |
| screen_list | 画面一覧 | screen-list.md | screen_list/screen-list-viewer.html |
| api_list | API一覧 | api-list.md | api_list/api-list-viewer.html |
| message_list | メッセージ一覧 | message-list.md | message_list/message-list-viewer.html |
| batch_list | バッチ一覧 | batch-list.md | batch_list/batch-list-viewer.html |
| table_list | テーブル一覧 | table-list.md | table_list/table-list-viewer.html |
| crud | CRUD図 | crud.md | crud/crud-viewer.html |
| er | ER図 | er-relations.md | er/er-viewer.html |
| screen | 画面設計書 | screens/ | screen/screen-design.html |
