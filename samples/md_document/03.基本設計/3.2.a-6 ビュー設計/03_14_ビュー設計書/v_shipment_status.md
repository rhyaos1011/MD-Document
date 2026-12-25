# 出荷状況照会

## 概要
注文ごとの出荷状況を参照します。

| 項目 | 内容 |
|---|---|
| View物理名 | v_shipment_status |
| View論理名 | 出荷状況照会 |

## カラム定義
| No. | 項目物理名 | 項目論理名 | 参照元 |
|---|---|---|---|
| 1 | order_id | 注文ID | sales_order.order_id |
| 2 | shipment_id | 出荷ID | shipment.shipment_id |
| 3 | shipped_date | 出荷日 | shipment.shipped_date |

## SQL
```sql
CREATE VIEW v_shipment_status AS
SELECT o.order_id, s.shipment_id, s.shipped_date
FROM sales_order o
LEFT JOIN shipment s ON s.order_id = o.order_id;
```

## 変更履歴
| 版 | 内容 |
|---|---|
| 1.0 | サンプル作成 |
