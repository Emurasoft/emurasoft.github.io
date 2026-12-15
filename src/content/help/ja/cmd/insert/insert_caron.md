# \[キャロンを挿入\] コマンド

## 概要

a, i, o, u, A, I, O, U を続けてキャロン付文字を挿入します。

## 説明

このコマンドを選択した後、a, o, u, i, c, d, e, l, n, r, s, t, z, g, k, j, h, A, O, U, I, C, D, E, L, N, R, S, T, Z, G, K, H を続けて、カーソル位置にキャロン付文字 ǎ, ǒ, ǔ, ǐ, č, ď, ě, ľ, ň, ř, š, ť, ž, ǧ, ǩ, ǰ, ȟ, Ǎ, Ǒ, Ǔ, Ǐ, Č, Ď, Ě, Ľ, Ň, Ř, Š, Ť, Ž, Ǧ, Ǩ, Ȟ を、スペースを続けてキャロン自体 ˇ を挿入します。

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
