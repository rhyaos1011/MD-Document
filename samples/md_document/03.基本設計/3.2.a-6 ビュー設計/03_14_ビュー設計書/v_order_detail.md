# 注文明細照会

## 概要
注文と明細、商品を結合して参照します。

| 項目 | 内容 |
|---|---|
| View物理名 | v_order_detail |
| View論理名 | 注文明細照会 |

## カラム定義
| No. | 項目物理名 | 項目論理名 | 参照元 |
|---|---|---|---|
| 1 | order_id | 注文ID | sales_order.order_id |
| 2 | order_date | 注文日 | sales_order.order_date |
| 3 | product_id | 商品ID | sales_order_item.product_id |
| 4 | product_name | 商品名 | product_master.product_name |
| 5 | quantity | 数量 | sales_order_item.quantity |

## SQL
```sql
CREATE VIEW v_order_detail AS
SELECT o.order_id, o.order_date, i.product_id, p.product_name, i.quantity
FROM sales_order o
INNER JOIN sales_order_item i ON i.order_id = o.order_id
INNER JOIN product_master p ON p.product_id = i.product_id;
```

## 変更履歴
| 版 | 内容 |
|---|---|
| 1.0 | サンプル作成 |
