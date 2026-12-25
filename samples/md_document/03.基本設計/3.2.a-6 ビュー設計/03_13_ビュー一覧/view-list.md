# View一覧

| View ID | View物理名 | View論理名 | 説明 | 参照テーブル | 業務分類 |
|---|---|---|---|---|---|
| V001 | v_customer_address | 顧客住所一覧 | 顧客と住所の参照 | customer_master, customer_address | 顧客管理 |
| V002 | v_order_detail | 注文明細照会 | 注文と明細、商品の参照 | sales_order, sales_order_item, product_master | 受注管理 |
| V003 | v_shipment_status | 出荷状況照会 | 注文ごとの出荷状況の参照 | sales_order, shipment | 出荷管理 |
