# 顧客住所一覧

## 概要
顧客と住所を結合して参照します。

| 項目 | 内容 |
|---|---|
| View物理名 | v_customer_address |
| View論理名 | 顧客住所一覧 |

## カラム定義
| No. | 項目物理名 | 項目論理名 | 参照元 |
|---|---|---|---|
| 1 | customer_id | 顧客ID | customer_master.customer_id |
| 2 | customer_name | 顧客名 | customer_master.customer_name |
| 3 | address | 住所 | customer_address.address |

## SQL
```sql
CREATE VIEW v_customer_address AS
SELECT c.customer_id, c.customer_name, a.address
FROM customer_master c
INNER JOIN customer_address a ON a.customer_id = c.customer_id;
```

## 変更履歴
| 版 | 内容 |
|---|---|
| 1.0 | サンプル作成 |
