# \[やり直し\] コマンド

## 概要

直前の操作をやり直します。

## 説明

直前に行った [\[元に戻す\] コマンド](edit_undo) のやり直しを行います。このコマンドを続けると、さらに以前に行った連続した
[\[元に戻す\] コマンド](edit_undo) の操作をやり直すことができます。

## 実行方法

- 既定のメニュー: \[編集\] \- \[やり直し\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[やり直し\]
- ツール バー: ![やり直しボタン](../../images/editredo.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+Y

## プラグイン コマンド ID

```
EEID_EDIT_REDO (4125)
```

## マクロ

### \[JavaScript\]

```javascript
document.Redo();
```

### \[VBScript\]

```vbscript
document.Redo
```
