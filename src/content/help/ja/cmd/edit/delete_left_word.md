# \[単語左削除\] コマンド

## 概要

単語のカーソルから左を削除します。

## 説明

カーソル位置から、 [\[1単語左へ\] コマンド](left_word) でカーソルが移動する位置までを削除します。テキストが選択されている場合は、選択範囲を削除します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[削除\] \- \[単語左削除\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Ctrl+Backspace
- 既定のショートカット (Mac): ⌥⌫

## プラグイン コマンド ID

```
EEID_DELETE_LEFT_WORD (4280)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.WordLeft(true,1);
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.WordLeft true,1
document.selection.Delete 1
```
