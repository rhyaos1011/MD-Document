# 商品マスタ

## 概要
商品情報を管理するテーブルです。

| 項目 | 内容 |
|---|---|
| テーブル物理名 | product_master |
| テーブル論理名 | 商品マスタ |

## カラム定義
| No. | 項目物理名 | 項目論理名 | 型 | 桁 | NULL | PK | FK | 備考 |
|---|---|---|---|---|---|---|---|---|
| 1 | product_id | 商品ID | VARCHAR | 10 | 不可 | ○ |  |  |
| 2 | category_id | 商品分類ID | VARCHAR | 6 | 不可 |  | ○ | product_category.category_id |
| 3 | product_name | 商品名 | VARCHAR | 100 | 不可 |  |  |  |

## 変更履歴
| 版 | 内容 |
|---|---|
| 1.0 | サンプル作成 |
