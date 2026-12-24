# 顧客住所

## 概要
顧客の住所を管理するテーブルです。

| 項目 | 内容 |
|---|---|
| テーブル物理名 | customer_address |
| テーブル論理名 | 顧客住所 |

## カラム定義
| No. | 項目物理名 | 項目論理名 | 型 | 桁 | NULL | PK | FK | 備考 |
|---|---|---|---|---|---|---|---|---|
| 1 | address_id | 住所ID | VARCHAR | 10 | 不可 | ○ |  |  |
| 2 | customer_id | 顧客ID | VARCHAR | 10 | 不可 |  | ○ | customer_master.customer_id |
| 3 | address | 住所 | VARCHAR | 200 | 不可 |  |  |  |

## 変更履歴
| 版 | 内容 |
|---|---|
| 1.0 | サンプル作成 |
