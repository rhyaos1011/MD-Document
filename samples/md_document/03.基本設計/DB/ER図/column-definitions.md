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
| customer_history | customer_history_id | ○ |  |
| customer_history | customer_id |  | ○ |
| customer_attachment | customer_attachment_id | ○ |  |
| customer_attachment | customer_id |  | ○ |
| customer_setting | customer_id | ○ | ○ |
| customer_contract_type | customer_contract_type_id | ○ |  |
| customer_contract | customer_contract_id | ○ |  |
| customer_contract | customer_contract_type_id |  | ○ |
| customer_contract | customer_id |  | ○ |
| customer_contract_detail | customer_contract_detail_id | ○ |  |
| customer_contract_detail | customer_contract_id |  | ○ |
| customer_contract_extension | customer_contract_id | ○ | ○ |
| customer_contract_history | customer_contract_history_id | ○ |  |
| customer_contract_history | customer_contract_id |  | ○ |
| customer_contact_type | customer_contact_type_id | ○ |  |
| customer_contact | customer_contact_id | ○ |  |
| customer_contact | customer_contact_type_id |  | ○ |
| customer_contact | customer_id |  | ○ |
| customer_contact_detail | customer_contact_detail_id | ○ |  |
| customer_contact_detail | customer_contact_id |  | ○ |
| customer_contact_extension | customer_contact_id | ○ | ○ |
| customer_contact_history | customer_contact_history_id | ○ |  |
| customer_contact_history | customer_contact_id |  | ○ |
| customer_rank_type | customer_rank_type_id | ○ |  |
| customer_rank | customer_rank_id | ○ |  |
| customer_rank | customer_rank_type_id |  | ○ |
| customer_rank | customer_id |  | ○ |
| customer_rank_detail | customer_rank_detail_id | ○ |  |
| customer_rank_detail | customer_rank_id |  | ○ |
| customer_rank_extension | customer_rank_id | ○ | ○ |
| customer_rank_history | customer_rank_history_id | ○ |  |
| customer_rank_history | customer_rank_id |  | ○ |
| sales_order_history | sales_order_history_id | ○ |  |
| sales_order_history | order_id |  | ○ |
| sales_order_attachment | sales_order_attachment_id | ○ |  |
| sales_order_attachment | order_id |  | ○ |
| sales_order_setting | order_id | ○ | ○ |
| quotation_type | quotation_type_id | ○ |  |
| quotation | quotation_id | ○ |  |
| quotation | quotation_type_id |  | ○ |
| quotation | order_id |  | ○ |
| quotation | customer_id |  | ○ |
| quotation_detail | quotation_detail_id | ○ |  |
| quotation_detail | quotation_id |  | ○ |
| quotation_extension | quotation_id | ○ | ○ |
| quotation_history | quotation_history_id | ○ |  |
| quotation_history | quotation_id |  | ○ |
| sales_return_type | sales_return_type_id | ○ |  |
| sales_return | sales_return_id | ○ |  |
| sales_return | sales_return_type_id |  | ○ |
| sales_return | order_id |  | ○ |
| sales_return_detail | sales_return_detail_id | ○ |  |
| sales_return_detail | sales_return_id |  | ○ |
| sales_return_extension | sales_return_id | ○ | ○ |
| sales_return_history | sales_return_history_id | ○ |  |
| sales_return_history | sales_return_id |  | ○ |
| sales_contract_type | sales_contract_type_id | ○ |  |
| sales_contract | sales_contract_id | ○ |  |
| sales_contract | sales_contract_type_id |  | ○ |
| sales_contract | order_id |  | ○ |
| sales_contract_detail | sales_contract_detail_id | ○ |  |
| sales_contract_detail | sales_contract_id |  | ○ |
| sales_contract_extension | sales_contract_id | ○ | ○ |
| sales_contract_history | sales_contract_history_id | ○ |  |
| sales_contract_history | sales_contract_id |  | ○ |
| product_history | product_history_id | ○ |  |
| product_history | product_id |  | ○ |
| product_attachment | product_attachment_id | ○ |  |
| product_attachment | product_id |  | ○ |
| product_setting | product_id | ○ | ○ |
| brand_type | brand_type_id | ○ |  |
| brand | brand_id | ○ |  |
| brand | brand_type_id |  | ○ |
| brand | product_id |  | ○ |
| brand_detail | brand_detail_id | ○ |  |
| brand_detail | brand_id |  | ○ |
| brand_extension | brand_id | ○ | ○ |
| brand_history | brand_history_id | ○ |  |
| brand_history | brand_id |  | ○ |
| product_set_type | product_set_type_id | ○ |  |
| product_set | product_set_id | ○ |  |
| product_set | product_set_type_id |  | ○ |
| product_set | product_id |  | ○ |
| product_set_detail | product_set_detail_id | ○ |  |
| product_set_detail | product_set_id |  | ○ |
| product_set_extension | product_set_id | ○ | ○ |
| product_set_history | product_set_history_id | ○ |  |
| product_set_history | product_set_id |  | ○ |
| price_list_type | price_list_type_id | ○ |  |
| price_list | price_list_id | ○ |  |
| price_list | price_list_type_id |  | ○ |
| price_list | product_id |  | ○ |
| price_list_detail | price_list_detail_id | ○ |  |
| price_list_detail | price_list_id |  | ○ |
| price_list_extension | price_list_id | ○ | ○ |
| price_list_history | price_list_history_id | ○ |  |
| price_list_history | price_list_id |  | ○ |
| shipment_history | shipment_history_id | ○ |  |
| shipment_history | shipment_id |  | ○ |
| shipment_attachment | shipment_attachment_id | ○ |  |
| shipment_attachment | shipment_id |  | ○ |
| shipment_setting | shipment_id | ○ | ○ |
| carrier_type | carrier_type_id | ○ |  |
| carrier | carrier_id | ○ |  |
| carrier | carrier_type_id |  | ○ |
| carrier | shipment_id |  | ○ |
| carrier_detail | carrier_detail_id | ○ |  |
| carrier_detail | carrier_id |  | ○ |
| carrier_extension | carrier_id | ○ | ○ |
| carrier_history | carrier_history_id | ○ |  |
| carrier_history | carrier_id |  | ○ |
| delivery_type | delivery_type_id | ○ |  |
| delivery | delivery_id | ○ |  |
| delivery | delivery_type_id |  | ○ |
| delivery | shipment_id |  | ○ |
| delivery | address_id |  | ○ |
| delivery_detail | delivery_detail_id | ○ |  |
| delivery_detail | delivery_id |  | ○ |
| delivery_extension | delivery_id | ○ | ○ |
| delivery_history | delivery_history_id | ○ |  |
| delivery_history | delivery_id |  | ○ |
| packing_type | packing_type_id | ○ |  |
| packing | packing_id | ○ |  |
| packing | packing_type_id |  | ○ |
| packing | shipment_id |  | ○ |
| packing_detail | packing_detail_id | ○ |  |
| packing_detail | packing_id |  | ○ |
| packing_extension | packing_id | ○ | ○ |
| packing_history | packing_history_id | ○ |  |
| packing_history | packing_id |  | ○ |
| warehouse_type | warehouse_type_id | ○ |  |
| warehouse | warehouse_id | ○ |  |
| warehouse | warehouse_type_id |  | ○ |
| warehouse_detail | warehouse_detail_id | ○ |  |
| warehouse_detail | warehouse_id |  | ○ |
| warehouse_extension | warehouse_id | ○ | ○ |
| warehouse_history | warehouse_history_id | ○ |  |
| warehouse_history | warehouse_id |  | ○ |
| stock_type | stock_type_id | ○ |  |
| stock | stock_id | ○ |  |
| stock | stock_type_id |  | ○ |
| stock | warehouse_id |  | ○ |
| stock | product_id |  | ○ |
| stock_detail | stock_detail_id | ○ |  |
| stock_detail | stock_id |  | ○ |
| stock_extension | stock_id | ○ | ○ |
| stock_history | stock_history_id | ○ |  |
| stock_history | stock_id |  | ○ |
| stock_transfer_type | stock_transfer_type_id | ○ |  |
| stock_transfer | stock_transfer_id | ○ |  |
| stock_transfer | stock_transfer_type_id |  | ○ |
| stock_transfer | warehouse_id |  | ○ |
| stock_transfer_detail | stock_transfer_detail_id | ○ |  |
| stock_transfer_detail | stock_transfer_id |  | ○ |
| stock_transfer_extension | stock_transfer_id | ○ | ○ |
| stock_transfer_history | stock_transfer_history_id | ○ |  |
| stock_transfer_history | stock_transfer_id |  | ○ |
| stocktaking_type | stocktaking_type_id | ○ |  |
| stocktaking | stocktaking_id | ○ |  |
| stocktaking | stocktaking_type_id |  | ○ |
| stocktaking | warehouse_id |  | ○ |
| stocktaking_detail | stocktaking_detail_id | ○ |  |
| stocktaking_detail | stocktaking_id |  | ○ |
| stocktaking_extension | stocktaking_id | ○ | ○ |
| stocktaking_history | stocktaking_history_id | ○ |  |
| stocktaking_history | stocktaking_id |  | ○ |
| supplier_type | supplier_type_id | ○ |  |
| supplier | supplier_id | ○ |  |
| supplier | supplier_type_id |  | ○ |
| supplier_detail | supplier_detail_id | ○ |  |
| supplier_detail | supplier_id |  | ○ |
| supplier_extension | supplier_id | ○ | ○ |
| supplier_history | supplier_history_id | ○ |  |
| supplier_history | supplier_id |  | ○ |
| purchase_order_type | purchase_order_type_id | ○ |  |
| purchase_order | purchase_order_id | ○ |  |
| purchase_order | purchase_order_type_id |  | ○ |
| purchase_order | supplier_id |  | ○ |
| purchase_order | product_id |  | ○ |
| purchase_order_detail | purchase_order_detail_id | ○ |  |
| purchase_order_detail | purchase_order_id |  | ○ |
| purchase_order_extension | purchase_order_id | ○ | ○ |
| purchase_order_history | purchase_order_history_id | ○ |  |
| purchase_order_history | purchase_order_id |  | ○ |
| receiving_type | receiving_type_id | ○ |  |
| receiving | receiving_id | ○ |  |
| receiving | receiving_type_id |  | ○ |
| receiving | supplier_id |  | ○ |
| receiving | warehouse_id |  | ○ |
| receiving_detail | receiving_detail_id | ○ |  |
| receiving_detail | receiving_id |  | ○ |
| receiving_extension | receiving_id | ○ | ○ |
| receiving_history | receiving_history_id | ○ |  |
| receiving_history | receiving_id |  | ○ |
| purchase_return_type | purchase_return_type_id | ○ |  |
| purchase_return | purchase_return_id | ○ |  |
| purchase_return | purchase_return_type_id |  | ○ |
| purchase_return | supplier_id |  | ○ |
| purchase_return_detail | purchase_return_detail_id | ○ |  |
| purchase_return_detail | purchase_return_id |  | ○ |
| purchase_return_extension | purchase_return_id | ○ | ○ |
| purchase_return_history | purchase_return_history_id | ○ |  |
| purchase_return_history | purchase_return_id |  | ○ |
| billing_account_type | billing_account_type_id | ○ |  |
| billing_account | billing_account_id | ○ |  |
| billing_account | billing_account_type_id |  | ○ |
| billing_account | customer_id |  | ○ |
| billing_account_detail | billing_account_detail_id | ○ |  |
| billing_account_detail | billing_account_id |  | ○ |
| billing_account_extension | billing_account_id | ○ | ○ |
| billing_account_history | billing_account_history_id | ○ |  |
| billing_account_history | billing_account_id |  | ○ |
| invoice_type | invoice_type_id | ○ |  |
| invoice | invoice_id | ○ |  |
| invoice | invoice_type_id |  | ○ |
| invoice | billing_account_id |  | ○ |
| invoice | order_id |  | ○ |
| invoice_detail | invoice_detail_id | ○ |  |
| invoice_detail | invoice_id |  | ○ |
| invoice_extension | invoice_id | ○ | ○ |
| invoice_history | invoice_history_id | ○ |  |
| invoice_history | invoice_id |  | ○ |
| billing_closing_type | billing_closing_type_id | ○ |  |
| billing_closing | billing_closing_id | ○ |  |
| billing_closing | billing_closing_type_id |  | ○ |
| billing_closing | billing_account_id |  | ○ |
| billing_closing_detail | billing_closing_detail_id | ○ |  |
| billing_closing_detail | billing_closing_id |  | ○ |
| billing_closing_extension | billing_closing_id | ○ | ○ |
| billing_closing_history | billing_closing_history_id | ○ |  |
| billing_closing_history | billing_closing_id |  | ○ |
| credit_note_type | credit_note_type_id | ○ |  |
| credit_note | credit_note_id | ○ |  |
| credit_note | credit_note_type_id |  | ○ |
| credit_note | billing_account_id |  | ○ |
| credit_note_detail | credit_note_detail_id | ○ |  |
| credit_note_detail | credit_note_id |  | ○ |
| credit_note_extension | credit_note_id | ○ | ○ |
| credit_note_history | credit_note_history_id | ○ |  |
| credit_note_history | credit_note_id |  | ○ |
| bank_account_type | bank_account_type_id | ○ |  |
| bank_account | bank_account_id | ○ |  |
| bank_account | bank_account_type_id |  | ○ |
| bank_account_detail | bank_account_detail_id | ○ |  |
| bank_account_detail | bank_account_id |  | ○ |
| bank_account_extension | bank_account_id | ○ | ○ |
| bank_account_history | bank_account_history_id | ○ |  |
| bank_account_history | bank_account_id |  | ○ |
| receipt_type | receipt_type_id | ○ |  |
| receipt | receipt_id | ○ |  |
| receipt | receipt_type_id |  | ○ |
| receipt | bank_account_id |  | ○ |
| receipt | invoice_id |  | ○ |
| receipt_detail | receipt_detail_id | ○ |  |
| receipt_detail | receipt_id |  | ○ |
| receipt_extension | receipt_id | ○ | ○ |
| receipt_history | receipt_history_id | ○ |  |
| receipt_history | receipt_id |  | ○ |
| reconciliation_type | reconciliation_type_id | ○ |  |
| reconciliation | reconciliation_id | ○ |  |
| reconciliation | reconciliation_type_id |  | ○ |
| reconciliation | bank_account_id |  | ○ |
| reconciliation_detail | reconciliation_detail_id | ○ |  |
| reconciliation_detail | reconciliation_id |  | ○ |
| reconciliation_extension | reconciliation_id | ○ | ○ |
| reconciliation_history | reconciliation_history_id | ○ |  |
| reconciliation_history | reconciliation_id |  | ○ |
| dunning_type | dunning_type_id | ○ |  |
| dunning | dunning_id | ○ |  |
| dunning | dunning_type_id |  | ○ |
| dunning | bank_account_id |  | ○ |
| dunning_detail | dunning_detail_id | ○ |  |
| dunning_detail | dunning_id |  | ○ |
| dunning_extension | dunning_id | ○ | ○ |
| dunning_history | dunning_history_id | ○ |  |
| dunning_history | dunning_id |  | ○ |
| payee_type | payee_type_id | ○ |  |
| payee | payee_id | ○ |  |
| payee | payee_type_id |  | ○ |
| payee | supplier_id |  | ○ |
| payee_detail | payee_detail_id | ○ |  |
| payee_detail | payee_id |  | ○ |
| payee_extension | payee_id | ○ | ○ |
| payee_history | payee_history_id | ○ |  |
| payee_history | payee_id |  | ○ |
| payment_request_type | payment_request_type_id | ○ |  |
| payment_request | payment_request_id | ○ |  |
| payment_request | payment_request_type_id |  | ○ |
| payment_request | payee_id |  | ○ |
| payment_request_detail | payment_request_detail_id | ○ |  |
| payment_request_detail | payment_request_id |  | ○ |
| payment_request_extension | payment_request_id | ○ | ○ |
| payment_request_history | payment_request_history_id | ○ |  |
| payment_request_history | payment_request_id |  | ○ |
| payment_type | payment_type_id | ○ |  |
| payment | payment_id | ○ |  |
| payment | payment_type_id |  | ○ |
| payment | payee_id |  | ○ |
| payment_detail | payment_detail_id | ○ |  |
| payment_detail | payment_id |  | ○ |
| payment_extension | payment_id | ○ | ○ |
| payment_history | payment_history_id | ○ |  |
| payment_history | payment_id |  | ○ |
| expense_type | expense_type_id | ○ |  |
| expense | expense_id | ○ |  |
| expense | expense_type_id |  | ○ |
| expense | payee_id |  | ○ |
| expense | employee_id |  | ○ |
| expense_detail | expense_detail_id | ○ |  |
| expense_detail | expense_id |  | ○ |
| expense_extension | expense_id | ○ | ○ |
| expense_history | expense_history_id | ○ |  |
| expense_history | expense_id |  | ○ |
| account_title_type | account_title_type_id | ○ |  |
| account_title | account_title_id | ○ |  |
| account_title | account_title_type_id |  | ○ |
| account_title_detail | account_title_detail_id | ○ |  |
| account_title_detail | account_title_id |  | ○ |
| account_title_extension | account_title_id | ○ | ○ |
| account_title_history | account_title_history_id | ○ |  |
| account_title_history | account_title_id |  | ○ |
| journal_type | journal_type_id | ○ |  |
| journal | journal_id | ○ |  |
| journal | journal_type_id |  | ○ |
| journal | account_title_id |  | ○ |
| journal | invoice_id |  | ○ |
| journal_detail | journal_detail_id | ○ |  |
| journal_detail | journal_id |  | ○ |
| journal_extension | journal_id | ○ | ○ |
| journal_history | journal_history_id | ○ |  |
| journal_history | journal_id |  | ○ |
| fiscal_period_type | fiscal_period_type_id | ○ |  |
| fiscal_period | fiscal_period_id | ○ |  |
| fiscal_period | fiscal_period_type_id |  | ○ |
| fiscal_period | account_title_id |  | ○ |
| fiscal_period_detail | fiscal_period_detail_id | ○ |  |
| fiscal_period_detail | fiscal_period_id |  | ○ |
| fiscal_period_extension | fiscal_period_id | ○ | ○ |
| fiscal_period_history | fiscal_period_history_id | ○ |  |
| fiscal_period_history | fiscal_period_id |  | ○ |
| budget_type | budget_type_id | ○ |  |
| budget | budget_id | ○ |  |
| budget | budget_type_id |  | ○ |
| budget | account_title_id |  | ○ |
| budget | department_id |  | ○ |
| budget_detail | budget_detail_id | ○ |  |
| budget_detail | budget_id |  | ○ |
| budget_extension | budget_id | ○ | ○ |
| budget_history | budget_history_id | ○ |  |
| budget_history | budget_id |  | ○ |
| department_type | department_type_id | ○ |  |
| department | department_id | ○ |  |
| department | department_type_id |  | ○ |
| department_detail | department_detail_id | ○ |  |
| department_detail | department_id |  | ○ |
| department_extension | department_id | ○ | ○ |
| department_history | department_history_id | ○ |  |
| department_history | department_id |  | ○ |
| employee_type | employee_type_id | ○ |  |
| employee | employee_id | ○ |  |
| employee | employee_type_id |  | ○ |
| employee | department_id |  | ○ |
| employee_detail | employee_detail_id | ○ |  |
| employee_detail | employee_id |  | ○ |
| employee_extension | employee_id | ○ | ○ |
| employee_history | employee_history_id | ○ |  |
| employee_history | employee_id |  | ○ |
| position_type | position_type_id | ○ |  |
| position | position_id | ○ |  |
| position | position_type_id |  | ○ |
| position | department_id |  | ○ |
| position_detail | position_detail_id | ○ |  |
| position_detail | position_id |  | ○ |
| position_extension | position_id | ○ | ○ |
| position_history | position_history_id | ○ |  |
| position_history | position_id |  | ○ |
| evaluation_type | evaluation_type_id | ○ |  |
| evaluation | evaluation_id | ○ |  |
| evaluation | evaluation_type_id |  | ○ |
| evaluation | department_id |  | ○ |
| evaluation_detail | evaluation_detail_id | ○ |  |
| evaluation_detail | evaluation_id |  | ○ |
| evaluation_extension | evaluation_id | ○ | ○ |
| evaluation_history | evaluation_history_id | ○ |  |
| evaluation_history | evaluation_id |  | ○ |
| work_pattern_type | work_pattern_type_id | ○ |  |
| work_pattern | work_pattern_id | ○ |  |
| work_pattern | work_pattern_type_id |  | ○ |
| work_pattern_detail | work_pattern_detail_id | ○ |  |
| work_pattern_detail | work_pattern_id |  | ○ |
| work_pattern_extension | work_pattern_id | ○ | ○ |
| work_pattern_history | work_pattern_history_id | ○ |  |
| work_pattern_history | work_pattern_id |  | ○ |
| attendance_type | attendance_type_id | ○ |  |
| attendance | attendance_id | ○ |  |
| attendance | attendance_type_id |  | ○ |
| attendance | work_pattern_id |  | ○ |
| attendance | employee_id |  | ○ |
| attendance_detail | attendance_detail_id | ○ |  |
| attendance_detail | attendance_id |  | ○ |
| attendance_extension | attendance_id | ○ | ○ |
| attendance_history | attendance_history_id | ○ |  |
| attendance_history | attendance_id |  | ○ |
| leave_request_type | leave_request_type_id | ○ |  |
| leave_request | leave_request_id | ○ |  |
| leave_request | leave_request_type_id |  | ○ |
| leave_request | work_pattern_id |  | ○ |
| leave_request | employee_id |  | ○ |
| leave_request_detail | leave_request_detail_id | ○ |  |
| leave_request_detail | leave_request_id |  | ○ |
| leave_request_extension | leave_request_id | ○ | ○ |
| leave_request_history | leave_request_history_id | ○ |  |
| leave_request_history | leave_request_id |  | ○ |
| overtime_type | overtime_type_id | ○ |  |
| overtime | overtime_id | ○ |  |
| overtime | overtime_type_id |  | ○ |
| overtime | work_pattern_id |  | ○ |
| overtime_detail | overtime_detail_id | ○ |  |
| overtime_detail | overtime_id |  | ○ |
| overtime_extension | overtime_id | ○ | ○ |
| overtime_history | overtime_history_id | ○ |  |
| overtime_history | overtime_id |  | ○ |
| campaign_type | campaign_type_id | ○ |  |
| campaign | campaign_id | ○ |  |
| campaign | campaign_type_id |  | ○ |
| campaign_detail | campaign_detail_id | ○ |  |
| campaign_detail | campaign_id |  | ○ |
| campaign_extension | campaign_id | ○ | ○ |
| campaign_history | campaign_history_id | ○ |  |
| campaign_history | campaign_id |  | ○ |
| coupon_type | coupon_type_id | ○ |  |
| coupon | coupon_id | ○ |  |
| coupon | coupon_type_id |  | ○ |
| coupon | campaign_id |  | ○ |
| coupon | product_id |  | ○ |
| coupon_detail | coupon_detail_id | ○ |  |
| coupon_detail | coupon_id |  | ○ |
| coupon_extension | coupon_id | ○ | ○ |
| coupon_history | coupon_history_id | ○ |  |
| coupon_history | coupon_id |  | ○ |
| point_account_type | point_account_type_id | ○ |  |
| point_account | point_account_id | ○ |  |
| point_account | point_account_type_id |  | ○ |
| point_account | campaign_id |  | ○ |
| point_account | customer_id |  | ○ |
| point_account_detail | point_account_detail_id | ○ |  |
| point_account_detail | point_account_id |  | ○ |
| point_account_extension | point_account_id | ○ | ○ |
| point_account_history | point_account_history_id | ○ |  |
| point_account_history | point_account_id |  | ○ |
| mail_delivery_type | mail_delivery_type_id | ○ |  |
| mail_delivery | mail_delivery_id | ○ |  |
| mail_delivery | mail_delivery_type_id |  | ○ |
| mail_delivery | campaign_id |  | ○ |
| mail_delivery_detail | mail_delivery_detail_id | ○ |  |
| mail_delivery_detail | mail_delivery_id |  | ○ |
| mail_delivery_extension | mail_delivery_id | ○ | ○ |
| mail_delivery_history | mail_delivery_history_id | ○ |  |
| mail_delivery_history | mail_delivery_id |  | ○ |
| inquiry_type | inquiry_type_id | ○ |  |
| inquiry | inquiry_id | ○ |  |
| inquiry | inquiry_type_id |  | ○ |
| inquiry | customer_id |  | ○ |
| inquiry_detail | inquiry_detail_id | ○ |  |
| inquiry_detail | inquiry_id |  | ○ |
| inquiry_extension | inquiry_id | ○ | ○ |
| inquiry_history | inquiry_history_id | ○ |  |
| inquiry_history | inquiry_id |  | ○ |
| claim_type | claim_type_id | ○ |  |
| claim | claim_id | ○ |  |
| claim | claim_type_id |  | ○ |
| claim | inquiry_id |  | ○ |
| claim | order_id |  | ○ |
| claim_detail | claim_detail_id | ○ |  |
| claim_detail | claim_id |  | ○ |
| claim_extension | claim_id | ○ | ○ |
| claim_history | claim_history_id | ○ |  |
| claim_history | claim_id |  | ○ |
| faq_type | faq_type_id | ○ |  |
| faq | faq_id | ○ |  |
| faq | faq_type_id |  | ○ |
| faq | inquiry_id |  | ○ |
| faq_detail | faq_detail_id | ○ |  |
| faq_detail | faq_id |  | ○ |
| faq_extension | faq_id | ○ | ○ |
| faq_history | faq_history_id | ○ |  |
| faq_history | faq_id |  | ○ |
| support_ticket_type | support_ticket_type_id | ○ |  |
| support_ticket | support_ticket_id | ○ |  |
| support_ticket | support_ticket_type_id |  | ○ |
| support_ticket | inquiry_id |  | ○ |
| support_ticket_detail | support_ticket_detail_id | ○ |  |
| support_ticket_detail | support_ticket_id |  | ○ |
| support_ticket_extension | support_ticket_id | ○ | ○ |
| support_ticket_history | support_ticket_history_id | ○ |  |
| support_ticket_history | support_ticket_id |  | ○ |
| user_account_type | user_account_type_id | ○ |  |
| user_account | user_account_id | ○ |  |
| user_account | user_account_type_id |  | ○ |
| user_account | employee_id |  | ○ |
| user_account_detail | user_account_detail_id | ○ |  |
| user_account_detail | user_account_id |  | ○ |
| user_account_extension | user_account_id | ○ | ○ |
| user_account_history | user_account_history_id | ○ |  |
| user_account_history | user_account_id |  | ○ |
| role_type | role_type_id | ○ |  |
| role | role_id | ○ |  |
| role | role_type_id |  | ○ |
| role | user_account_id |  | ○ |
| role_detail | role_detail_id | ○ |  |
| role_detail | role_id |  | ○ |
| role_extension | role_id | ○ | ○ |
| role_history | role_history_id | ○ |  |
| role_history | role_id |  | ○ |
| batch_job_type | batch_job_type_id | ○ |  |
| batch_job | batch_job_id | ○ |  |
| batch_job | batch_job_type_id |  | ○ |
| batch_job | user_account_id |  | ○ |
| batch_job_detail | batch_job_detail_id | ○ |  |
| batch_job_detail | batch_job_id |  | ○ |
| batch_job_extension | batch_job_id | ○ | ○ |
| batch_job_history | batch_job_history_id | ○ |  |
| batch_job_history | batch_job_id |  | ○ |
| notification_type | notification_type_id | ○ |  |
| notification | notification_id | ○ |  |
| notification | notification_type_id |  | ○ |
| notification | user_account_id |  | ○ |
| notification_detail | notification_detail_id | ○ |  |
| notification_detail | notification_id |  | ○ |
| notification_extension | notification_id | ○ | ○ |
| notification_history | notification_history_id | ○ |  |
| notification_history | notification_id |  | ○ |
