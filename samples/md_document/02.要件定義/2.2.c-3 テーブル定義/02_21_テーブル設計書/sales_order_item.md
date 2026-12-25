# 注文明細

## 概要
注文の明細行を管理するテーブルです。

| 項目 | 内容 |
|---|---|
| テーブル物理名 | sales_order_item |
| テーブル論理名 | 注文明細 |

## カラム定義
| No. | 項目物理名 | 項目論理名 | 型 | 桁 | NULL | PK | FK | 備考 |
|---|---|---|---|---|---|---|---|---|
| 1 | order_item_id | 注文明細ID | VARCHAR | 14 | 不可 | ○ |  |  |
| 2 | order_id | 注文ID | VARCHAR | 12 | 不可 |  | ○ | sales_order.order_id |
| 3 | product_id | 商品ID | VARCHAR | 10 | 不可 |  | ○ | product_master.product_id |
| 4 | quantity | 数量 | INTEGER |  | 不可 |  |  |  |

## 変更履歴
| 版 | 内容 |
|---|---|
| 1.0 | サンプル作成 |
