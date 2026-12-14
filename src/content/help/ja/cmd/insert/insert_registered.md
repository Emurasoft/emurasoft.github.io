# \[登録商標を挿入\] コマンド

## 概要

登録商標を挿入します。

## 説明

カーソル位置に登録商標文字 ® を挿入します。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[記号\] \- \[登録商標\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[記号\] \- \[登録商標\]
- ツール バー: ![登録商標を挿入](../../images/insert_registered.webp)
- ステータス バー: なし
- 既定のショートカット: Alt+Ctrl+R
- 既定のショートカット (Mac): なし

## プラグイン コマンド ID

```
EEID_INSERT_REGISTERED (4315)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.Text="®";
```

### \[VBScript\]

```vbscript
document.selection.Text="®"
```
