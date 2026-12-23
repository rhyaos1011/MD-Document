# 全テーブル項目定義（サンプル）

| テーブル物理名 | 項目物理名 | PK | FK | 参照先テーブル | 参照先項目 | UNIQUE |
|---|---|---|---|---|---|---|
| customer_master | customer_id | ○ | | | | ○ |
| customer_master | customer_name | | | | | |
| customer_address | address_id | ○ | | | | ○ |
| customer_address | customer_id | | ○ | customer_master | customer_id | |
| sales_order | order_id | ○ | | | | ○ |
| sales_order | customer_id | | ○ | customer_master | customer_id | |
| sales_order_item | order_item_id | ○ | | | | ○ |
| sales_order_item | order_id | | ○ | sales_order | order_id | |
| sales_order_item | product_id | | ○ | product_master | product_id | |
| product_master | product_id | ○ | | | | ○ |
| product_master | category_id | | ○ | product_category | category_id | |
| product_category | category_id | ○ | | | | ○ |
| shipment | shipment_id | ○ | | | | ○ |
| shipment | order_id | | ○ | sales_order | order_id | |
| shipment_item | shipment_item_id | ○ | | | | ○ |
| shipment_item | shipment_id | | ○ | shipment | shipment_id | |
