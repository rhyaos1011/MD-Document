# API一覧

| API ID | API名 | メソッド | パス | 認証 | 呼出元画面 | 備考 |
|---|---|---|---|---|---|---|
| API-001 | ログイン | POST | /auth/login |  | SYS01S001 |  |  |
| API-002 | 受注検索 | GET | /orders | ○ | ORD01S001 | 最大500件 |  |
| API-003 | 受注登録 | POST | /orders | ○ | ORD01S002, ORD01S003 |  |  |
| API-004 | 受注取消 | DELETE | /orders/{orderId} | ○ | ORD01S005 | 出荷指示後は不可 |  |
| API-005 | 在庫照会 | GET | /stocks | ○ | STK01S002 |  |  |
| API-006 | 顧客更新 | PUT | /customers/{customerId} | ○ | MST02S001 | 変更履歴を保持 |  |
