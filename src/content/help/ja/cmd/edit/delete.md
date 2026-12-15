# \[削除\] コマンド

## 概要

選択範囲またはカーソル上の文字を 1 文字削除します。

## 説明

選択範囲が存在する場合はその選択範囲を削除し、ない場合はカーソルの右 1 文字を削除します。

## 実行方法

- 既定のメニュー: \[編集\] \- \[削除\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[削除\] \- \[右を1文字削除\]
- ツール バー: ![削除ボタン](../../images/delete.webp)
- ステータス バー: なし
- 既定のショートカット: Shift+Backspace または Delete
- 既定のショートカット (Mac): ⌦, ⌃D

## プラグイン コマンド ID

```
EEID_DELETE (4135)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.Delete 1
```
