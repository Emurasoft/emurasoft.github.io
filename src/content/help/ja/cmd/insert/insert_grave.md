# \[低アクセントを挿入\] コマンド

## 概要

a, e, i, o, u, A, E, I, O, U, \`, "を続けて低アクセント付文字を挿入します。

## 説明

カーソル位置に a, e, i, o, u, A, E, I, O, U を続けて低アクセント付文字 à, è, ì, ò, ù, À, È, Ì,
Ò, Ù を、\` を続けて 1 重開始引用符 ‘ を、" を続けて 2 重開始引用符 “ を挿入します。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[発音区別符号\] \- \[低アクセント\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[発音区別符号\] \- \[低アクセント\]
- ツール バー: ![低アクセントを挿入](../../images/insert_grave.webp)
- ステータス バー: なし
- 既定のショートカット: CTRL+\`
- 既定のショートカット (Mac): なし

## プラグイン コマンド ID

```
EEID_INSERT_GRAVE (4303)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4303);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4303
```
