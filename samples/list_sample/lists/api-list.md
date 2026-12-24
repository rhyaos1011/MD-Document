# API一覧

| API ID | API名 | メソッド | パス | 認証 | 呼出元画面 | 備考AAA | XXAAA |
|---|---|---|---|---|---|---|
| API-001 | ログイン | POST | /auth/login |  | SCR-000 |  |  |
| API-002 | 受注検索 | GET | /orders | ○ | SCR-001 | 最大500件 |  |
| API-003 | 受注登録 | POST | /orders | ○ | SCR-002, SCR-003 |  |  |
| API-004 | 受注取消 | DELETE | /orders/{orderId} | ○ | SCR-005 | 出荷指示後は不可 |  |
| API-005 | 在庫照会 | GET | /stocks | ○ | SCR-102 |  |  |
| API-006 | 顧客更新 | PUT | /customers/{customerId} | ○ | SCR-401 | 変更履歴を保持 |  |
