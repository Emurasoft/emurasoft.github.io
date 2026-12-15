# \[合字を挿入\] コマンド

## 概要

a, o, s, A, O を続けて合字を挿入します。

## 説明

このコマンドを選択した後、a, o, A, O を続けて、カーソル位置に合字 æ, œ, Æ, Œ を、s を続けて鋭s ß を挿入します。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[発音区別符号\] \- \[合字\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[発音区別符号\] \- \[合字\]
- ツール バー: ![合字を挿入](../../images/insert_ligature.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+Shift+7
- 既定のショートカット (Mac): なし

## プラグイン コマンド ID

```
EEID_INSERT_LIGATURE (4309)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4309);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4309
```
