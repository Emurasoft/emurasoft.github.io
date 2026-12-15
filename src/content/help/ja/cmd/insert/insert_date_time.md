# \[日付と時刻\] コマンド

## 概要

現在の日付と時刻を挿入します。

## 説明

カーソル位置に現在の日付と時刻を挿入します。日付、空白、時刻の順に挿入します。時刻と日付のフォーマットは、[カスタマイズ] ダイアログ ボックスの [\[形式\] ページ](../../dlg/customize/format/index) で設定できます。そこで \[システムの形式を使用する\] チェック ボックスがチェックされている場合は、Windows で指定された形式が使用されます。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[日付と時刻\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[日付と時刻\]
- ツール バー: ![日付と時刻](../../images/insert_date.webp)
- ステータス バー: なし
- 既定のショートカット: Shift+F5
- 既定のショートカット (Mac): ⇧F5

## プラグイン コマンド ID

```
EEID_INSERT_DATE_TIME (4138)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateDateTime);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateDateTime
```
