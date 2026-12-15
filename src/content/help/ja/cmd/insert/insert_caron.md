# \[キャロンを挿入\] コマンド

## 概要

a, i, o, u, A, I, O, U を続けてキャロン付文字を挿入します。

## 説明

カーソル位置に a, i, o, u, A, I, O, U を続けてキャロン付文字 ǎ, ǐ, ǒ, ǔ, Ǎ, Ǐ, Ǒ, Ǔ
を挿入します。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[発音区別符号\] \- \[キャロン\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[発音区別符号\] \- \[キャロン\]
- ツール バー: ![キャロンを挿入](../../images/insert_caron.webp)
- ステータス バー: なし
- 既定のショートカット: ALT+SHIFT+6
- 既定のショートカット (Mac): なし

## プラグイン コマンド ID

```
EEID_INSERT_CARON (4369)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4369);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4369
```
