# \[ティルデを挿入\] コマンド

## 概要

a, n, o, A, N, O を続けてティルデ付文字を挿入します。

## 説明

カーソル位置に a, n, o, e, u, A, N, O, E, U を続けてティルデ付文字 ã, ñ, õ, ẽ, ũ, Ã, Ñ, Õ, Ẽ, Ũ を挿入します。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[発音区別符号\] \- \[ティルデ\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[発音区別符号\] \- \[ティルデ\]
- ツール バー: ![ティルデを挿入](../../images/insert_tilde.webp)
- ステータス バー: なし
- 既定のショートカット: CTRL+SHIFT+\`
- 既定のショートカット (Mac): なし

## プラグイン コマンド ID

```
EEID_INSERT_TILDE (4306)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4306);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4306
```
