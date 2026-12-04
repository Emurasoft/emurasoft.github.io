# \[時刻と日付\] コマンド

## 概要

現在の時刻と日付を挿入します。

## 説明

カーソル位置に現在の時刻と日付を挿入します。時刻、空白、日付の順に挿入します。時刻と日付のフォーマットは、コントロール パネルの
\[地域と言語のオプション\] の \[地域オプション\] ページの \[時刻\] と \[短い形式\] で設定できます。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[時刻と日付\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[時刻と日付\]
- ツール バー: なし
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
