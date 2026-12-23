# sales_order_item

| カラム物理名 | キー種別 | 参照先 |
|---|---|---|
| order_item_id | PK |  |
| order_id | FK | sales_order.order_id |
| product_id | FK | product_master.product_id |
