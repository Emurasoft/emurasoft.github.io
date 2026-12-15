# \[選択範囲を1行上へ\] コマンド

## 概要

選択範囲を 1 行上へ移動します。

## 説明

選択範囲を 1 行上へ移動します。テキストが選択されていない場合は、カーソル位置から 1 行上の同じ位置までを選択します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[選択範囲の変更\] \- \[選択範囲を1行上へ\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Shift+Up
- 既定のショートカット (Mac): ⇧↑

## プラグイン コマンド ID

```
EEID_SHIFT_UP (4176)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.LineUp(true,1);
```

### \[VBScript\]

```vbscript
document.selection.LineUp true,1
```
