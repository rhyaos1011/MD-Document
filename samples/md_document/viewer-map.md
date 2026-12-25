# ビューア対応表

設計書フォルダーと、表示に使うビューアの対応です。目次（`viewer/index.html`）と各ビューアがこの表を読みます。
フォルダーは `工程/タスク/成果物` の階層にしています。移動や改名をする場合は、この表の「設計書フォルダー」も合わせてください。
メニューに2回出る設計書（機能一覧、画面一覧など）は、実体を1か所に置き、同じフォルダーを読みます。

- ビューア名: `toc.md` のビューア列に書く名前
- 設計書フォルダー: このファイルがあるフォルダーからの相対パス
- 対象ファイル: 設計書フォルダー内のファイル名
  - `*/*.json` は画面設計書です。`分類フォルダー/…/画面ID/` にJSON、MD、PNG（JSONとMDの名前は任意）の形にします。分類の階層は自由です
  - `*/*.md` は、1件につき1フォルダーの設計書です。`分類フォルダー/…/文書フォルダー/任意の名前.md` の形にします（README.md は対象外。1フォルダーにMDが複数あれば別々の行になります）。分類の階層は自由です。テーブル定義書などを増やすときも、この形の行を足します（ビューアHTMLは `doc/doc-viewer.html`）
  - `*.md` は、設計書フォルダー直下にMDを並べる設計書です（テーブル定義書など）。ファイル名がIDになります（README.md は対象外）
- ビューアHTML: `viewer/` フォルダーからの相対パス
- CRUD図とER図は、`table_list` の行のテーブル一覧も読みます

| ビューア名 | 設計書フォルダー | 対象ファイル | ビューアHTML |
|---|---|---|---|
| feature | 02.要件定義/2.2.a-1 業務機能定義/02_03_業務機能一覧 | feature-list.md | feature_list/feature-list-viewer.html |
| function_doc | 02.要件定義/2.2.a-1 業務機能定義/02_04_業務機能定義書 | */*.md | doc/doc-viewer.html |
| process_doc | 03.基本設計/3.2.b-2 イベント設計/03_18_更新処理設計書 | */*.md | doc/doc-viewer.html |
| screen_list | 02.要件定義/2.2.a-2 画面定義/02_06_画面一覧 | screen-list.md | screen_list/screen-list-viewer.html |
| screen | 02.要件定義/2.2.a-2 画面定義/02_07_画面レイアウト定義書 | */*.json | screen/screen-design.html |
| api_list | 04.詳細設計/その他/API一覧 | api-list.md | api_list/api-list-viewer.html |
| message_list | 03.基本設計/3.2.g-1 メッセージ設計/03_25_メッセージ一覧 | message-list.md | message_list/message-list-viewer.html |
| batch_list | 04.詳細設計/その他/バッチ一覧 | batch-list.md | batch_list/batch-list-viewer.html |
| table_list | 02.要件定義/2.2.c-3 テーブル定義/02_20_テーブル一覧 | table-list.md | table_list/table-list-viewer.html |
| table_doc | 02.要件定義/2.2.c-3 テーブル定義/02_21_テーブル設計書 | *.md | doc/doc-viewer.html |
| view_list | 03.基本設計/3.2.a-6 ビュー設計/03_13_ビュー一覧 | view-list.md | view_list/view-list-viewer.html |
| view_doc | 03.基本設計/3.2.a-6 ビュー設計/03_14_ビュー設計書 | *.md | doc/doc-viewer.html |
| crud | 03.基本設計/3.2.a-4 CRUD表作成/03_12_CRUD表 | crud.md | crud/crud-viewer.html |
| er | 03.基本設計/3.2.a-1 テーブル設計/02_19_ER図 | er-relations.md | er/er-viewer.html |

