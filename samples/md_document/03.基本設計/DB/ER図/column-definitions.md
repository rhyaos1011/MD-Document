# テーブルのキー定義（サンプル）

| テーブル物理名 | 項目物理名 | PK | FK |
|---|---|---|---|
| customer_master | customer_id | ○ |  |
| customer_address | address_id | ○ |  |
| customer_address | customer_id |  | ○ |
| sales_order | order_id | ○ |  |
| sales_order | customer_id |  | ○ |
| sales_order_item | order_item_id | ○ |  |
| sales_order_item | order_id |  | ○ |
| sales_order_item | product_id |  | ○ |
| product_master | product_id | ○ |  |
| product_master | category_id |  | ○ |
| product_category | category_id | ○ |  |
| shipment | shipment_id | ○ |  |
| shipment | order_id |  | ○ |
| shipment_item | shipment_item_id | ○ |  |
| shipment_item | shipment_id |  | ○ |
