# ER図サンプル

- `viewer/er/er-viewer.html`：白背景のローカルER図ビューア
- `../テーブル一覧/table-list.md`：業務分類・テーブル一覧
- `column-definitions.md`：各テーブルのPK/FK（全項目はテーブル定義書に書く）
- `er-relations.md`：リレーション定義
- `docs/prompts/er.md`（リポジトリ直下から）：別AIに旧設計書を移行させる依頼文

使い方：Edgeで `viewer/er/er-viewer.html` を開き、「設計書フォルダー」で `md_document` フォルダーを選択してください。テーブルをクリックすると直接関連するテーブル・線が強調されます。データは架空のサンプルです。

サンプルHTMLは閲覧用の簡易実装です。関係線の接続位置や多重度ラベル、複合FKの厳密な表示は本実装時に拡張してください。
