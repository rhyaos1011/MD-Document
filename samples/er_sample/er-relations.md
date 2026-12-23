# ERリレーション定義（サンプル）

| 関係ID | 参照元テーブル | 参照元項目 | 参照先テーブル | 参照先項目 | 参照先側 | 参照元側 | 根拠 |
|---|---|---|---|---|---|---|---|
| R001 | customer_address | customer_id | customer_master | customer_id | 1 | N | FK定義 |
| R002 | sales_order | customer_id | customer_master | customer_id | 1 | N | FK定義 |
| R003 | sales_order_item | order_id | sales_order | order_id | 1 | N | FK定義 |
| R004 | sales_order_item | product_id | product_master | product_id | 1 | N | FK定義 |
| R005 | product_master | category_id | product_category | category_id | 1 | N | FK定義 |
| R006 | shipment | order_id | sales_order | order_id | 1 | N | FK定義 |
| R007 | shipment_item | shipment_id | shipment | shipment_id | 1 | N | FK定義 |
