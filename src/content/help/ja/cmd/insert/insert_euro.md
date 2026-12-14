# \[ユーロを挿入\] コマンド

## 概要

ユーロを挿入します。

## 説明

カーソル位置にユーロ文字 € を挿入します。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[記号\] \- \[ユーロ\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[記号\] \- \[ユーロ\]
- ツール バー: ![ユーロを挿入](../../images/insert_euro.webp)
- ステータス バー: なし
- 既定のショートカット: Alt+Ctrl+E
- 既定のショートカット (Mac): なし

## プラグイン コマンド ID

```
EEID_INSERT_EURO (4317)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.Text="€";
```

### \[VBScript\]

```vbscript
document.selection.Text="€"
```
