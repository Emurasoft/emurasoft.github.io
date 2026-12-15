# \[時刻と日付\] コマンド

## 概要

現在の時刻と日付を挿入します。

## 説明

カーソル位置に現在の時刻と日付を挿入します。時刻、空白、日付の順に挿入します。時刻と日付のフォーマットは、[カスタマイズ] ダイアログ ボックスの [\[形式\] ページ](../../dlg/customize/format/index) で設定できます。そこで \[システムの形式を使用する\] チェック ボックスがチェックされている場合は、Windows で指定された形式が使用されます。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[時刻と日付\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[時刻と日付\]
- ツール バー: ![時刻と日付](../../images/insert_date.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_INSERT_DATE (4137)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateTimeDate);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateTimeDate
```
