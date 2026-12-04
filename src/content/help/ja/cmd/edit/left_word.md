# \[1単語左へ\] コマンド

## 概要

1 単語左へ移動します。

## 説明

カーソル位置を 1
単語左へ移動します。現在のカーソル位置が単語の先頭の場合、左の単語の先頭に移動します。現在のカーソル位置が単語の途中の場合、その単語の先頭に移動します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[水平にカーソル移動\] \- \[1単語左へ\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Ctrl+Left

## プラグイン コマンド ID

```
EEID_LEFT_WORD (4159)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.WordLeft(false,1);
```

### \[VBScript\]

```vbscript
document.selection.WordLeft false,1
```
